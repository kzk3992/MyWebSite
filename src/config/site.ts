import { appPath } from "@/i18n/amishirube";

export type ProductCategory = "App" | "Game" | "Tool" | "Experiment";

export type Product = {
  slug: string;
  internal: boolean;
  name: string;
  category: ProductCategory;
  platform: string;
  tagline: string;
  description: string;
  href: string;
  appStoreUrl: string | null;
  screenshots: readonly string[];
};

export const siteConfig = {
  siteName: "Mika Spark Studio | Independent Apps & Games",
  brandName: "Mika Spark Studio",
  tagline: "Independent apps & games.",
  description:
    "Mika Spark Studioは、個人でアプリやゲームを企画・開発・公開するインディーデベロップメントスタジオです。",
  baseUrl: "https://mikaspark.com",
  // JSON-LD の sameAs と一致させる（AI引用対策・表記統一、2026-11-25）。
  socials: [
    {
      label: "Instagram",
      handle: "@mika_spark_studio",
      href: "https://www.instagram.com/mika_spark_studio",
    },
    {
      label: "Threads",
      handle: "@mika_spark_studio",
      href: "https://www.threads.com/@mika_spark_studio",
    },
    {
      label: "YouTube",
      handle: "@FluteAndCo",
      href: "https://www.youtube.com/@FluteAndCo",
    },
    {
      label: "Zenn",
      handle: "@mikartmis",
      href: "https://zenn.dev/mikartmis",
    },
    {
      label: "GitHub",
      handle: "@kzk3992",
      href: "https://github.com/kzk3992",
    },
  ],
  supportEmail: "support@mikaspark.com",
  copyrightYear: 2026,
  products: [
    {
      slug: "hirame",
      // 2026-11: Hirame のページは hirame.mikaspark.com（リポジトリ kzk3992/Hirame-site）へ独立
      internal: false,
      name: "Hirame",
      category: "App",
      platform: "iPhone / iPad",
      tagline: "制約が、ひらめきを生む。",
      description:
        "言葉の組み合わせや連想などの制約から、発想する力を日常的に鍛えるアイデアトレーニングアプリ。",
      href: "https://hirame.mikaspark.com/",
      appStoreUrl: "https://apps.apple.com/jp/app/hirame/id6808982302",
      screenshots: [
        "/brand/hirame/screens/01-concept.png",
        "/brand/hirame/screens/02-note.png",
        "/brand/hirame/screens/03-with-ai.png",
        "/brand/hirame/screens/04-random-fusion.png",
        "/brand/hirame/screens/05-library.png",
        "/brand/hirame/screens/06-association.png",
      ],
    },
    {
      slug: "uzmera",
      internal: false,
      name: "Uzmera",
      category: "App",
      platform: "iPhone / iPad",
      tagline: "音と動きで、練習を楽しく。",
      description:
        "録音、メトロノーム、チューナー、楽譜の読み取りをひとつに。毎日の音楽練習を支えるアプリ。",
      href: "https://uzmera.mikaspark.com/",
      appStoreUrl: "https://apps.apple.com/jp/app/uzmera/id6816172496",
      screenshots: [],
    },
    {
      slug: "mahou",
      internal: false,
      name: "まほうのある暮らし",
      category: "Game",
      platform: "Webブラウザ",
      tagline: "魔法使いの一生を、静かに生きる。",
      description:
        "魔法のある世界に生まれ、学び、働き、老いていく。選択の積み重ねで紡ぐ人生シミュレーションゲーム。ブラウザですぐに遊べます。",
      href: "https://mahou.mikaspark.com/",
      appStoreUrl: null,
      screenshots: [],
    },
    {
      slug: "amishirube",
      internal: true,
      name: "あみしるべ",
      category: "App",
      platform: "iPhone / iPad",
      tagline: "編みかけに、しおりを。",
      description: "目数と段数を声で数えて、途中の一枚も編み上がりも残せる編み物カウンター。",
      href: appPath("ja"),
      appStoreUrl: "https://apps.apple.com/app/id6847676490",
      screenshots: ["/brand/amishirube/counter.webp", "/brand/amishirube/photo.webp"],
    },
  ] satisfies readonly Product[],
} as const;

export const hirame = siteConfig.products[0];

export const hirameEnglish: Product = {
  ...hirame,
  internal: false,
  name: "Hirame: Idea Trainer",
  href: "https://hirame.mikaspark.com/en/",
  tagline: "Turn constraints into ideas.",
  description:
    "An idea-training app that uses word combinations, associations, and other constraints to help you practice creative thinking.",
  screenshots: [
    "/brand/hirame/screens/en/01-concept.png",
    "/brand/hirame/screens/en/02-note.png",
    "/brand/hirame/screens/en/03-with-ai.png",
    "/brand/hirame/screens/en/04-random-fusion.png",
    "/brand/hirame/screens/en/05-library.png",
    "/brand/hirame/screens/en/06-bridge.png",
  ],
};

export const uzmeraEnglish: Product = {
  ...siteConfig.products[1],
  tagline: "Make practice move with music.",
  description:
    "Recording, metronome, tuner, and score reading in one place—tools to support your everyday music practice.",
};

export const mahouEnglish: Product = {
  ...siteConfig.products[2],
  name: "Mahou no Aru Kurashi",
  platform: "Web browser",
  tagline: "Live a quiet life, as a wizard.",
  description:
    "A life-simulation game set in a world of magic: be born, learn, work, and grow old, one choice at a time. Play instantly in your browser.",
};

export const amishirube: Product = siteConfig.products[3];

export const amishirubeEnglish: Product = {
  ...amishirube,
  href: appPath("en"),
  name: "Amishirube",
  tagline: "A bookmark for your knitting.",
  description: "Count stitches and rows by voice. Save photos as you knit.",
};

// LINEスタンプショップのURL（2026-11-13 販売開始）。
export const lineStickersStoreUrl = "https://line.me/S/sticker/37956024";

export type GoodsItem = {
  id: string;
  image: string;
  ja: string;
  en: string;
  href: string;
};

// グッズは「画像1枚＋テキスト1行」の共通形式。新しいグッズはここに1件足すだけで棚に追加される。
export const goodsItems: readonly GoodsItem[] = [
  {
    id: "uzume-line-stickers",
    image: "/brand/line-stickers/14_renshuushinasai.svg",
    ja: "ウズメちゃん LINEスタンプ（全16種）¥120",
    en: "Uzume-chan LINE Stickers (16) — ¥120",
    href: lineStickersStoreUrl,
  },
];

export const legalOperator = {
  name: siteConfig.brandName,
  responsiblePerson: "Miyashita Kazuki",
  email: siteConfig.supportEmail,
} as const;

export const legalDates = {
  established: "2026年9月1日",
  updated: "2026年9月10日",
  establishedEnglish: "September 1, 2026",
  updatedEnglish: "September 10, 2026",
} as const;
