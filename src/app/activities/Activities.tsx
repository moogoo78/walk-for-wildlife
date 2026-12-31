'use client';

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import EventItem, { hasDetails } from './EventItem';
import { periodLabel, periodOf, uniq } from './format';
import Stats from './Stats';
import type { ActivitiesData, ActivityEvent, Outlets } from './types';
import styles from './page.module.css';

const HIDDEN_NOTE = '※部分工作如私下拜會、閉門會議，因涉及合作對象或進行中的協商，不公開細節，但同樣納入統計數字。';

type FilterKey = 'period' | 'type' | 'topic';
// 每個篩選是一個 Set，空集合代表「全部」
type Filters = Record<FilterKey, Set<string>>;
const NO_FILTERS: Filters = { period: new Set(), type: new Set(), topic: new Set() };

/** 搜尋用文字：以空白分隔多個關鍵字，須全部符合（不分大小寫） */
function searchTextOf(e: ActivityEvent, outlets: Outlets) {
  return [
    e.id, e.title, e.type, e.category, ...e.topics, e.role, e.partners, e.location, e.result, ...e.links.map(l => l.title),
    ...e.reports.flatMap(r => [r.title, r.outlet, outlets[r.outlet]?.name]),
  ].filter(Boolean).join('\n').toLowerCase();
}

/**
 * 行動記錄的統計、篩選、搜尋與事件列表。
 * 建置時以初始狀態（無篩選、全部收合）渲染出完整內容，之後的互動都在前端進行。
 */
export default function Activities({ data, outlets }: { data: ActivitiesData; outlets: Outlets }) {
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [search, setSearch] = useState('');
  const [opened, setOpened] = useState<Set<string>>(new Set());
  // 「全部展開／全部收合」的選中狀態；個別切換後兩者都不選（null）
  const [allOpen, setAllOpen] = useState<boolean | null>(false);
  const searchRef = useRef<HTMLInputElement>(null);
  // 由網址 #事件ID 指定、等畫面更新後要捲動到的事件（捲動一次後清除）
  const scrollToRef = useRef<string | null>(null);

  const searchText = useMemo(() => new Map(data.events.map(e => [e.id, searchTextOf(e, outlets)])), [data, outlets]);
  const words = search.trim().toLowerCase().split(/\s+/).filter(Boolean);

  const pass = (key: FilterKey, value: string) => filters[key].size === 0 || filters[key].has(value);
  // 議題為多選標籤：任一議題符合即可
  const passTopics = (topics: string[]) => filters.topic.size === 0 || topics.some(t => filters.topic.has(t));

  const events = data.events.filter(e =>
    pass('period', periodOf(e.date)) && pass('type', e.type) && passTopics(e.topics)
    && words.every(w => searchText.get(e.id)!.includes(w)));
  // 不公開事件沒有議題，選了議題就不列出；搜尋時也不列出（沒有可比對的文字）
  const hidden = filters.topic.size || words.length ? [] : data.hidden.filter(h => pass('period', h.period) && pass('type', h.type));
  const hiddenTotal = hidden.reduce((n, h) => n + h.events, 0);
  const filtering = words.length > 0 || Object.values(filters).some(s => s.size > 0);

  // 篩選選項
  const filterRows = useMemo(() => {
    const periods = uniq([...data.events.map(e => periodOf(e.date)), ...data.hidden.map(h => h.period)]).sort().reverse();
    const topicCount: Record<string, number> = {};
    data.events.forEach(e => e.topics.forEach(t => { topicCount[t] = (topicCount[t] || 0) + 1; }));
    const topics = Object.keys(topicCount).sort((a, b) => topicCount[b] - topicCount[a]);
    return [
      { key: 'period' as const, label: '期間', values: periods, fmt: periodLabel },
      { key: 'type' as const, label: '類別', values: Object.keys(data.type_categories), fmt: (v: string) => v },
      { key: 'topic' as const, label: '議題', values: topics, fmt: (v: string) => v },
    ];
  }, [data]);

  const onFilterClick = (key: FilterKey, value: string, ev: React.MouseEvent) => {
    setFilters(prev => {
      const set = new Set(prev[key]);
      if (!value) {
        set.clear();
      } else if (ev.ctrlKey || ev.metaKey) {
        if (set.has(value)) set.delete(value);
        else set.add(value);
      } else {
        set.clear();
        set.add(value);
      }
      return { ...prev, [key]: set };
    });
  };

  const toggleOne = (id: string) => {
    setOpened(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setAllOpen(null);
  };

  // 全部展開：目前列出的事件都加入展開；全部收合：全部清除
  const toggleAll = (open: boolean) => {
    setOpened(prev => open ? new Set([...prev, ...events.filter(hasDetails).map(e => e.id)]) : new Set());
    setAllOpen(open);
  };

  // 網址帶 #事件ID 時捲動到該事件並展開；被篩選掉時先清除篩選與搜尋
  const gotoHash = useCallback(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id || !data.events.some(e => e.id === id)) return;
    if (!document.getElementById(id)) {
      setFilters(NO_FILTERS);
      setSearch('');
    }
    setOpened(prev => new Set(prev).add(id));
    setAllOpen(null);
    scrollToRef.current = id;
  }, [data]);

  useEffect(() => {
    // 首次載入也要處理網址中的 #事件ID；放到下一個 task，避免在 effect 中同步更新 state
    const timer = setTimeout(gotoHash);
    window.addEventListener('hashchange', gotoHash);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('hashchange', gotoHash);
    };
  }, [gotoHash]);

  useLayoutEffect(() => {
    if (!scrollToRef.current) return;
    document.getElementById(scrollToRef.current)?.scrollIntoView({ block: 'start', behavior: 'instant' });
    scrollToRef.current = null;
  });

  const resetSearch = () => {
    setSearch('');
    searchRef.current?.focus();
  };

  const periods = uniq(events.map(e => periodOf(e.date)));
  const hiddenByType: Record<string, number> = {};
  hidden.forEach(h => { hiddenByType[h.type] = (hiddenByType[h.type] || 0) + h.events; });

  return (
    <>
      <Stats data={data} periods={filters.period} />
      <div className={styles.filterArea}>
        <div id="filters">
          {filterRows.map(({ key, label, values, fmt }) => (
            <div className={styles.filterRow} data-key={key} key={key}>
              <span className={styles.filterLabel}>{label}</span>
              <div className={styles.filterOptions}>
                <button className={filters[key].size === 0 ? `${styles.topicTab} ${styles.active}` : styles.topicTab} onClick={ev => onFilterClick(key, '', ev)}>全部</button>
                {values.map(v => (
                  <button key={v} className={filters[key].has(v) ? `${styles.topicTab} ${styles.active}` : styles.topicTab} onClick={ev => onFilterClick(key, v, ev)}>{fmt(v)}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className={styles.filterHint}>按住 Ctrl / ⌘ 可複選</p>
      </div>

      <div className={styles.searchBox}>
        <input
          type="search"
          id="search"
          ref={searchRef}
          value={search}
          onChange={ev => setSearch(ev.target.value)}
          placeholder="搜尋標題、合作單位、地點、媒體或報導標題…"
          aria-label="搜尋"
        />
        <button type="button" id="search-reset" onClick={resetSearch}>清除</button>
      </div>
      <div className={styles.listBar}>
        <span className={styles.resultCount} id="result-count">{filtering ? `符合條件的有 ${events.length} 件` : `共 ${events.length} 件`}</span>
        <span className={styles.toggleAll}>
          <button type="button" className={allOpen === true ? styles.active : undefined} onClick={() => toggleAll(true)}>全部展開</button>{' '}
          <button type="button" className={allOpen === false ? styles.active : undefined} onClick={() => toggleAll(false)}>全部收合</button>
        </span>
      </div>
      <div id="event-list">
        {!events.length && !hiddenTotal ? (
          <p style={{ textAlign: 'center', color: '#888', padding: '40px' }}>暫無資料</p>
        ) : (
          <>
            {periods.map(p => [
              <h2 className={styles.periodHeading} key={p}>{periodLabel(p)}</h2>,
              ...events.filter(e => periodOf(e.date) === p).map(e => (
                <EventItem key={e.id} e={e} outlets={outlets} open={opened.has(e.id)} onToggle={toggleOne} />
              )),
            ])}
            {hiddenTotal > 0 && (
              <div className={styles.hiddenBlock}>
                <p>{`另有 ${hiddenTotal} 次未揭露細節的工作：${Object.keys(data.type_categories)
                  .filter(t => hiddenByType[t]).map(t => `${t} ${hiddenByType[t]} 次`).join('、')}。`}</p>
                <p>{HIDDEN_NOTE}</p>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
