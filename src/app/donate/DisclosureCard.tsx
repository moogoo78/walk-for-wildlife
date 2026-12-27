'use client';

import { useState } from 'react';
import styles from './page.module.css';

/** 捐款徵信的一期，點標題展開明細 */
export default function DisclosureCard({ period, count, children }: { period: string; count: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={open ? `${styles.disclosureCard} ${styles.open}` : styles.disclosureCard}>
      <button type="button" className={styles.disclosureCardHead} aria-expanded={open} onClick={() => setOpen(v => !v)}>
        <span className={styles.period}>{period}</span>{' '}
        <span className={styles.meta}>
          <span className={styles.count}>{count}</span>{' '}
          <span className={styles.chevron}>▼</span>
        </span>
      </button>
      <div className={styles.disclosureCardBody}>
        {children}
      </div>
    </div>
  );
}
