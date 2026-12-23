import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { pageMetadata } from '@/lib/site';
import './page.css';

export const metadata = pageMetadata({
  title: '相關文獻',
  description: '為野生動物而走聯盟整理的野生動物保育相關文獻與資料。',
  keywords: '為野生動物而走聯盟,野生動物保育,文獻,資料,生物多樣性',
  path: '/documents/',
});

export default function DocumentsPage() {
  return (
    <div className="page-documents">
      <Navbar />

      <div className="page-content">
        <h1 className="page-title">相關文獻</h1>
        <div className="construction-box">
          <div className="construction-icon">🚧</div>
          <p className="construction-text">頁面建置中，敬請期待</p>
        </div>
        <Footer />
      </div>
    </div>
  );
}
