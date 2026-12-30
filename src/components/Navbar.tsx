'use client';

import Link from '@/components/SiteLink';
import { useState } from 'react';

export type NavKey = 'event' | 'activities' | 'member' | 'about' | 'join' | 'donate';

type Item = { key?: NavKey; href: string; label: string };
type Group = { label: string; items: Item[] };

// 相關文獻（/documents）目前不放在選單
const MENU: (Item | Group)[] = [
  { key: 'event', href: '/event', label: '2026 遊行' },
  { key: 'activities', href: '/activities', label: '行動記錄' },
  {
    label: '關於我們',
    items: [
      { key: 'member', href: '/member', label: '組織架構' },
      { key: 'about', href: '/about', label: '組織章程' },
    ],
  },
  { key: 'join', href: '/join', label: '加入我們' },
  {
    label: '捐款支持',
    items: [
      { key: 'donate', href: '/donate', label: '捐款支持' },
      { href: '/donate#disclosure', label: '捐款徵信' },
    ],
  },
];

const MOBILE_MAX_WIDTH = 768;

/** current：目前頁面，選單中對應項目（以及所在的群組）加上 active */
export default function Navbar({ current }: { current?: NavKey }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<Set<string>>(new Set());

  const toggleGroup = (e: React.MouseEvent, label: string) => {
    // 桌面版以 hover 展開；手機版點擊切換
    e.preventDefault();
    if (window.innerWidth > MOBILE_MAX_WIDTH) return;
    setOpenGroups(prev => {
      const next = new Set(prev);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  };

  // 同一頁的 #hash 連結不會換頁，手機選單不收起會蓋住捲到的位置
  const closeMenu = () => {
    setMenuOpen(false);
    setOpenGroups(new Set());
  };

  const link = (item: Item) => (
    <li key={item.href}>
      <Link href={item.href} className={item.key && item.key === current ? 'active' : undefined} onClick={closeMenu}>
        {item.label}
      </Link>
    </li>
  );

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link href="/" className="nav-logo">為野生動物而走 行動聯盟</Link>
        <button className="nav-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(v => !v)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
        <ul className={menuOpen ? 'nav-menu active' : 'nav-menu'}>
          {MENU.map(entry => 'items' in entry ? (
            <li key={entry.label} className={openGroups.has(entry.label) ? 'dropdown open' : 'dropdown'}>
              <a
                href="#"
                className={entry.items.some(i => i.key && i.key === current) ? 'active' : undefined}
                onClick={e => toggleGroup(e, entry.label)}
              >
                {entry.label}
              </a>
              <ul className="dropdown-menu">{entry.items.map(link)}</ul>
            </li>
          ) : link(entry))}
        </ul>
      </div>
    </nav>
  );
}
