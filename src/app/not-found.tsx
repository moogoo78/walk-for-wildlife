import type { Metadata } from 'next';
import Link from '@/components/SiteLink';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { SITE_NAME } from '@/lib/site';

// 靜態輸出為 404.html，GitHub Pages 找不到頁面時顯示（Next 會自動加上 noindex）
export const metadata: Metadata = {
  title: { absolute: `找不到頁面 - ${SITE_NAME}` },
};

export default function NotFound() {
  return (
    <div className="page-not-found">
      <Navbar />
      <div className="page-content">
        <h1 className="page-title">找不到頁面</h1>
        <p style={{ textAlign: 'center', color: '#666', padding: '20px 0 40px' }}>
          您要找的頁面不存在或已移除，請由上方選單瀏覽，或<Link href="/" style={{ color: 'var(--green-dark)' }}>回到首頁</Link>。
        </p>
        <Footer />
      </div>
    </div>
  );
}
