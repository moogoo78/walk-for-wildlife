'use client';

import { useState } from 'react';
import styles from './page.module.css';

export type NewsItem = { date: string; source: string; url: string; topic: string; title: string };

const ALL = '全部';

/** 主題分頁與新聞列表；建置時即以「全部」渲染完整列表，切換主題只在前端篩選 */
export default function NewsList({ items }: { items: NewsItem[] }) {
  const [topic, setTopic] = useState(ALL);
  const topics = [ALL, ...new Set(items.map(n => n.topic))];
  const filtered = topic === ALL ? items : items.filter(n => n.topic === topic);

  return (
    <>
      <div id="topic-tabs" className={styles.topicTabs}>
        {topics.map(t => (
          <button key={t} className={t === topic ? `${styles.topicTab} ${styles.active}` : styles.topicTab} onClick={() => setTopic(t)}>{t}</button>
        ))}
      </div>
      <div id="news-list" className={styles.newsList}>
        {filtered.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#888', padding: '40px' }}>暫無資料</p>
        ) : filtered.map((n, i) => (
          <div className={styles.newsItem} key={`${n.date}-${i}`}>
            <span className={styles.newsDate}>{n.date}</span>
            <div className={styles.newsContent}>
              {/* 標題是網址（沒有標題）時改顯示來源 */}
              <span className={styles.newsTitle}>{n.title.startsWith('http') ? n.source : n.title}</span>
              <div className={styles.newsMeta}>
                <span className={styles.newsSource}>{n.source}</span>{' '}
                <span className={styles.newsTopic}>{n.topic}</span>{' '}
                {n.url && n.url.startsWith('http') && <a href={n.url} target="_blank" className={styles.newsLink}>查看連結</a>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
