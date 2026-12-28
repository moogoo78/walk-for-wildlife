import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { pageMetadata } from '@/lib/site';
import styles from './page.module.css';

export const metadata = pageMetadata({
  title: '組織架構',
  description: '為野生動物而走行動聯盟的組織架構，包含理事會、監事會與工作團隊成員介紹。',
  keywords: '為野生動物而走行動聯盟,組織架構,理事會,監事會,野生動物保育,生物多樣性',
  path: '/member/',
});

export default function MemberPage() {
  return (
    <>
      <Navbar current="member" />

      <div className="page-content">
        <h1 className="page-title">組織架構</h1>
        <table className={styles.memberTable}>
          <thead>
            <tr>
              <th>職稱</th>
              <th>姓名</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className={styles.position}>理事長</td><td>李宗宸</td></tr>
            <tr><td className={styles.position}>常務理事</td><td>吳奕達</td></tr>
            <tr><td className={styles.position}>常務理事</td><td>鍾惠名</td></tr>
            <tr><td className={styles.position}>理事</td><td>鍾咏慶</td></tr>
            <tr><td className={styles.position}>理事</td><td>黃榆翔</td></tr>
            <tr><td className={styles.position}>理事</td><td>李宜龍</td></tr>
            <tr><td className={styles.position}>理事</td><td>洪巧蓁</td></tr>
            <tr><td className={styles.position}>理事</td><td>林岱芳</td></tr>
            <tr><td className={styles.position}>理事</td><td>林湘芸</td></tr>
            <tr><td className={styles.position}>常務監事</td><td>林思民</td></tr>
            <tr><td className={styles.position}>監事</td><td>曾惠芸</td></tr>
            <tr><td className={styles.position}>監事</td><td>蔡岱樺</td></tr>
          </tbody>
        </table>
        <Footer />
      </div>
    </>
  );
}
