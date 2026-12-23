import { periodLabel, periodOf, uniq } from './format';
import type { ActivitiesData } from './types';

const OTHER = '其他';
// 四大類色彩：深林綠、苔綠、鼠尾草綠、步道土黃；其他為灰
const CAT_COLORS = ['#2c5530', '#5f8f63', '#9dbb93', '#c8a564'];
const OTHER_COLOR = '#cfd5cf';

const countOf = (e: { count?: number }) => e.count || 1;

/**
 * 頂部統計：只依期間篩選，數字包含不公開事件（依次數加總）。
 * 大類與類型的順序固定，取自 type_categories（excel「統計」I:J 對照表）。
 */
export default function Stats({ data, periods }: { data: ActivitiesData; periods: Set<string> }) {
  const pass = (p: string) => periods.size === 0 || periods.has(p);
  const categories = uniq(Object.values(data.type_categories));

  const typeCount: Record<string, number> = Object.fromEntries(Object.keys(data.type_categories).map(t => [t, 0]));
  data.events.filter(e => pass(periodOf(e.date))).forEach(e => { typeCount[e.type] += countOf(e); });
  data.hidden.filter(h => pass(h.period)).forEach(h => { typeCount[h.type] += h.events; });
  const catCount: Record<string, number> = Object.fromEntries(categories.map(c => [c, 0]));
  Object.entries(typeCount).forEach(([t, n]) => { catCount[data.type_categories[t]] += n; });
  const total = Object.values(catCount).reduce((a, b) => a + b, 0);
  // 媒體報導依刊出日期計算
  const reports = data.events.flatMap(e => e.reports).filter(r => pass(periodOf(r.date))).length
    + data.hidden.filter(h => pass(h.period)).reduce((n, h) => n + h.reports, 0);

  const typesOf = (c: string) => Object.keys(typeCount).filter(t => data.type_categories[t] === c);
  const mainCats = categories.filter(c => c !== OTHER);
  const colorOf = (c: string) => c === OTHER ? OTHER_COLOR : CAT_COLORS[mainCats.indexOf(c)] || OTHER_COLOR;
  const color = (c: string) => ({ '--c': colorOf(c) }) as React.CSSProperties;

  const otherTypes = typesOf(OTHER).filter(t => typeCount[t]);
  const title = periods.size ? [...periods].sort().map(periodLabel).join('、') : '歷年';

  return (
    <section className="stats" id="stats">
      <h2>
        {title}成果統計
        {data.as_of && <span className="as-of">資料更新日 <time dateTime={data.as_of}>{data.as_of}</time></span>}
      </h2>
      <p className="stats-summary"><strong>{total}</strong> 行動記錄，媒體報導 <strong>{reports}</strong> 篇</p>
      {total > 0 && (
        <div className="share-bar" aria-hidden="true">
          {categories.filter(c => catCount[c]).map(c => (
            <span key={c} style={{ ...color(c), flexGrow: catCount[c] }} title={`${c} ${catCount[c]}`}></span>
          ))}
        </div>
      )}
      <div className="ledger">
        {mainCats.map(c => {
          // 只有同名類型時（例如政策遊說）不列子類；次數為 0 的類型不列
          const subs = typesOf(c).filter(t => (t !== c || typesOf(c).length > 1) && typeCount[t]);
          return (
            <div key={c} className={catCount[c] ? 'ledger-row' : 'ledger-row is-zero'} style={color(c)}>
              <span className="ledger-num">{catCount[c]}</span>
              <span className="ledger-text">
                <span className="ledger-name">{c}</span>
                {subs.length > 0 && <span className="ledger-sub">{subs.map(t => `${t} ${typeCount[t]}`).join('、')}</span>}
              </span>
            </div>
          );
        })}
      </div>
      {categories.includes(OTHER) && catCount[OTHER] > 0 && (
        <p className="cat-other">{`其他 ${catCount[OTHER]}（${otherTypes.map(t => `${t} ${typeCount[t]}`).join('、')}）`}</p>
      )}
    </section>
  );
}
