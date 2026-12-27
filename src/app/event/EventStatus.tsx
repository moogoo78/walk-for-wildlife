'use client';

import { useEffect, useRef } from 'react';
import styles from './page.module.css';

// 活動時間（台灣時間 UTC+8）
const START = new Date('2026-09-19T11:00:00+08:00');
const END = new Date('2026-09-19T17:30:00+08:00');

function statusText(now: Date) {
  if (now >= END) return '活動已圓滿結束，感謝大家一起為野生動物而走！';
  if (now >= START) return '🎉 活動進行中，快來立法院群賢樓旁找我們！';
  // 依台灣時間計算還有幾個日曆天
  const twToday = new Date(now.getTime() + 8 * 3600000).toISOString().slice(0, 10);
  const days = Math.round((Date.parse('2026-09-19') - Date.parse(twToday)) / 86400000);
  return days === 0 ? '📣 就是今天！11:00 攤位區開放'
    : days === 1 ? '📣 就在明天！' : '倒數 ' + days + ' 天';
}

/** 活動狀態（倒數／進行中／已結束），依瀏覽當下的時間在前端顯示 */
export default function EventStatus() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current!.textContent = statusText(new Date());
  }, []);
  return <div className={styles.heroStatus} id="event-status" ref={ref}></div>;
}
