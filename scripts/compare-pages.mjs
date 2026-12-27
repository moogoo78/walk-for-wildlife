// 比對網站在兩個時點的畫面：兩邊各開一個瀏覽器頁面，在多種寬度與互動狀態下，
// 逐一比對每個元素的 computed style、位置大小，以及整頁截圖。
//
// 用法：
//   pnpm compare                      比對 main 與目前的 out/（先 pnpm build）
//   pnpm compare event donate         只比指定頁面（首頁為 index）
//   pnpm compare --base <時點>        指定基準，預設 main
//   pnpm compare --target <時點>      指定比對對象，預設 out/
//   pnpm compare --report             另存兩邊擷圖與差異到 compare-report/index.html
//
// 時點可以是 git ref（commit、分支、tag；會取出到暫存目錄並建置），或已建置好的網站目錄。
// 第一次使用若缺瀏覽器：pnpm exec playwright install chromium

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { chromium } from 'playwright';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'out');
const REPORT = path.join(ROOT, 'compare-report');

const WIDTHS = [1280, 900, 700, 610, 375];
const MOBILE_MAX_WIDTH = 768;
const MAX_CROPS = 8; // 報告中每組最多放大顯示幾處差異
const COLOR_TOLERANCE = 2; // 陰影等處偶有 1～2/255 的繪製誤差，不算差異
// 每個 worker 為兩邊各開一個瀏覽器（同一瀏覽器內的截圖會互相等待，慢上數倍）。
// 長頁面截圖很吃記憶體，依目前可用量決定數量，並保留一些給其他程式
const GB = 1024 ** 3;
const WORKERS = Math.max(1, Math.min(6, Math.floor(os.cpus().length / 2), Math.floor(os.freemem() / (0.75 * GB)) - 1));

const { values: opts, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    base: { type: 'string', default: 'main' },
    target: { type: 'string', default: OUT },
    report: { type: 'boolean', default: false },
  },
});

// ── 各頁要比對的狀態：名稱 → 操作（在兩邊執行相同動作）──

const menu = async (page, width) => {
  const group = page.locator('nav.navbar a', { hasText: '關於我們' });
  if (width > MOBILE_MAX_WIDTH) return group.hover();
  await page.click('.nav-toggle');
  await group.click();
};
const openDetails = page => page.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; }));
const scrollToStalls = page => page.evaluate(() => {
  document.documentElement.style.scrollBehavior = 'auto';
  document.getElementById('stalls').scrollIntoView();
});
const openDisclosure = async page => {
  await page.click('#disclosure button');
  await page.click('button:has-text("$3,000")');
};
const gotoEventHash = page => page.evaluate(() => {
  location.hash = document.querySelectorAll('#event-list [data-id]')[4].dataset.id;
});

const PAGES = {
  index: { 選單: menu },
  about: {},
  member: {},
  documents: {},
  join: { 輸入框: page => page.focus('#name') },
  news: { 切換主題: page => page.click('#topic-tabs button:nth-child(3)') },
  event: { 展開: openDetails, 捲動: scrollToStalls },
  donate: { 展開: openDisclosure },
  activities: {
    展開: page => page.click('button:has-text("全部展開")'),
    篩選: page => page.click('#filters button:has-text("記者會")'),
    搜尋: page => page.fill('#search', '石虎'),
    無結果: page => page.fill('#search', 'zzzz'),
    錨點: gotoEventHash,
  },
};
// 逛過其他頁才到目標頁，檢查先前頁面的 CSS 是否造成影響（只有選單上的頁面）
const MENU_PAGES = ['event', 'donate', 'activities', 'join', 'about', 'member', 'index'];

// ── 在瀏覽器內執行的函式 ──

/** 每個元素（含偽元素）的樣式與位置，壓成一個雜湊值；元素清單留在 window 供 readDetail 使用 */
function readHashes() {
  const styleOf = window.__styleOf = (el, pseudo) => {
    const cs = getComputedStyle(el, pseudo);
    const result = [];
    for (const name of window.__names ??= [...getComputedStyle(document.body)].filter(n => !n.startsWith('--'))) {
      // body 本身沒有文字，實際套用在內層
      if (name === 'text-autospace' && el === document.body) continue;
      const value = cs.getPropertyValue(name);
      // 建置時的壓縮會把 0% 0% 改寫為 0 0
      result.push([name, name === 'background-position' ? value.replace(/0%/g, '0px') : value]);
    }
    return result;
  };
  window.__rectOf = el => {
    const r = el.getBoundingClientRect();
    return [r.x, r.y + scrollY, r.width, r.height].map(v => v.toFixed(2)).join(', ');
  };
  // 導覽列外的那層元素只用來限定樣式範圍，不一定每個版本都有，略過
  const isWrapper = el => el !== document.body && el.querySelector(':scope > nav.navbar');
  window.__els = [document.documentElement, document.body, ...document.body.querySelectorAll('*')].filter(el =>
    !el.closest('script, style, link, template, noscript, next-route-announcer') && !el.hidden && !isWrapper(el));

  return window.__els.map(el => {
    let text = window.__rectOf(el);
    for (const pseudo of [null, '::before', '::after', '::placeholder']) {
      if (pseudo === '::placeholder' ? !el.matches('input, textarea') : pseudo && getComputedStyle(el, pseudo).content === 'none') continue;
      text += pseudo + styleOf(el, pseudo).join(';');
    }
    let hash = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
    return `${el.tagName}:${hash >>> 0}`;
  });
}

function readDetail(index) {
  const el = window.__els[index];
  const style = { 位置: window.__rectOf(el) };
  for (const pseudo of ['', '::before', '::after', '::placeholder']) {
    for (const [name, value] of window.__styleOf(el, pseudo || null)) style[`${pseudo} ${name}`.trim()] = value;
  }
  return { label: `<${el.tagName.toLowerCase()}> ${el.textContent.trim().replace(/\s+/g, ' ').slice(0, 20)}`, style };
}

/** 把 :hover／:focus 規則改成一律套用，一次比完所有 hover 樣式 */
function forceHover() {
  const rewrite = rules => {
    for (const rule of rules) {
      if (/:hover|:focus/.test(rule.selectorText ?? '')) {
        rule.selectorText = rule.selectorText.replace(/:has\(:focus-visible\)/g, '').replace(/:(hover|focus-visible|focus)/g, '');
      }
      if (rule.cssRules?.length) rewrite(rule.cssRules);
    }
  };
  for (const sheet of document.styleSheets) rewrite(sheet.cssRules);
}

async function loadImages() {
  document.querySelectorAll('img[loading]').forEach(img => { img.loading = 'eager'; });
  await Promise.all([...document.images].map(img => img.decode().catch(() => {})));
}

/** 比對兩張 PNG 的像素；forReport 時一併產生報告用的圖：整頁 JPEG，以及各差異區域的裁切 */
async function diffImages({ sources, tolerance, forReport }) {
  const newCanvas = (width, height) => {
    const canvas = Object.assign(document.createElement('canvas'), { width, height });
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, width, height);
    return [canvas, ctx];
  };
  const base64 = (canvas, ...type) => canvas.toDataURL(...type).split(',')[1];
  const bitmaps = await Promise.all(sources.map(async src =>
    createImageBitmap(await (await fetch(`data:image/png;base64,${src}`)).blob())));
  // 尺寸不同時以空白補齊成一樣大再比
  const width = Math.max(...bitmaps.map(b => b.width)), height = Math.max(...bitmaps.map(b => b.height));
  const layers = bitmaps.map(bitmap => {
    const [canvas, ctx] = newCanvas(width, height);
    ctx.drawImage(bitmap, 0, 0);
    return { canvas, ctx };
  });
  const fulls = forReport ? layers.map(({ canvas }) => base64(canvas, 'image/jpeg', 0.75)) : [];
  if (layers.length === 1) return { diff: null, fulls, regions: [] };

  const [x, y] = layers.map(({ ctx }) => ctx.getImageData(0, 0, width, height).data);
  const differs = i => Math.max(Math.abs(x[i] - y[i]), Math.abs(x[i + 1] - y[i + 1]), Math.abs(x[i + 2] - y[i + 2])) > tolerance;
  // 以小方格統計，相鄰的方格合併成一個差異區域
  const CELL = 32;
  const cells = new Map();
  for (let i = 0; i < x.length; i += 4) {
    if (!differs(i)) continue;
    const px = (i / 4) % width, py = Math.floor(i / 4 / width);
    const key = `${Math.floor(px / CELL)},${Math.floor(py / CELL)}`;
    const cell = cells.get(key);
    if (!cell) cells.set(key, { count: 1, left: px, right: px, top: py, bottom: py });
    else {
      cell.count++;
      cell.left = Math.min(cell.left, px); cell.right = Math.max(cell.right, px); cell.bottom = py;
    }
  }
  const boxes = [];
  while (cells.size) {
    const queue = [cells.keys().next().value];
    const box = { count: 0, left: Infinity, top: Infinity, right: 0, bottom: 0 };
    while (queue.length) {
      const key = queue.pop(), cell = cells.get(key);
      if (!cell) continue;
      cells.delete(key);
      box.count += cell.count;
      box.left = Math.min(box.left, cell.left); box.right = Math.max(box.right, cell.right);
      box.top = Math.min(box.top, cell.top); box.bottom = Math.max(box.bottom, cell.bottom);
      const [cx, cy] = key.split(',').map(Number);
      for (const dx of [-1, 0, 1]) for (const dy of [-1, 0, 1]) queue.push(`${cx + dx},${cy + dy}`);
    }
    boxes.push(box);
  }
  boxes.sort((a, b) => a.top - b.top || a.left - b.left);

  const lines = [];
  const [a, b] = bitmaps;
  if (a.width !== b.width || a.height !== b.height) lines.push(`截圖尺寸 ${a.width}×${a.height} → ${b.width}×${b.height}`);
  if (boxes.length) {
    const shown = boxes.slice(0, 5).map(r => `(${r.left}, ${r.top})–(${r.right}, ${r.bottom})`).join('、');
    lines.push(`截圖有 ${boxes.reduce((n, r) => n + r.count, 0)} 個像素不同，共 ${boxes.length} 處：${shown}${boxes.length > 5 ? '…' : ''}`);
  }

  const MARGIN = 40;
  const regions = !forReport ? [] : boxes.map(box => {
    const left = Math.max(0, box.left - MARGIN), top = Math.max(0, box.top - MARGIN);
    const w = Math.min(width, box.right + MARGIN + 1) - left, h = Math.min(height, box.bottom + MARGIN + 1) - top;
    const crops = [...layers, layers[1]].map(({ canvas: source }, n) => {
      const [canvas, ctx] = newCanvas(w, h);
      if (n === 2) { // 差異圖：淡化的灰階底圖，不同的像素塗紅
        ctx.filter = 'grayscale(1)';
        ctx.globalAlpha = 0.3;
      }
      ctx.drawImage(source, left, top, w, h, 0, 0, w, h);
      if (n === 2) {
        const image = ctx.getImageData(0, 0, w, h);
        for (let i = 0; i < image.data.length; i += 4) {
          const px = (i / 4) % w, py = Math.floor(i / 4 / w);
          if (differs(((top + py) * width + left + px) * 4)) image.data.set([230, 0, 0, 255], i);
        }
        ctx.putImageData(image, 0, 0);
      }
      // 小圖要放大看，用 PNG 避免失真；大圖用 JPEG 節省空間
      return w * h < 300_000 ? { ext: 'png', data: base64(canvas) } : { ext: 'jpg', data: base64(canvas, 'image/jpeg', 0.85) };
    });
    return { ...box, w, h, crops };
  });
  return { diff: lines.join('\n    ') || null, fulls, regions, width, height };
}

// ── 主程式 ──

const MIME = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.txt': 'text/plain',
};

function serve(dir) {
  const server = http.createServer((req, res) => {
    let file = path.join(dir, decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
    if (file.endsWith(path.sep)) file += 'index.html';
    fs.readFile(file, (err, body) => {
      res.writeHead(err ? 404 : 200, { 'content-type': MIME[path.extname(file)] ?? 'application/octet-stream' });
      res.end(err ? '' : body);
    });
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve({
    server,
    // 依該版本的輸出方式，網址為 /about/ 或 /about.html
    urlOf: name => `http://127.0.0.1:${server.address().port}`
      + (name === 'index' ? '/' : fs.existsSync(path.join(dir, name, 'index.html')) ? `/${name}/` : `/${name}.html`),
  })));
}

/** 取得某個時點的網站目錄：目錄直接使用；git ref 則取出到 dir，需要建置的就建置 */
function resolveSite(point, dir) {
  if (fs.existsSync(point)) return path.resolve(point);
  try {
    execFileSync('git', ['rev-parse', '--verify', '--quiet', `${point}^{commit}`], { cwd: ROOT });
  } catch {
    throw new Error(`「${point}」不是目錄，也不是 git ref`);
  }
  fs.mkdirSync(dir);
  const archive = execFileSync('git', ['archive', point], { cwd: ROOT, maxBuffer: 1024 ** 3 });
  execFileSync('tar', ['-x', '-C', dir], { input: archive });
  if (!fs.existsSync(path.join(dir, 'package.json'))) return dir; // 純靜態檔案，不必建置
  console.log(`建置 ${point}…`);
  for (const args of [['install', '--frozen-lockfile', '--prefer-offline'], ['build']]) {
    execFileSync('pnpm', args, { cwd: dir, stdio: ['ignore', 'ignore', 'inherit'] });
  }
  return path.join(dir, 'out');
}

async function openPage(context, url, width) {
  const page = await context.newPage();
  await page.setViewportSize({ width, height: 900 });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(loadImages);
  return page;
}

async function visitOthersThen(page, name) {
  for (const next of [...MENU_PAGES.filter(p => p !== name), name]) {
    const target = next === 'index' ? '' : `/${next}`;
    await page.evaluate(href => [...document.querySelectorAll('nav.navbar a')]
      .find(a => a.getAttribute('href').replace(/\/$/, '') === href).click(), target);
    await page.waitForFunction(href => location.pathname.replace(/\/$/, '') === href, target);
    await page.waitForTimeout(350);
  }
  await page.evaluate(loadImages);
}

/** 樣式差異：相同的變化合併成一行 */
async function describeStyleDiffs(pages, hashes) {
  const [a, b] = hashes;
  const lines = a.length === b.length ? [] : [`元素數 ${a.length} → ${b.length}`];
  const changed = a.flatMap((h, i) => i < b.length && h !== b[i] ? [i] : []);
  const groups = new Map();
  for (const i of changed.slice(0, 40)) {
    const [x, y] = await Promise.all(pages.map(p => p.evaluate(readDetail, i)));
    for (const name of Object.keys(x.style)) {
      if (x.style[name] === y.style[name]) continue;
      const key = `${name}: ${x.style[name]} → ${y.style[name]}`;
      groups.set(key, [...groups.get(key) ?? [], y.label]);
    }
  }
  if (changed.length) lines.push(`${changed.length} 個元素的樣式或位置不同`);
  for (const [key, labels] of groups) lines.push(`  ${key}　（${labels.length} 個，如 ${labels[0]}）`);
  return lines;
}

async function compare(browsers, sites, { name, width, state, act }) {
  const contexts = await Promise.all(browsers.map(b => b.newContext()));
  contexts.forEach(c => c.setDefaultTimeout(40000));
  try {
    const pages = await Promise.all(sites.map((site, i) => openPage(contexts[i], site.urlOf(name), width)));
    if (act === visitOthersThen) await visitOthersThen(pages[1], name);
    else for (const page of pages) await act?.(page, width);

    // 等動畫結束；仍有差異時再等，直到結果穩定（連續兩次相同），排除還沒跑完的動畫
    let hashes, previous;
    for (let i = 0; i < 5; i++) {
      await pages[0].waitForTimeout(600);
      hashes = await Promise.all(pages.map(p => p.evaluate(readHashes)));
      if (hashes[0].join() === hashes[1].join() || hashes.join() === previous) break;
      previous = hashes.join();
    }
    const diffs = await describeStyleDiffs(pages, hashes);

    // 截圖偶有繪製不完全的情形，不同時重拍，連續兩次結果一樣才算數
    const id = `${name}-${width}-${state}`;
    const blank = await contexts[0].newPage();
    let same, image, lastDiff;
    for (let i = 0; i < 4; i++) {
      const shots = await Promise.all(pages.map(p => p.screenshot({ fullPage: true, animations: 'disabled', caret: 'hide' })));
      same = shots[0].equals(shots[1]);
      if (same && !opts.report) break;
      image = await blank.evaluate(diffImages, {
        // 完全相同時只處理、只存一張
        sources: (same ? shots.slice(0, 1) : shots).map(s => s.toString('base64')), tolerance: COLOR_TOLERANCE, forReport: opts.report,
      });
      if (!image.diff || image.diff === lastDiff) break;
      lastDiff = image.diff;
    }
    if (!same && image.diff) diffs.push(image.diff);
    const result = { id, name, width, state, elements: hashes[0].length, same, diffs };
    if (!opts.report) return result;
    const save = (file, data) => {
      fs.writeFileSync(path.join(REPORT, file), data, 'base64');
      return file;
    };
    image.fulls.forEach((jpeg, i) => save(`${id}-${'ab'[i]}.jpg`, jpeg));
    // 差異很零碎時只裁切最大的幾處，其餘在整頁擷圖上以紅框標示
    const largest = [...image.regions].sort((x, y) => y.count - x.count).slice(0, MAX_CROPS);
    result.visual = Boolean(image.diff);
    result.page = [image.width, image.height];
    result.regions = image.regions.map(({ crops, ...box }, n) => ({
      ...box,
      files: largest.includes(image.regions[n]) ? crops.map(({ ext, data }, i) => save(`${id}-${n + 1}${'abd'[i]}.${ext}`, data)) : [],
    }));
    return result;
  } finally {
    await Promise.all(contexts.map(c => c.close().catch(() => {})));
  }
}

function writeReport(results) {
  const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  const figure = (file, label, { style = '', overlay = '' } = {}) =>
    `<figure><figcaption>${label}</figcaption><a href="${encodeURI(file)}" target="_blank"><img src="${encodeURI(file)}" loading="lazy" alt="${label}"${style}>${overlay}</a></figure>`;

  const crops = r => r.regions.map((g, n) => {
    if (!g.files.length) return '';
    const scale = Math.max(1, Math.min(4, Math.floor(400 / g.w)));
    const style = ` class="crop" style="width:${g.w * scale}px"`;
    return `<h4>差異 ${n + 1}：位置 (${g.left}, ${g.top})，${g.count} 個像素${scale > 1 ? `，放大 ${scale} 倍` : ''}</h4>
<div class="three">${['基準', '對象', '差異（紅色）'].map((label, i) => figure(g.files[i], label, { style })).join('')}</div>`;
  }).join('\n');
  const fulls = r => {
    if (r.same) return figure(`${r.id}-a.jpg`, '兩邊擷圖完全相同');
    const [w, h] = r.page;
    const overlay = r.regions.map(g => `<i style="left:${g.left / w * 100}%;top:${g.top / h * 100}%;width:${(g.right - g.left + 1) / w * 100}%;height:${(g.bottom - g.top + 1) / h * 100}%"></i>`).join('');
    return figure(`${r.id}-a.jpg`, '基準', { overlay }) + figure(`${r.id}-b.jpg`, '對象', { overlay });
  };
  const item = (r, open) => {
    const skipped = r.visual ? r.regions.filter(g => !g.files.length).length : 0;
    return `<details${open ? ' open' : ''}><summary>${r.name}　${r.width}px　${r.state}</summary><div class="body">
${r.visual ? crops(r) : ''}${skipped ? `<p>另有 ${skipped} 處較小的差異，見整頁擷圖的紅框。</p>` : ''}
${r.diffs.length ? `<details${r.visual ? '' : ' open'}><summary>差異明細</summary><pre>${esc(r.diffs.join('\n'))}</pre></details>` : ''}
${r.failed ? '' : `<details${r.diffs.length ? '' : ' open'}><summary>整頁擷圖${r.visual ? '（紅框為差異位置）' : ''}</summary><div class="pair">${fulls(r)}</div></details>`}
</div></details>`;
  };
  const section = (title, list, { open = false, folded = false } = {}) => {
    if (!list.length) return '';
    const items = list.map(r => item(r, open)).join('\n');
    return folded ? `<details><summary class="h2">${title}（${list.length} 組）</summary>${items}</details>` : `<h2>${title}（${list.length} 組）</h2>\n${items}`;
  };

  const failed = results.filter(r => r.failed);
  const visual = results.filter(r => r.visual);
  const styleOnly = results.filter(r => r.diffs.length && !r.visual && !r.failed);
  const none = results.filter(r => !r.diffs.length);
  fs.writeFileSync(path.join(REPORT, 'index.html'), `<!DOCTYPE html>
<html lang="zh-TW"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><title>畫面比對報告</title>
<style>
body { font-family: sans-serif; margin: 24px; line-height: 1.6; }
summary { cursor: pointer; padding: 4px; }
h2, .h2 { font-size: 1.4rem; font-weight: bold; margin: 32px 0 8px; }
h4 { margin: 12px 0 4px; }
.body { margin: 0 0 16px 20px; }
pre { background: #f5f5f5; padding: 12px; white-space: pre-wrap; }
.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; align-items: start; }
.three { display: flex; flex-wrap: wrap; gap: 16px; }
figure { margin: 0; } figure a { position: relative; display: block; }
img { display: block; max-width: 100%; outline: 1px solid #ccc; }
.crop { image-rendering: pixelated; }
figure i { position: absolute; outline: 3px solid #e60000; outline-offset: 4px; }
</style></head><body>
<h1>畫面比對報告</h1>
<p>基準：${esc(opts.base)}　對象：${esc(opts.target === OUT ? 'out/' : opts.target)}<br>共 ${results.length} 組：畫面有差異 ${visual.length}、只有樣式值不同 ${styleOnly.length}、無差異 ${none.length}、無法比對 ${failed.length}。點圖片看原尺寸。</p>
${section('無法比對', failed, { open: true })}
${section('畫面有差異', visual, { open: true })}
${section('擷圖看不出差異，只有樣式值不同', styleOnly)}
${section('無差異', none, { folded: true })}
</body></html>
`);
}

const names = positionals.length ? positionals : Object.keys(PAGES);
const unknown = names.filter(n => !PAGES[n]);
if (unknown.length) {
  console.error(`沒有這個頁面：${unknown.join('、')}（可用：${Object.keys(PAGES).join('、')}）`);
  process.exit(1);
}
if (opts.target === OUT && !fs.existsSync(path.join(OUT, 'index.html'))) {
  console.error('找不到 out/，請先執行 pnpm build');
  process.exit(1);
}

const jobs = names.flatMap(name => WIDTHS.flatMap(width => [
  { name, width, state: '一般' },
  { name, width, state: 'hover', act: page => page.evaluate(forceHover) },
  ...Object.entries(PAGES[name]).map(([state, act]) => ({ name, width, state, act })),
  ...(MENU_PAGES.includes(name) && [1280, 375].includes(width) ? [{ name, width, state: '逛過其他頁', act: visitOthersThen }] : []),
]));
const order = new Map(jobs.map((job, i) => [job, i]));
jobs.reverse(); // 行動記錄頁最重，排在最前面，避免最後只剩它在跑

const started = Date.now();
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'compare-pages-'));
const sites = [];
const browsers = [];
const results = [];
try {
  const dirs = [resolveSite(opts.base, path.join(tmp, 'base')), resolveSite(opts.target, path.join(tmp, 'target'))];
  if (opts.report) {
    fs.rmSync(REPORT, { recursive: true, force: true });
    fs.mkdirSync(REPORT);
  }
  console.log(`以 ${WORKERS} 個並行比對 ${jobs.length} 組…`);
  sites.push(await serve(dirs[0]), await serve(dirs[1]));
  browsers.push(...await Promise.all(Array.from({ length: WORKERS * 2 }, () => chromium.launch())));

  await Promise.all(Array.from({ length: WORKERS }, async (_, worker) => {
    for (let job; (job = jobs.shift());) {
      const result = await compare(browsers.slice(worker * 2, worker * 2 + 2), sites, job).catch(err => {
        process.exitCode = 1;
        return { ...job, id: `${job.name}-${job.width}-${job.state}`, elements: 0, failed: true, diffs: [`無法比對：${err.message.split('\n')[0]}`] };
      });
      results[order.get(job)] = result;
      if (result.diffs.length) console.log(`✗ ${result.name} ${result.width}px ${result.state}\n    ${result.diffs.join('\n    ')}`);
    }
  }));
  if (opts.report) writeReport(results);
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
} finally {
  await Promise.all(browsers.map(b => b.close()));
  sites.forEach(({ server }) => server.close());
  fs.rmSync(tmp, { recursive: true, force: true });
}

if (results.length) {
  const elements = results.reduce((n, r) => n + r.elements, 0);
  console.log(`\n共 ${results.length} 組（${elements} 個元素），${results.filter(r => r.diffs.length && !r.failed).length} 組有差異，${results.filter(r => r.failed).length} 組無法比對，耗時 ${Math.round((Date.now() - started) / 1000)} 秒`);
  if (opts.report) console.log(`報告：${path.join(REPORT, 'index.html')}`);
}
