'use client';

import { useState } from 'react';

/** 捐款徵信的一期，點標題展開明細 */
export default function DisclosureCard({ period, count, children }: { period: string; count: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={open ? 'disclosure-card open' : 'disclosure-card'}>
      <button type="button" className="disclosure-card-head" aria-expanded={open} onClick={() => setOpen(v => !v)}>
        <span className="period">{period}</span>{' '}
        <span className="meta">
          <span className="count">{count}</span>{' '}
          <span className="chevron">▼</span>
        </span>
      </button>
      <div className="disclosure-card-body">
        {children}
      </div>
    </div>
  );
}
