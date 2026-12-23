import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { pageMetadata } from '@/lib/site';
import './home.css';

export const metadata = pageMetadata({
  description: '為野生動物而走聯盟是關注野生動物保育與伴侶動物福祉的青年團體，致力於為無法言語的野生動物與遊蕩犬貓發聲，推動生物多樣性主流化與生態保育倡議。',
  socialTitle: '為野生動物而走聯盟',
  socialDescription: '為無法言語的野生動物與遊蕩犬貓發聲，推動生物多樣性主流化與生態保育倡議。',
  keywords: '野生動物保育,生物多樣性,流浪動物,遊蕩犬貓,為野生動物而走聯盟,Taiwan Wildlife Parade,生態保育,動物福祉',
  path: '/',
});

export default function Home() {
  return (
    <div className="page-home">
      <Navbar />

      <div className="event-banner">
        <div className="event-title"><a href="/event">🐾 第三屆為野生動物而走遊行</a></div>
        <div className="event-meta"><span>2026 / 09 / 19（六）11:00 – 17:30</span>・<span>台北市立法院群賢樓旁</span></div>
        <div className="event-actions">
          <a className="event-cta" href="/event">活動流程與短講講者 →</a>{' '}
          <a className="event-cta" href="/event#stalls">攤位介紹</a>{' '}
          <a className="event-cta" href="/event#signs">⬇ 手拿標語下載</a>
        </div>
      </div>

      <div className="banner">
        <img src="/banner.jpg" alt="2024 Taiwan Wildlife Parade - 為野生動物而走" />
      </div>

      <div className="container">
        <div className="about-content">
          <p>一群關注野生動物保育與伴侶動物福祉的青年，期待能為無法言語野生動物與遊蕩犬貓發聲、讓更多人看見他們的困境。</p>
          <p className="animal-icons">🦋🐸🐍🦉🦌🐈🐕</p>
          <div className="contact-info">
            <p>如有合作邀約請洽：</p>
            <a href="mailto:taiwanwalkforwildlife@gmail.com">taiwanwalkforwildlife@gmail.com</a>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
