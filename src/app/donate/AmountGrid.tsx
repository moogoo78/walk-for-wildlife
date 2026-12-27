'use client';

import { useState } from 'react';
import styles from './page.module.css';

// 只是示意金額，實際金額在線上捐款頁填寫
const AMOUNTS = [
  { amt: '$500', desc: '支持一堂課' },
  { amt: '$1,000', desc: '支持課程教材' },
  { amt: '$3,000', desc: '支持巡迴活動' },
  { amt: '$5,000', desc: '支持一場講座' },
  { amt: '$10,000', desc: '支持倡議遊行' },
  { amt: '自訂', desc: '隨心捐助' },
];

export default function AmountGrid() {
  const [selected, setSelected] = useState(1);
  return (
    <div className={styles.amountGrid}>
      {AMOUNTS.map(({ amt, desc }, i) => (
        <button key={amt} className={i === selected ? `${styles.amountBtn} ${styles.active}` : styles.amountBtn} onClick={() => setSelected(i)}>
          <span className={styles.amt}>{amt}</span>{' '}
          <span className={styles.desc}>{desc}</span>
        </button>
      ))}
    </div>
  );
}
