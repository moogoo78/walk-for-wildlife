import type { Metadata, Viewport } from 'next';
import ProgressBar from '@/components/ProgressBar';
import { SITE_URL } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: '為野生動物而走 行動聯盟',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior：換頁時由 Next 暫時停用平滑捲動（遊行活動頁的 html 有設 scroll-behavior: smooth）
    <html lang="zh-TW" data-scroll-behavior="smooth">
      <body>
        <ProgressBar>{children}</ProgressBar>
      </body>
    </html>
  );
}
