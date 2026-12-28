'use client';

import { useState } from 'react';
import styles from './page.module.css';

const DONATE_URL = 'https://walkforwildlife.neticrm.tw/civicrm/contribute/transact?reset=1&id=2';

// value 不在 NetiCRM 的選項中時，要同時帶 _grouping 才會填入自訂金額
const AMOUNTS = [
  { value: 500, amt: '$500', desc: '支持一堂課' },
  { value: 1000, amt: '$1,000', desc: '支持課程教材' },
  { value: 3000, amt: '$3,000', desc: '支持巡迴活動' },
  { value: 5000, amt: '$5,000', desc: '支持一場講座' },
  { value: 10000, amt: '$10,000', desc: '支持倡議遊行' },
  { value: null, amt: '自訂', desc: '隨心捐助' },
];

function donateHref(value: number | null) {
  return value ? `${DONATE_URL}&_grouping=recurring&_amt=${value}` : DONATE_URL;
}

export default function AmountGrid() {
  const [selected, setSelected] = useState(1);
  return (
    <>
      <div className={styles.amountGrid}>
        {AMOUNTS.map(({ value, amt, desc }, i) => (
          <a
            key={amt}
            href={donateHref(value)}
            className={i === selected ? `${styles.amountBtn} ${styles.active}` : styles.amountBtn}
            onClick={(e) => {
              // 一般點擊只選取金額；按著修飾鍵時照常開啟連結（中鍵不會觸發 click）
              if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              setSelected(i);
            }}
          >
            <span className={styles.amt}>{amt}</span>{' '}
            <span className={styles.desc}>{desc}</span>
          </a>
        ))}
      </div>

      <a href={donateHref(AMOUNTS[selected].value)} target="_blank" className={styles.donateMainBtn}>
        前往線上捐款 →
      </a>
    </>
  );
}
