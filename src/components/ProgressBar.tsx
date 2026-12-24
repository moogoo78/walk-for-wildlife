'use client';

import { ProgressProvider } from '@bprogress/next/app';

// 站內換頁時頂端的進度條（由 SiteLink 啟動，故關閉內建的點擊攔截）。導覽列是深綠底，進度條疊在上面，故用站上既有的淺綠色。
export default function ProgressBar({ children }: { children: React.ReactNode }) {
  return (
    <ProgressProvider height="3px" color="#c8e6ce" options={{ showSpinner: false }} shallowRouting disableAnchorClick>
      {children}
    </ProgressProvider>
  );
}
