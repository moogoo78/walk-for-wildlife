import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { pageMetadata } from '@/lib/site';
import JoinForm from './JoinForm';
import styles from './page.module.css';

export const metadata = pageMetadata({
  title: '加入我們',
  description: '加入為野生動物而走行動聯盟，成為會員、志工或合作夥伴，一同為台灣野生動物保育發聲。',
  keywords: '為野生動物而走行動聯盟,加入會員,志工招募,野生動物保育,生物多樣性,合作夥伴',
  path: '/join/',
});

export default function JoinPage() {
  return (
    <>
      <Navbar current="join" />

      <div className="page-content">
        <h1 className="page-title">加入我們</h1>

        <div className={styles.introSection}>
          <p>感謝您對野生動物保育的關注與支持！</p>
          <p>無論您想成為志工、合作夥伴，或是單純想了解更多資訊，都歡迎與我們聯繫。</p>
        </div>

        <JoinForm />

        <Footer />
      </div>
    </>
  );
}
