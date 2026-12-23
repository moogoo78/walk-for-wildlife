// 舊站網址（/about.html 等）在改用 Next.js 後變成 /about/。建置後在 out/ 產生同名的轉址頁，
// 讓既有連結、書籤與搜尋結果繼續可用（網址中的 #hash 一併帶過去，例如 /donate.html#disclosure）。
// 用法：next build 之後執行（package.json 的 build 已串好）。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'out');
const SITE_URL = 'https://walkforwildlife.org.tw';

// 舊檔名 → 新路徑
const PAGES = {
  index: '/',
  about: '/about/',
  activities: '/activities/',
  documents: '/documents/',
  donate: '/donate/',
  event: '/event/',
  join: '/join/',
  member: '/member/',
  news: '/news/',
};

const html = (to) => `<!DOCTYPE html>
<html lang="zh-TW">
<head>
<meta charset="UTF-8">
<title>頁面已移至 ${to}</title>
<link rel="canonical" href="${SITE_URL}${to}">
<script>location.replace(${JSON.stringify(to)} + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0; url=${to}">
</head>
<body><p>頁面已移至 <a href="${to}">${SITE_URL}${to}</a></p></body>
</html>
`;

if (!fs.existsSync(OUT)) {
  console.error('找不到 out/，請先執行 next build');
  process.exit(1);
}
const written = [];
for (const [name, to] of Object.entries(PAGES)) {
  // index.html 就是首頁本身，不能覆寫
  if (name === 'index') continue;
  const file = path.join(OUT, `${name}.html`);
  if (!fs.existsSync(path.join(OUT, to, 'index.html'))) {
    console.error(`找不到 ${to} 的輸出，跳過 ${name}.html`);
    process.exitCode = 1;
    continue;
  }
  fs.writeFileSync(file, html(to));
  written.push(`${name}.html`);
}
console.log(`已產生舊網址轉址頁：${written.join('、')}`);
