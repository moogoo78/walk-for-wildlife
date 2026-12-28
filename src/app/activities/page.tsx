import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { pageMetadata } from '@/lib/site';
import activities from '../../../data/activities.json';
import outlets from '../../../data/outlets.json';
import Activities from './Activities';
import type { ActivitiesData, Outlets } from './types';
import styles from './page.module.css';

export const metadata = pageMetadata({
  title: '行動記錄',
  description: '為野生動物而走行動聯盟歷年行動記錄：記者會、政策遊說、演講、擺攤與媒體報導紀錄。',
  path: '/activities/',
});

export default function ActivitiesPage() {
  return (
    <div className={styles.page}>
      <Navbar current="activities" />

      <div className="page-content">
        <h1 className="page-title">行動記錄</h1>
        <Activities data={activities as ActivitiesData} outlets={outlets as Outlets} />
        <Footer />
      </div>
    </div>
  );
}
