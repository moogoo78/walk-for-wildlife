'use client';

import { useState } from 'react';

export type NewsItem = { date: string; source: string; url: string; topic: string; title: string };

const ALL = '全部';

/** 主題分頁與新聞列表；建置時即以「全部」渲染完整列表，切換主題只在前端篩選 */
export default function NewsList({ items }: { items: NewsItem[] }) {
  const [topic, setTopic] = useState(ALL);
  const topics = [ALL, ...new Set(items.map(n => n.topic))];
  const filtered = topic === ALL ? items : items.filter(n => n.topic === topic);

  return (
    <>
      <div id="topic-tabs" className="topic-tabs">
        {topics.map(t => (
          <button key={t} className={t === topic ? 'topic-tab active' : 'topic-tab'} onClick={() => setTopic(t)}>{t}</button>
        ))}
      </div>
      <div id="news-list" className="news-list">
        {filtered.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#888', padding: '40px' }}>暫無資料</p>
        ) : filtered.map((n, i) => (
          <div className="news-item" key={`${n.date}-${i}`}>
            <span className="news-date">{n.date}</span>
            <div className="news-content">
              {/* 標題是網址（沒有標題）時改顯示來源 */}
              <span className="news-title">{n.title.startsWith('http') ? n.source : n.title}</span>
              <div className="news-meta">
                <span className="news-source">{n.source}</span>{' '}
                <span className="news-topic">{n.topic}</span>{' '}
                {n.url && n.url.startsWith('http') && <a href={n.url} target="_blank" className="news-link">查看連結</a>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
