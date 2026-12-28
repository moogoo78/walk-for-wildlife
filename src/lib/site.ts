import type { Metadata } from 'next';

export const SITE_URL = 'https://walkforwildlife.org.tw';
export const SITE_NAME = '為野生動物而走行動聯盟';
const DEFAULT_IMAGE = '/banner.jpg';

type PageMeta = {
  /** 頁面標題（不含站名）；首頁不填 */
  title?: string;
  /** og／twitter 標題，預設同 <title> */
  socialTitle?: string;
  description: string;
  /** og／twitter 描述，預設同 description */
  socialDescription?: string;
  keywords?: string;
  /** 正式網址的路徑（例如 /about/），首頁為 / */
  path: string;
  image?: string;
};

/** 產生與舊站相同的 meta：canonical、og、twitter */
export function pageMetadata({ title, socialTitle, description, socialDescription, keywords, path, image = DEFAULT_IMAGE }: PageMeta): Metadata {
  const fullTitle = title ? `${title} - ${SITE_NAME}` : undefined;
  const social = socialTitle ?? fullTitle ?? SITE_NAME;
  const socialDesc = socialDescription ?? description;
  return {
    ...(fullTitle && { title: { absolute: fullTitle } }),
    description,
    keywords,
    // 測試站建置時設定 NOINDEX，避免被搜尋引擎收錄（見 .github/workflows/deploy.yml）
    robots: process.env.NOINDEX ? { index: false } : { index: true, follow: true },
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title: social,
      description: socialDesc,
      url: path,
      images: [image],
      locale: 'zh_TW',
    },
    twitter: { card: 'summary_large_image', title: social, description: socialDesc, images: [image] },
  };
}
