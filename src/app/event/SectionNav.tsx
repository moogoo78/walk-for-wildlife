'use client';

import { useEffect, useRef } from 'react';
import styles from './page.module.css';

const SECTIONS = [
  { id: 'info', label: '活動資訊' },
  { id: 'schedule', label: '活動流程' },
  { id: 'signs', label: '標語下載' },
  { id: 'stalls', label: '攤位介紹' },
  { id: 'talks', label: '短講接力' },
];

/** 章節導覽：黏在導覽列正下方，並標示目前捲動到的章節 */
export default function SectionNav() {
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const nav = navRef.current!;
    const list = listRef.current!;
    const navbar = document.querySelector<HTMLElement>('.navbar')!;
    const links = Array.from(list.querySelectorAll('a'));
    const sections = SECTIONS.map(s => document.getElementById(s.id)!);

    const offset = () => navbar.offsetHeight + nav.offsetHeight;
    const place = () => {
      nav.style.top = navbar.offsetHeight + 'px';
      sections.forEach(sec => { sec.style.scrollMarginTop = (offset() + 10) + 'px'; });
    };
    const highlight = () => {
      const line = offset() + 20;
      let current = 0;
      sections.forEach((sec, i) => {
        if (sec.getBoundingClientRect().top <= line) current = i;
      });
      // 捲到頁尾時，最後一節即使很短也算目前章節
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = sections.length - 1;
      }
      links.forEach((a, i) => a.classList.toggle(styles.current, i === current));
      // 窄螢幕時章節列可左右捲動，讓目前章節保持可見
      if (list.scrollWidth > list.clientWidth) {
        list.scrollLeft = links[current].offsetLeft - 12;
      }
    };
    const onResize = () => { place(); highlight(); };

    place();
    highlight();
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', highlight, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', highlight);
    };
  }, []);

  return (
    <nav className={styles.sectionNav} aria-label="頁面章節" ref={navRef}>
      <ul ref={listRef}>
        {SECTIONS.map(s => <li key={s.id}><a href={`#${s.id}`}>{s.label}</a></li>)}
      </ul>
    </nav>
  );
}
