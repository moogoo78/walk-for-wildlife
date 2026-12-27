import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { pageMetadata } from '@/lib/site';
import AmountGrid from './AmountGrid';
import DisclosureCard from './DisclosureCard';
import styles from './page.module.css';

export const metadata = pageMetadata({
  title: '捐款支持',
  description: '支持為野生動物而走行動聯盟的勸募計畫，透過捐款協助推動野生動物保育教育與倡議行動。',
  keywords: '為野生動物而走行動聯盟,捐款支持,勸募計畫,野生動物保育,生物多樣性,公益捐款',
  path: '/donate/',
});

export default function DonatePage() {
  return (
    <div className={styles.page}>
      <Navbar current="donate" />

      {/* HERO */}
      <section className={styles.hero}>
        <p className={styles.heroEyebrow}>為野生動物而走行動聯盟 &nbsp;·&nbsp; 2026 公益勸募</p>
        <h1>每一步，都是<em>野生動物</em><br />的一次機會</h1>
        <p className={styles.heroSub}>台灣的野生動物正因人為干擾而陷入困境。您的捐款將支持倡議遊行、校園教育、與政策推動——讓牠們的聲音被聽見。</p>
        <a href="https://walkforwildlife.neticrm.tw/civicrm/contribute/transact?reset=1&id=2" target="_blank" className={styles.heroBtn}>立即捐款支持</a>
        <div className={styles.heroScroll}>繼續閱讀了解更多<span>↓</span></div>
      </section>

      {/* IMPACT STATS */}
      <section className={styles.impact}>
        <div className={styles.impactInner}>
          <h2>我們的行動足跡</h2>
          <div className={styles.impactGrid}>
            <div className={styles.impactItem}>
              <div className={styles.number}>2</div>
              <div className={styles.unit}>屆</div>
              <div className={styles.label}>倡議遊行<br />成功舉辦</div>
            </div>
            <div className={styles.impactItem}>
              <div className={styles.number}>30+</div>
              <div className={styles.unit}>所</div>
              <div className={styles.label}>學校巡迴<br />教育課程</div>
            </div>
            <div className={styles.impactItem}>
              <div className={styles.number}>3</div>
              <div className={styles.unit}>大訴求</div>
              <div className={styles.label}>不餵食・不棄養<br />TNSA 取代 TNR</div>
            </div>
            <div className={styles.impactItem}>
              <div className={styles.number}>250</div>
              <div className={styles.unit}>萬</div>
              <div className={styles.label}>本次勸募目標<br />（新台幣）</div>
            </div>
          </div>
        </div>
      </section>

      {/* CAUSE */}
      <section className={styles.cause}>
        <span className={styles.causeTag}>為什麼需要你</span>
        <h2>野生動物與我們共享同一片土地，<br />卻無法為自己發聲</h2>
        <p>台灣都市化快速擴張，野生動物的棲息空間日益壓縮。流浪動物問題、不當餵食行為、寵物棄養放養——這些人類的「善意」，正在無聲地破壞生態平衡。</p>
        <p>「為野生動物而走行動聯盟」由學生、公民團體與保育專家共同組成，透過教育與倡議，讓社會看見野生動物的困境，推動真正有效的政策改革。</p>

        <div className={styles.causePoints}>
          <div className={styles.causePoint}>
            <div className={styles.icon}>🚫</div>
            <div>
              <strong>不餵食</strong>{' '}
              <span>倡議政府與民眾共同落實禁止不當餵食，避免善意成為破壞生態的行為。</span>
            </div>
          </div>
          <div className={styles.causePoint}>
            <div className={styles.icon}>🐾</div>
            <div>
              <strong>不棄養不放養</strong>{' '}
              <span>強化飼主責任教育與寵物管理制度，防止動物流浪化，保護本土野生動物。</span>
            </div>
          </div>
          <div className={styles.causePoint}>
            <div className={styles.icon}>🔄</div>
            <div>
              <strong>TNSA 取代 TNR</strong>{' '}
              <span>推動更有效的管理策略，讓犬貓回歸人類照護系統，真正保護野生動物。</span>
            </div>
          </div>
        </div>
      </section>

      {/* DONATE CARD */}
      <div className={styles.donateCardWrap}>
        <div className={styles.donateCard}>
          <h2>選擇您的支持力度</h2>
          <p className={styles.subtitle}>每一筆捐款都將直接用於倡議活動與全台教育推廣</p>

          <AmountGrid />

          <a href="https://walkforwildlife.neticrm.tw/civicrm/contribute/transact?reset=1&id=2" target="_blank" className={styles.donateMainBtn}>
            前往線上捐款 →
          </a>

          <div className={styles.trustBadges}>
            <span className={styles.trustBadge}><span className={styles.dot}></span>衛福部許可勸募</span>{' '}
            <span className={styles.trustBadge}><span className={styles.dot}></span>捐款可開立收據</span>{' '}
            <a className={styles.trustBadge} href="#disclosure" style={{ textDecoration: 'none' }}><span className={styles.dot}></span>資訊公開透明</a>
          </div>
        </div>
      </div>

      {/* PERMIT INFO */}
      <section className={styles.permitSection}>
        <div className={styles.permitInner}>
          <h2>勸募計畫資訊</h2>
          <div className={styles.permitGrid}>
            <div className={styles.permitItem}>
              <div className={styles.label}>活動名稱</div>
              <div className={styles.value}>「第三屆為野生動物而走」倡議遊行與全台巡迴教育課程計畫</div>
            </div>
            <div className={styles.permitItem}>
              <div className={styles.label}>勸募活動期間</div>
              <div className={styles.value}>2026/01/08 – 2026/12/31</div>
            </div>
            <div className={styles.permitItem}>
              <div className={styles.label}>預募金額</div>
              <div className={styles.value}>新台幣 2,500,000 元整</div>
            </div>
            <div className={styles.permitItem}>
              <div className={styles.label}>活動許可文號</div>
              <div className={styles.value}>衛部救字第1151360036號</div>
            </div>
          </div>
          <div className={styles.permitLink}>
            <a href="https://sasw.mohw.gov.tw/app39/fundactivity/fundactivityDetails/18798606" target="_blank">🔗 查看公益勸募管理系統登載資訊</a>
          </div>
        </div>
      </section>

      {/* DONATION DISCLOSURE (捐款徵信) */}
      <section className={styles.disclosureSection} id="disclosure">
        <div className={styles.disclosureInner}>
          <h2>捐款徵信</h2>
          <p className={styles.disclosureNote}>
            感謝每一位支持野生動物的您。以下依徵信期間列示本會捐款明細（衛部救字第1151360036號）。
            為尊重捐款人意願並保護個人資料，部分姓名以善心人士或去識別化方式呈現。
          </p>

          <div className={styles.disclosureArchive}>
            <DisclosureCard period="2026 年 1–6 月" count="58 筆・NT$ 73,409">

          <div className={styles.disclosureSummary}>
            <div className={styles.stat}>
              <div className={styles.num}>NT$ 73,409</div>
              <div className={styles.cap}>上半年捐款總額</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.num}>58</div>
              <div className={styles.cap}>捐款筆數</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.num}>2026 / 1–6</div>
              <div className={styles.cap}>徵信期間</div>
            </div>
          </div>

          <div className={styles.donorList}>
            <div className={styles.donorRow}><span className={styles.name}>崔*奕</span><span className={styles.amt}>$2,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>游*儒</span><span className={styles.amt}>$300</span></div>
            <div className={styles.donorRow}><span className={styles.name}>秀田灶豐小吃</span><span className={styles.amt}>$3,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>陳*丞</span><span className={styles.amt}>$200</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士</span><span className={styles.amt}>$1,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士</span><span className={styles.amt}>$200</span></div>
            <div className={styles.donorRow}><span className={styles.name}>木曜日製物所</span><span className={styles.amt}>$300</span></div>
            <div className={styles.donorRow}><span className={styles.name}>張*承</span><span className={styles.amt}>$600</span></div>
            <div className={styles.donorRow}><span className={styles.name}>洪卉稘</span><span className={styles.amt}>$2,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>蔡*伃</span><span className={styles.amt}>$1,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>GJ</span><span className={styles.amt}>$300</span></div>
            <div className={styles.donorRow}><span className={styles.name}>HsuYu</span><span className={styles.amt}>$550</span></div>
            <div className={styles.donorRow}><span className={styles.name}>王O瑄</span><span className={styles.amt}>$2,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>俞O倫</span><span className={styles.amt}>$200</span></div>
            <div className={styles.donorRow}><span className={styles.name}>廖朝盛</span><span className={styles.amt}>$1,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>蔡思怡</span><span className={styles.amt}>$100</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士—動行捐款箱</span><span className={styles.amt}>$27,073</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士—水手兩棲爬蟲：台中南屯店</span><span className={styles.amt}>$800</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士—金車礁溪蘭花園附設動植物生態館</span><span className={styles.amt}>$386</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士—生科展捐款箱</span><span className={styles.amt}>$1,700</span></div>
            <div className={styles.donorRow}><span className={styles.name}>游*儒</span><span className={styles.amt}>$300</span></div>
            <div className={styles.donorRow}><span className={styles.name}>楊宗翰</span><span className={styles.amt}>$100</span></div>
            <div className={styles.donorRow}><span className={styles.name}>陳*丞</span><span className={styles.amt}>$200</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士</span><span className={styles.amt}>$1,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士</span><span className={styles.amt}>$200</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士</span><span className={styles.amt}>$300</span></div>
            <div className={styles.donorRow}><span className={styles.name}>張*承</span><span className={styles.amt}>$600</span></div>
            <div className={styles.donorRow}><span className={styles.name}>潘*辰</span><span className={styles.amt}>$3,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>GJ</span><span className={styles.amt}>$300</span></div>
            <div className={styles.donorRow}><span className={styles.name}>余*瑄</span><span className={styles.amt}>$500</span></div>
            <div className={styles.donorRow}><span className={styles.name}>瑋瑋老師的撒野記事錄</span><span className={styles.amt}>$2,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>洪*晴</span><span className={styles.amt}>$300</span></div>
            <div className={styles.donorRow}><span className={styles.name}>Philia Cheng</span><span className={styles.amt}>$300</span></div>
            <div className={styles.donorRow}><span className={styles.name}>游*儒</span><span className={styles.amt}>$300</span></div>
            <div className={styles.donorRow}><span className={styles.name}>阿白</span><span className={styles.amt}>$500</span></div>
            <div className={styles.donorRow}><span className={styles.name}>黃崇鑫</span><span className={styles.amt}>$2,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士—半畝屋</span><span className={styles.amt}>$500</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士—unpackaged. U 商店</span><span className={styles.amt}>$88</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士—半畝屋</span><span className={styles.amt}>$760</span></div>
            <div className={styles.donorRow}><span className={styles.name}>許*</span><span className={styles.amt}>$300</span></div>
            <div className={styles.donorRow}><span className={styles.name}>蔡文元</span><span className={styles.amt}>$2,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>林子揚</span><span className={styles.amt}>$2,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>張家蓁</span><span className={styles.amt}>$300</span></div>
            <div className={styles.donorRow}><span className={styles.name}>陳*丞</span><span className={styles.amt}>$200</span></div>
            <div className={styles.donorRow}><span className={styles.name}>孫允毅</span><span className={styles.amt}>$300</span></div>
            <div className={styles.donorRow}><span className={styles.name}>蔡*慧</span><span className={styles.amt}>$1,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>吳宜叡</span><span className={styles.amt}>$1,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士</span><span className={styles.amt}>$200</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士</span><span className={styles.amt}>$2,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士</span><span className={styles.amt}>$1,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士</span><span className={styles.amt}>$300</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士</span><span className={styles.amt}>$1,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>詹*凡</span><span className={styles.amt}>$2,000</span></div>
            <div className={styles.donorRow}><span className={styles.name}>游*儒</span><span className={styles.amt}>$300</span></div>
            <div className={styles.donorRow}><span className={styles.name}>陳*妤</span><span className={styles.amt}>$500</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士—金車礁溪蘭花園附設動植物生態館</span><span className={styles.amt}>$15</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士—琉籤Freediving</span><span className={styles.amt}>$842</span></div>
            <div className={styles.donorRow}><span className={styles.name}>善心人士—琉籤Freediving</span><span className={styles.amt}>$195</span></div>
          </div>

          <div className={styles.disclosureFoot}>
            ※ 本徵信明細依《公益勸募條例》辦理，僅列示 2026 年 1 月至 6 月之捐款紀錄。<br />
            {' '}※ 如捐款資料有誤或欲更正徵信方式，歡迎來信{' '}
            <a href="mailto:taiwanwalkforwildlife@gmail.com" style={{ color: 'var(--green)', textDecoration: 'none' }}>taiwanwalkforwildlife@gmail.com</a> 與我們聯繫。
          </div>

            </DisclosureCard>
          </div>
        </div>
      </section>

      {/* BANK TRANSFER */}
      <section className={styles.bankSection} id="bank-transfer" style={{ display: 'none' }}>
        <h2>匯款轉帳</h2>
        <p className={styles.bankNote}>匯款完成後，請填寫捐款表單以利開立收據。</p>
        <div className={styles.bankBox}>
          <div className={styles.bankField}>
            <div className={styles.label}>郵局名稱</div>
            <div className={styles.value}>文山萬盛郵局（局號 000197-2）</div>
          </div>
          <div className={styles.bankField}>
            <div className={styles.label}>戶名</div>
            <div className={styles.value}>社團法人為野生動物而走行動聯盟</div>
          </div>
          <div className={styles.bankField}>
            <div className={styles.label}>帳號</div>
            <div className={styles.value}>00019720115168</div>
          </div>
        </div>
        <a href="https://forms.gle/H6Tm3rekSu7Np3i3A" target="_blank" className={styles.bankFormLink}>
          ✏️ 填寫捐款表單
        </a>
      </section>

      <Footer />
    </div>
  );
}
