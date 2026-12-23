import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { pageMetadata } from '@/lib/site';
import news from '../../../data/news.json';
import NewsList from './NewsList';
import './page.css';

// 站內已不提供連結（由行動記錄取代），保留頁面給既有的外部連結與搜尋結果
export const metadata = pageMetadata({
  title: '訊息專區',
  description: '為野生動物而走聯盟的最新活動、倡議行動與野生動物保育議題相關訊息。',
  keywords: '野生動物保育,生物多樣性,流浪動物,遊蕩犬貓,為野生動物而走聯盟,最新消息,倡議活動',
  path: '/news/',
});

export default function NewsPage() {
  return (
    <div className="page-news">
      <Navbar />

      <div className="page-content">
        <h1 className="page-title">訊息專區</h1>
        <NewsList items={news} />
        <Footer />
      </div>
    </div>
  );
}
