# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Website for 為野生動物而走行動聯盟 (Walk for Wildlife Association), built with **Next.js (App Router) as a fully static export** (`output: 'export'` → `out/`) and deployed to GitHub Pages at https://walkforwildlife.org.tw (the custom domain is set in the repo's Settings → Pages). Content is Traditional Chinese. There is no server: everything, including the data-driven pages, is rendered at build time.

## Running locally

```sh
pnpm install
pnpm dev          # dev server (default port 3000; moves to the next free port if taken)
pnpm build        # static export to out/ (+ legacy .html redirect pages)
pnpm preview      # serve the built out/ at http://localhost:8000 (needs python3; run pnpm build first)
pnpm lint
pnpm compare      # visually compare the site at two points in time; default: main vs the current out/ (options: see scripts/compare-pages.mjs)
```

There is no test suite.

## Architecture

- `src/app/<page>/page.tsx` — one route per page (`/about/`, `/activities/`, …); the home page is `src/app/page.tsx`. Pages are server components; interactive parts are small `'use client'` components next to the page (e.g. `join/JoinForm.tsx`, `donate/AmountGrid.tsx`, `event/SectionNav.tsx`).
- **Shared UI lives in one place**: `src/components/Navbar.tsx` (menu items, dropdowns, mobile toggle) and `src/components/Footer.tsx`. Each page renders `<Navbar current="…" />` itself (the `current` key marks the active item and its dropdown group) and places `<Footer />` where its layout needs it (most pages put it inside their content box).
- **Internal links**: use `@/components/SiteLink` (a `next/link` wrapper), not `next/link` directly. It starts the top progress bar (`src/components/ProgressBar.tsx`, `@bprogress/next`) on client-side navigation; bprogress's own anchor-click detection is turned off because it only binds links after a DOM mutation, so on these fully prerendered pages the first click showed nothing.
- **CSS**: `src/app/globals.css` holds the colour variables (`--green-dark`, …), reset, navbar, footer and the shared `.page-content` / `.page-title`. Everything else is a CSS Module next to the page (`src/app/<page>/page.module.css`; home: `src/app/page.module.css`), used as `styles.camelCase`. Element selectors and overrides of `html`/`body`/`footer` in a module are anchored to the page's wrapper class (`.page h2`, `body:has(.page)`), because client-side navigation keeps earlier pages' CSS loaded.
- **Metadata**: `pageMetadata()` in `src/lib/site.ts` builds title / description / canonical / og / twitter for each page. Building with `NOINDEX` set (a repo variable passed in by `deploy.yml`, for test deployments on forks) marks every page `noindex`.
- Brand green palette: `--green-dark` (`#2c5530`), `--green` (`#4a7c59`), with light backgrounds like `--bg-pale` (`#f8faf8`). Use the variables, not the hex values.
- Static assets (images, PDFs, `banner.jpg`, `robots.txt`, `sitemap.xml`) are in `public/`; reference them with absolute paths (`/images/…`).

### URLs and legacy redirects

`trailingSlash: true`, so each page is exported as `out/<page>/index.html` and its canonical URL is `/<page>/`. (Not `false`: Next also writes an `out/<page>/` directory of RSC files, and GitHub Pages would treat `/<page>` as that directory and 404.)

The old site used `/<page>.html`. After `next build`, `scripts/legacy-redirects.mjs` writes `out/<page>.html` redirect pages (keeping `?query` and `#hash`) so old links and search results keep working. **When adding or removing a page, update the `PAGES` list in that script and `public/sitemap.xml`.**

### Data-driven pages

Data lives in `data/` and is imported by the page at build time (no runtime `fetch`):

- `/news/` (訊息專區) reads `data/news.json`. It is no longer linked from the menu (replaced by 行動記錄) but kept for existing external links.
- `/activities/` (行動記錄) reads `data/activities.json` and `data/outlets.json` — see below.

## `data/news.json` (the news feed)

Array of objects, **sorted newest-first**, each with exactly these keys in this order:

```json
{ "date": "YYYY-MM-DD", "source": "…", "url": "https://…", "topic": "…", "title": "…" }
```

Conventions the render logic in `src/app/news/NewsList.tsx` depends on:
- `date` must be zero-padded `YYYY-MM-DD`.
- The "查看連結" button only renders when `url` starts with `http`; otherwise it is hidden. Prefer a real article URL, but an entry with `url: ""` is valid and simply shows no link.
- If `title` starts with `http` (a bare link with no headline), the list displays `source` in its place instead of the raw URL.
- `topic` drives the filter tabs — reuse existing topic strings (e.g. 新聞, 記者會, 新聞稿, 定期宣導) rather than inventing near-duplicates, or a new tab appears.

## Updating the news feed from source data

`source/` (gitignored) holds the master spreadsheets (a Google-Sheets export "聯盟成績連結彙整", as `.csv` and `.xlsx`). These are the input used to extend `data/news.json`. Key gotchas learned from doing this:
- The CSV's 連結 column usually contains the **headline text, not a URL**. The real article URLs live as **embedded hyperlinks** in the `.xlsx` 連結 column (column D) — read them via the cell's hyperlink target (unzip the xlsx and map `xl/worksheets/_rels/sheet1.xml.rels`, or use openpyxl's `cell.hyperlink.target`), not the displayed text.
- Only prepend rows newer than the current top of `data/news.json`; older rows already exist there (with their real URLs) and should be left untouched.
- Watch for date typos in the source (e.g. year slips) and normalize to `YYYY-MM-DD`.
- Strip tracking params (`fbclid`, `utm_*`, Facebook `__cft__`/`__tn__`, MSN render junk) from URLs, but preserve functional query params that identify the article/video (e.g. `unid=`, YouTube `v=`, chinatimes `?chdtv`).

## 行動記錄 (activities) 頁面資料來源

行動記錄頁的資料有額外的建置流程：資料來源是 `source/` 目錄中的 excel 登記表（不進版控），以 `python3 scripts/build_activities.py` 建置出公開的 `data/activities.json`；媒體表 `data/outlets.json` 人工維護。頁面元件在 `src/app/activities/`。JSON 規格、建置與驗證規則見 `docs/activities.md`。

## Git / deploy

`main` is the deployed branch. Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `out/` to GitHub Pages (the repo's Settings → Pages → Source must be **GitHub Actions**). The remote is SSH (`git@github.com:…`); in some environments outbound port 22 is blocked — if `git push` hangs, SSH over port 443 (`ssh.github.com`) is the workaround.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
