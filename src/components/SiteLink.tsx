'use client';

import NextLink from 'next/link';
import { useProgress } from '@bprogress/next';

type Props = React.ComponentProps<typeof NextLink>;

// 站內連結：client-side 換頁時啟動頂端進度條（換頁完成後由 ProgressProvider 自動結束）。
// 不用 bprogress 內建的點擊攔截，因為它要等頁面 DOM 變動過才會綁上連結，
// 而本站頁面全是預先渲染，第一次點擊常常不會顯示進度條。
export default function SiteLink({ onNavigate, ...props }: Props) {
  const { start } = useProgress();
  return (
    <NextLink
      {...props}
      onNavigate={e => {
        let cancelled = false;
        onNavigate?.({ preventDefault: () => { cancelled = true; e.preventDefault(); } });
        // 同一頁（含只換 #hash）路徑不變，進度條不會自動結束，所以不啟動
        // （比對時忽略結尾斜線：href 寫 /about，實際網址是 /about/）
        const path = (p: string) => p.replace(/\/$/, '');
        const to = new URL(String(props.href), location.href);
        if (!cancelled && path(to.pathname) !== path(location.pathname)) start();
      }}
    />
  );
}
