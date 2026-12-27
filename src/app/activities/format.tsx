// 事件列表用的純函式：期間、連結說明、文字中的網址

import type { Link } from './types';

export const LINK_ATTRS = { target: '_blank', rel: 'noopener' } as const;

/** 日期 → 半年期間，例如 2026-03-01 → 2026-H1 */
export const periodOf = (date: string) => `${date.slice(0, 4)}-H${Number(date.slice(5, 7)) <= 6 ? 1 : 2}`;
/** 2026-H1 → 2026上 */
export const periodLabel = (p: string) => `${p.slice(0, 4)}${p.endsWith('H1') ? '上' : '下'}`;

export const uniq = <T,>(arr: T[]) => [...new Set(arr)];

const isFacebook = (host: string) => /(^|\.)(facebook\.com|fb\.com|fb\.watch)$/.test(host);
const hostOf = (u: string) => {
  try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; }
};

/** 主要連結的說明（tooltip）：有填說明就用，否則依網域產生 */
export function linkLabel(link: Link) {
  if (link.title) return link.title;
  let url;
  try { url = new URL(link.url); } catch { return link.url; }
  const host = url.hostname.replace(/^www\./, '');
  if (isFacebook(host)) {
    // 只有聯盟粉專路徑才算聯盟貼文；share 短網址等無法判斷來源的視為一般臉書貼文
    return /^\/TaiwanWalkForWildlife(\/|$)/i.test(url.pathname) ? '聯盟臉書貼文' : '臉書貼文';
  }
  if (/(^|\.)instagram\.com$/.test(host)) return 'Instagram 貼文';
  if (/(^|\.)(youtube\.com|youtu\.be)$/.test(host)) return 'YouTube 影片';
  return host;
}

/** 文字中的網址轉成連結：臉書顯示「（臉書貼文）」，其他顯示「連結」 */
export function linkify(text: string) {
  return text.split(/(https?:\/\/[^\s，。、；）)」』】]+)/).map((part, i) => {
    if (i % 2 === 0) return part;
    const label = isFacebook(hostOf(part)) ? '（臉書貼文）' : '連結';
    return <a key={i} href={part} {...LINK_ATTRS}>{label}</a>;
  });
}
