import type { WorkDetailData } from "@/app/(ja)/works/detail";
import { amishirube, siteConfig } from "@/config/site";

const url = new URL(amishirube.href, siteConfig.baseUrl).href;

export const workData = {
  index: "05",
  name: amishirube.name,
  lead: amishirube.tagline + amishirube.description,
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: amishirube.name,
    description: amishirube.description,
    url,
    image: new URL("/brand/amishirube/icon.webp", siteConfig.baseUrl).href,
    operatingSystem: "iOS 17.0+",
    inLanguage: ["ja", "en", "zh-Hant"],
    applicationCategory: "LifestyleApplication",
    publisher: { "@type": "Organization", name: siteConfig.brandName, url: siteConfig.baseUrl },
  },
  meta: [
    ["Category", "アプリ"],
    ["Platform", "iPhone・iPad（iOS／iPadOS 17以降）"],
    ["Status", amishirube.appStoreUrl ? "公開中" : "公開準備中"],
  ],
  overviewTitle: "編みかけの続きから",
  overview: [
    "音声は日本語・英語・台湾華語に対応。端末内認識が使える場合、日本語なら「3つ進めて」で3目、「次の段」で1段進めます。タップだけでも操作できます。",
    "作品アルバムに途中経過や完成写真を記録できます。1作品目は利用期限なしで無料。2作品目以降の追加は買い切りのアプリ内購入です。",
  ],
  links: [
    { label: "サポート", description: "使い方とお問い合わせ", href: url + "support/", external: false },
    { label: "プライバシーポリシー", description: "アプリでの情報の取り扱い", href: url + "privacy/", external: false },
    { label: "利用規約", description: "利用条件とアプリ内購入", href: url + "terms/", external: false },
  ],
} as const satisfies WorkDetailData;
