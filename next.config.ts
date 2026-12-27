import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // 靜態輸出到 out/，由 GitHub Pages 提供（見 .github/workflows/deploy.yml）
  output: 'export',
  // 每頁輸出成 about/index.html（網址 /about/）。不用 false（輸出 about.html）是因為 Next 同時會產生
  // about/ 目錄放 RSC 檔，GitHub Pages 對 /about 會優先當目錄處理而 404。
  // 舊網址 /about.html 由 scripts/legacy-redirects.mjs 在建置後產生轉址頁。
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
