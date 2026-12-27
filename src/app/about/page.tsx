import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { pageMetadata } from '@/lib/site';
import styles from './page.module.css';

export const metadata = pageMetadata({
  title: '組織章程',
  description: '為野生動物而走行動聯盟組織章程全文，涵蓋本會宗旨、任務、會員制度與組織運作規範。',
  keywords: '為野生動物而走行動聯盟,組織章程,社會團體,野生動物保育,生物多樣性',
  path: '/about/',
});

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <Navbar current="about" />

      <div className={styles.container}>
        <h1>為野生動物而走行動聯盟章程</h1>

        <h2>第一章 總則</h2>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第一條</p>
          <p className={styles.articleContent}>本會名稱為為野生動物而走行動聯盟（以下簡稱本會）。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第二條</p>
          <p className={styles.articleContent}>本會為依法設立、非以營利為目的之公益性社會團體，以宣揚生物多樣性與凝聚生態及野生動物保育的各界力量，籌辦議題推廣與倡議運動，並以生態及野生動物保育與環境永續為依歸，提升人民的生態及野生動物保育意識並採取行動，推動生物多樣性主流化為宗旨。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第三條</p>
          <p className={styles.articleContent}>本會之任務如下，並依相關法令規定推動及執行：</p>
          <p className={styles.listItem}>一、建立一個由專業與業餘者所構成，且充滿活力的生態及野生動物保育倡議社群。</p>
          <p className={styles.listItem}>二、定期籌辦生態及野生動物保育議題推廣與倡議運動。</p>
          <p className={styles.listItem}>三、推動生物多樣性主流化相關立法與修法。</p>
          <p className={styles.listItem}>四、對社會大眾傳播生態及野生動物保育相關的知識與議題。</p>
          <p className={styles.listItem}>五、其他與本會宗旨相關事項。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第四條</p>
          <p className={styles.articleContent}>本會之主管機關為內政部，本會之目的事業應受各該事業主管機關之指導、監督。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第五條</p>
          <p className={styles.articleContent}>本會以全國行政區域為組織區域。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第六條</p>
          <p className={styles.articleContent}>本會會址設於主管機關所轄地區，並得報經主管機關核准設分支機構。前項分支機構組織簡則經會員（會員代表）大會通過，報請主管機關核准後行之。會址及分支機構之地址於設置及變更時，應函報主管機關核備。</p>
        </div>

        <h2>第二章 會員、理事及監事</h2>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第七條</p>
          <p className={styles.articleContent}>本會會員及會費分類如下：</p>
          <p className={styles.listItem}>一、個人會員：凡贊同本會宗旨、具有行為能力資格者（或投入熱忱者），填具入會申請書，經理事會審查通過，並繳納會費後，為個人會員；入會費新臺幣貳佰元，於會員入會時繳納；常年會費壹仟元。</p>
          <p className={styles.listItem}>二、團體會員：凡贊同本會宗旨之機構或團體，填具入會申請書，經理事會審查通過，並繳納會費後，為團體會員，團體會員推派代表一人，以行使會員權利；入會費新臺幣參仟元，於會員入會時繳納；常年會費壹萬元。</p>
          <p className={styles.listItem}>三、贊助會員：凡贊同本會宗旨且贊助本會經費、資源之個人或團體，填具入會申請書，經理事會審查通過後，為贊助會員。</p>
          <p className={styles.listItem}>四、學生會員：凡贊同本會宗旨具全職學生身份者，填具入會申請書，經理事會審查通過，並繳納會費後，為學生會員；入會費新臺幣壹佰元，於會員入會時繳納；常年會費貳佰元。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第八條</p>
          <p className={styles.articleContent}>會員（會員代表）有表決權、選舉權、被選舉權與罷免權。每一會員（會員代表）為一權。贊助會員、榮譽會員、學生會員，無前項權利。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第九條</p>
          <p className={styles.articleContent}>本會理事及監事，任期三年。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第十條</p>
          <p className={styles.articleContent}>本會置理事9人（含常務理事3人，其中1人為理事長）、候補理事3人。常務理事，由全體理事互選之。理事長，由全體理事就常務理事中選舉之。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第十一條</p>
          <p className={styles.articleContent}>本會置監事3人（其中1人為常務監事）、候補監事1人。監事會置常務監事，由監事互選之，監察日常會務，並擔任監事會主席。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第十二條</p>
          <p className={styles.articleContent}>會員有遵守本會章程、決議及繳納會費之義務。會員未繳納會費者，不得享有會員權利，連續2年未繳納會費者，視為自動退會。會員經出會、退會或停權處分，如欲申請復會或復權時，除有正當理由經理事會審核通過者外，應繳清前所積欠之會費。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第十三條</p>
          <p className={styles.articleContent}>會員（會員代表）有違反法令、章程或不遵守會員大會決議時，得經理事會決議，予以警告或停權處分，其危害團體情節重大者，得經會員大會決議予以除名。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第十四條</p>
          <p className={styles.articleContent}>會員有下列情事之一者，為出會：</p>
          <p className={styles.listItem}>一、死亡。</p>
          <p className={styles.listItem}>二、喪失會員資格者。</p>
          <p className={styles.listItem}>三、經會員（會員代表）大會決議除名者。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第十五條</p>
          <p className={styles.articleContent}>會員得以書面敘明理由向本會聲明退會。</p>
        </div>

        <h2>第三章 組織及職權</h2>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第十六條</p>
          <p className={styles.articleContent}>本會以會員大會為最高權力機構。會員（會員代表）人數超過300人以上者，得分區比例選出會員代表，再合開會員代表大會，行使會員大會職權。會員代表任期與理事、監事相同，其名額及選舉辦法由理事會通過後實施，並報主管機關備查。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第十七條</p>
          <p className={styles.articleContent}>會員（會員代表）大會之職權如下：</p>
          <p className={styles.listItem}>一、訂定與變更章程。</p>
          <p className={styles.listItem}>二、選舉及罷免理事、監事。</p>
          <p className={styles.listItem}>三、議決入會費、常年會費、事業費及會員捐款之數額及方式。</p>
          <p className={styles.listItem}>四、議決年度工作計畫、報告及預算、決算。</p>
          <p className={styles.listItem}>五、議決會員（會員代表）之除名處分。</p>
          <p className={styles.listItem}>六、議決財產之買賣、轉讓或他項權利設定等處分。</p>
          <p className={styles.listItem}>七、議決本會之解散。</p>
          <p className={styles.listItem}>八、議決與會員權利義務有關之其他重大事項。</p>
          <p className={styles.articleContent}>前項第八款重大事項之範圍由理事會定之。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第十八條</p>
          <p className={styles.articleContent}>本會理事、監事，由會員（會員代表）選舉之，分別成立理事會、監事會。選舉前項理事、監事時，依計票情形得同時選出候補理事，候補監事，遇理事、監事出缺時，分別依序遞補之。理事會得提出下屆理事、監事候選人參考名單。理事、監事得採用通訊選舉。通訊選舉辦法由理事會通過後實施，並報主管機關備查。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第十九條</p>
          <p className={styles.articleContent}>理事長對內綜理督導會務，對外代表本會，並擔任會員大會、理事會主席。理事長因事不能執行職務時，應指定常務理事1人代理之，未指定或不能指定時，由常務理事互推1人代理之。理事長、常務理事出缺時，應於1個月內補選之。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第二十條</p>
          <p className={styles.articleContent}>理事會之職權如下：</p>
          <p className={styles.listItem}>一、審定會員（會員代表）之資格。</p>
          <p className={styles.listItem}>二、選舉及罷免常務理事、理事長。</p>
          <p className={styles.listItem}>三、議決理事、常務理事及理事長之辭職。</p>
          <p className={styles.listItem}>四、聘免工作人員。</p>
          <p className={styles.listItem}>五、擬訂年度工作計畫、報告及預算、決算。</p>
          <p className={styles.listItem}>六、得提出下屆理事、監事候選人參考名單。</p>
          <p className={styles.listItem}>七、其他應執行事項。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第二十一條</p>
          <p className={styles.articleContent}>常務監事因事不能執行職務時，應指定監事1人代理之，未指定或不能指定時，由監事互推1人代理之。監事會主席（常務監事）出缺時，應於1個月內補選之。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第二十二條</p>
          <p className={styles.articleContent}>監事會之職權如下：</p>
          <p className={styles.listItem}>一、監察理事會工作之執行。</p>
          <p className={styles.listItem}>二、審核年度決算。</p>
          <p className={styles.listItem}>三、選舉及罷免常務監事。</p>
          <p className={styles.listItem}>四、議決監事及常務監事之辭職。</p>
          <p className={styles.listItem}>五、其他應監察事項。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第二十三條</p>
          <p className={styles.articleContent}>理事、監事均為無給職，連選得連任。理事長之連任，以1次為限。理事、監事之任期自召開本屆第1次理事會之日起計算。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第二十四條</p>
          <p className={styles.articleContent}>理事、監事有下列情事之一者，應即解任：</p>
          <p className={styles.listItem}>一、喪失會員（會員代表）資格者。</p>
          <p className={styles.listItem}>二、因故辭職經理事會或監事會決議通過者。</p>
          <p className={styles.listItem}>三、被罷免或撤免者。</p>
          <p className={styles.listItem}>四、受停權處分期間逾任期二分之一者。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第二十五條</p>
          <p className={styles.articleContent}>本會置秘書長1人，承理事長之命處理本會事務，其他工作人員若干人，提經理事會通過後聘免之。前項工作人員不得由理事、監事擔任。工作人員權責及分層負責事項由理事會另定之。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第二十六條</p>
          <p className={styles.articleContent}>本會得設各種委員會、小組或其他內部作業組織，其組織簡則經理事會通過後施行，變更時亦同。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第二十七條</p>
          <p className={styles.articleContent}>本會得由理事會聘請名譽理事長1人，名譽理事、顧問若干人，其聘期與理事、監事之任期同。</p>
        </div>

        <h2>第四章 會議</h2>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第二十八條</p>
          <p className={styles.articleContent}>會員（會員代表）大會分定期會議與臨時會議2種，由理事長召集之，召集時除緊急事故之臨時會議外，應於15日前通知全體應出席人員。定期會議每年召開1次，臨時會議於理事會認為必要，或經會員（會員代表）五分之一以上之請求，或監事會函請召集時召開之。本會辦理法人登記後，臨時會議經會員（會員代表）十分之一以上之請求召開之。會員（會員代表）大會得以視訊會議或其他經中央主管機關公告之方式召集之，簽到及表決方式則配合電子化設備功能辦理。但涉及選舉、補選、罷免事項，應以實體集會方式辦理。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第二十九條</p>
          <p className={styles.articleContent}>會員（會員代表）不能親自出席會員大會時，得以書面委託其他會員（會員代表）代理，每1會員（會員代表）以代理1人為限。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第三十條</p>
          <p className={styles.articleContent}>會員（會員代表）大會之決議，以會員（會員代表）過半數之出席，出席人數過半數或較多數之同意行之。但下列事項之決議以出席人數三分之二以上同意行之：</p>
          <p className={styles.listItem}>一、章程之訂定與變更。</p>
          <p className={styles.listItem}>二、會員（會員代表）之除名。</p>
          <p className={styles.listItem}>三、理事、監事之罷免。</p>
          <p className={styles.listItem}>四、財產之處分。</p>
          <p className={styles.listItem}>五、本會之解散。</p>
          <p className={styles.listItem}>六、其他與會員權利義務有關之重大事項。</p>
          <p className={styles.articleContent}>本會辦理法人登記後，章程之變更以出席人數四分之三以上之同意或全體會員三分之二以上書面之同意行之；本會之解散，得隨時以全體會員三分之二以上之可決解散之。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第三十一條</p>
          <p className={styles.articleContent}>理事會每6個月至少舉行會議1次，監事會每6個月至少舉行會議1次，必要時得召開聯席會議或臨時會議。前項會議召集時除臨時會議外，應於7日前通知全體應出席人員，會議之決議，各以理事、監事過半數之出席，出席人數較多數之同意行之。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第三十二條</p>
          <p className={styles.articleContent}>理事應出席理事會議，監事應出席監事會議，理事會、監事會不得委託出席。理事會議、監事會議及理監事聯席會議得以視訊會議或其他經中央主管機關公告之方式召集之，簽到及表決方式則配合電子化設備功能辦理。但涉及選舉、補選、罷免事項，應以實體集會方式辦理。理事、監事連續2次無故缺席理事會、監事會者，視同辭職。</p>
        </div>

        <h2>第五章 經費及會計</h2>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第三十三條</p>
          <p className={styles.articleContent}>本會經費來源如下：</p>
          <p className={styles.listItem}>一、入會費。</p>
          <p className={styles.listItem}>二、常年會費。</p>
          <p className={styles.listItem}>三、事業費。</p>
          <p className={styles.listItem}>四、會員捐款。</p>
          <p className={styles.listItem}>五、委託收益。</p>
          <p className={styles.listItem}>六、基金及其孳息。</p>
          <p className={styles.listItem}>七、其他收入。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第三十四條</p>
          <p className={styles.articleContent}>本會會計年度以曆年為準，自每年1月1日起至12月31日止。本會於會計年度開始前由理事會編造年度工作計畫及收支預算表，並於年度終了後3個月內由理事會編造上年度工作報告及會計報告，送監事會審核後造具審核意見書送還理事會，連同當年度工作計畫及收支預算表，提經會員（會員代表）大會通過後報主管機關備查。會員（會員代表）大會因故未能如期召開，可先經本會理事會及監事會或理監事聯席會議通過，事後提報大會追認後，再報請主管機關備查。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第三十五條</p>
          <p className={styles.articleContent}>本會於解散後，剩餘財產歸屬所在地之地方自治團體或主管機關指定之機關團體所有。本會解散之清算人選任及財產清算程序，如本會經法人登記，除法律另有規定外，依民法之規定辦理；如本會未經法人登記，應依會員（會員代表）大會決議辦理，會員（會員代表）大會無法決議時，由理事長擔任清算人，並準用民法清算之規定。</p>
        </div>

        <h2>第六章 附則</h2>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第三十六條</p>
          <p className={styles.articleContent}>本章程未規定事項，悉依有關法令規定辦理。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第三十七條</p>
          <p className={styles.articleContent}>本章程經會員（會員代表）大會通過後施行，並報主管機關核備，變更時亦同。</p>
        </div>

        <div className={styles.article}>
          <p className={styles.articleTitle}>第三十八條</p>
          <p className={styles.articleContent}>本章程經本會113年8月20日第1屆第1次會員大會通過。</p>
        </div>

        <Footer />
      </div>
    </div>
  );
}
