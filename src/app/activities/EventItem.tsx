import { LINK_ATTRS, linkify, linkLabel } from './format';
import type { ActivityEvent, Outlets } from './types';

function LinkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function Details({ e, outlets }: { e: ActivityEvent; outlets: Outlets }) {
  return (
    <>
      {e.role === '共同主辦' ? (
        <p>共同主辦{e.partners ? '：' + e.partners : ''}</p>
      ) : e.partners ? (
        <p><span className="label">合作單位：</span>{e.partners}</p>
      ) : null}
      {e.location && <p><span className="label">地點：</span>{e.location}</p>}
      {e.participants != null && <p><span className="label">參與人數：</span>{e.participants.toLocaleString('zh-TW')} 人</p>}
      {e.result && <p className="result"><span className="label">成果與後續：</span>{linkify(e.result)}</p>}
      {e.reports.length > 0 && (
        <ul className="reports">
          {e.reports.map((r, i) => {
            const o = outlets[r.outlet] || { name: r.outlet, type: '' };
            return (
              <li key={i}>
                <span className="report-date">{r.date}</span>
                <span className="report-outlet" title={o.type}>{o.name}</span>
                <a href={r.url} {...LINK_ATTRS}>{r.title || r.url}</a>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

/** 有可展開的細節（合作單位、地點、人數、成果、報導）才顯示「詳細」 */
export const hasDetails = (e: ActivityEvent) =>
  e.role === '共同主辦' || !!e.partners || !!e.location || e.participants != null || !!e.result || e.reports.length > 0;

export default function EventItem({ e, outlets, open, onToggle }: {
  e: ActivityEvent;
  outlets: Outlets;
  open: boolean;
  onToggle: (id: string) => void;
}) {
  const details = hasDetails(e);
  const count = e.count || 1;
  const cls = ['event-item', details && 'has-details', open && 'open'].filter(Boolean).join(' ');
  return (
    <div className={cls} id={e.id} data-id={e.id}>
      <span className="event-date">
        {e.date}
        {e.end_date && <span className="date-end">{e.end_date.slice(0, 4) === e.date.slice(0, 4) ? e.end_date.slice(5) : e.end_date}</span>}
      </span>
      <div className="event-content">
        <span className="event-title">{e.title}</span>
        {e.links.map((l, i) => (
          <a key={i} className="main-link" href={l.url} {...LINK_ATTRS} data-tip={linkLabel(l)} aria-label={linkLabel(l)}><LinkIcon /></a>
        ))}
        <div className="event-meta">
          <span className="event-type" title={e.category}>{e.type}{count > 1 ? ` ×${count}` : ''}</span>
          {e.topics.map(t => <span key={t} className="event-topic">{t}</span>)}
          {details && (
            <div className="toggle-zone" onClick={() => onToggle(e.id)}>
              <button type="button" className="event-toggle">詳細{e.reports.length > 0 ? `（${e.reports.length} 篇報導）` : ''}</button>
            </div>
          )}
          <a className="event-id" href={`#${e.id}`} title="此事件的連結">{e.id}</a>
        </div>
        {details && <div className="event-details"><Details e={e} outlets={outlets} /></div>}
      </div>
    </div>
  );
}
