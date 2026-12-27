import { LINK_ATTRS, linkify, linkLabel } from './format';
import type { ActivityEvent, Outlets } from './types';
import styles from './page.module.css';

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
        <p><span className={styles.label}>合作單位：</span>{e.partners}</p>
      ) : null}
      {e.location && <p><span className={styles.label}>地點：</span>{e.location}</p>}
      {e.participants != null && <p><span className={styles.label}>參與人數：</span>{e.participants.toLocaleString('zh-TW')} 人</p>}
      {e.result && <p className={styles.result}><span className={styles.label}>成果與後續：</span>{linkify(e.result)}</p>}
      {e.reports.length > 0 && (
        <ul className={styles.reports}>
          {e.reports.map((r, i) => {
            const o = outlets[r.outlet] || { name: r.outlet, type: '' };
            return (
              <li key={i}>
                <span className={styles.reportDate}>{r.date}</span>
                <span className={styles.reportOutlet} title={o.type}>{o.name}</span>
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
  const cls = open ? `${styles.eventItem} ${styles.open}` : styles.eventItem;
  return (
    <div className={cls} id={e.id} data-id={e.id}>
      <span className={styles.eventDate}>
        {e.date}
        {e.end_date && <span className={styles.dateEnd}>{e.end_date.slice(0, 4) === e.date.slice(0, 4) ? e.end_date.slice(5) : e.end_date}</span>}
      </span>
      <div className={styles.eventContent}>
        <span className={styles.eventTitle}>{e.title}</span>
        {e.links.map((l, i) => (
          <a key={i} className={styles.mainLink} href={l.url} {...LINK_ATTRS} data-tip={linkLabel(l)} aria-label={linkLabel(l)}><LinkIcon /></a>
        ))}
        <div className={styles.eventMeta}>
          <span className={styles.eventType} title={e.category}>{e.type}{count > 1 ? ` ×${count}` : ''}</span>
          {e.topics.map(t => <span key={t} className={styles.eventTopic}>{t}</span>)}
          {details && (
            <div className={styles.toggleZone} onClick={() => onToggle(e.id)}>
              <button type="button" className={styles.eventToggle}>詳細{e.reports.length > 0 ? `（${e.reports.length} 篇報導）` : ''}</button>
            </div>
          )}
          <a className={styles.eventId} href={`#${e.id}`} title="此事件的連結">{e.id}</a>
        </div>
        {details && <div className={styles.eventDetails}><Details e={e} outlets={outlets} /></div>}
      </div>
    </div>
  );
}
