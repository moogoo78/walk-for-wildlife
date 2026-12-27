# 為野生動物而走行動聯盟 官方網站

Walk for Wildlife Association — 為野生動物而走行動聯盟官方網站原始碼。

本站以 [Next.js](https://nextjs.org/) 靜態輸出（static export）建置，透過 GitHub Pages 部署於 <https://walkforwildlife.org.tw>。

## 頁面

| 網址 | 原始碼 | 說明 |
|---|---|---|
| `/` | `src/app/page.tsx` | 首頁 |
| `/event/` | `src/app/event/` | 2026 遊行活動頁 |
| `/activities/` | `src/app/activities/` | 行動記錄（資料：`data/activities.json`、`data/outlets.json`） |
| `/member/` | `src/app/member/` | 組織架構 |
| `/about/` | `src/app/about/` | 組織章程 |
| `/join/` | `src/app/join/` | 加入我們 |
| `/donate/` | `src/app/donate/` | 捐款支持、捐款徵信 |
| `/documents/` | `src/app/documents/` | 相關文獻（建置中，未放在選單） |
| `/news/` | `src/app/news/` | 訊息專區（資料：`data/news.json`；已不在選單，保留給既有連結） |

舊網址（例如 `/about.html`）在建置後會產生轉址頁，自動導向新網址。

## 本機開發

需要 Node.js 20 以上與 [pnpm](https://pnpm.io/)。

```sh
pnpm install
pnpm dev      # 開發伺服器（預設 3000 埠，被占用時自動改用下一個）
pnpm build    # 輸出靜態網站到 out/
pnpm preview  # 在 http://localhost:8000 預覽 out/ 的內容（需要 python3，先執行 pnpm build）
pnpm compare  # 比對網站在兩個時點的畫面，預設為 main 與目前的 out/（用法見 scripts/compare-pages.mjs）
```

## 部署

推送到 `main` 分支後，GitHub Actions（`.github/workflows/deploy.yml`）會自動建置並發布到 GitHub Pages。repo 的 Settings → Pages → Source 需設為「GitHub Actions」。

## 聯絡

- 📞 0918-832539
- ✉️ <taiwanwalkforwildlife@gmail.com>
- 📍 臺北市文山區汀州路4段88號理學院大樓C202室

## License

[MIT](LICENSE)
