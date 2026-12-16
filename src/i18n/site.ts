export type Locale = "ja" | "en";

export const localeRoutes = {
  "/": "/en/",
  "/works/": "/en/works/",
  "/goods/": "/en/goods/",
  "/works/amishirube/": "/en/works/amishirube/",
  "/works/amishirube/privacy/": "/en/works/amishirube/privacy/",
  "/works/amishirube/terms/": "/en/works/amishirube/terms/",
  "/about/": "/en/about/",
  "/support/": "/en/support/",
  "/works/amishirube/support/": "/en/works/amishirube/support/",
  // 一覧ページ（日本語のみ）の英語版はないので、英語トップへ
  "/privacy/": "/en/",
  "/terms/": "/en/",
} as const;

const englishToJapanese = Object.entries(localeRoutes).reduce<Record<string, string>>(
  (paths, [japanese, english]) => {
    paths[english] ??= japanese;
    return paths;
  },
  {},
);

function withTrailingSlash(pathname: string) {
  if (pathname === "/") return pathname;
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function languageSwitchPath(pathname: string, locale: Locale) {
  const normalized = withTrailingSlash(pathname);
  if (locale === "ja") {
    return localeRoutes[normalized as keyof typeof localeRoutes] ?? "/en/";
  }
  return englishToJapanese[normalized] ?? "/";
}

export function localizedAlternates(japanese: string, english: string) {
  return {
    canonical: japanese,
    languages: { ja: japanese, en: english, "x-default": japanese },
  };
}

export function englishAlternates(japanese: string, english: string) {
  return {
    canonical: english,
    languages: { ja: japanese, en: english, "x-default": japanese },
  };
}

export const navigation = {
  "zh-Hant": [
    { label: "作品集（英文）", href: "/en/works/" },
    { label: "關於工作室（英文）", href: "/en/about/" },
    { label: "使用支援", href: "/zh-hant/works/amishirube/support/" },
  ],
  ja: [
    { label: "Works", href: "/works/" },
    { label: "Notes", href: "/notes/" },
    { label: "About", href: "/about/" },
    { label: "Goods", href: "/goods/" },
    { label: "Support", href: "/support/" },
  ],
  en: [
    { label: "Works", href: "/en/works/" },
    { label: "About", href: "/en/about/" },
    { label: "Goods", href: "/en/goods/" },
    { label: "Support", href: "/en/support/" },
  ],
} as const;

export const footerLinks = {
  ja: [
    { label: "Privacy", href: "/privacy/" },
    { label: "Terms", href: "/terms/" },
    { label: "Support", href: "/support/" },
    { label: "About", href: "/about/" },
  ],
  en: [
    { label: "Privacy", href: "https://hirame.mikaspark.com/en/privacy/" },
    { label: "Terms", href: "https://hirame.mikaspark.com/en/terms/" },
    { label: "Support", href: "/en/support/" },
    { label: "About", href: "/en/about/" },
  ],
} as const;

export const shellText = {
  "zh-Hant": {
    brandHome: "Mika Spark Studio 首頁（英文）",
    mainNavigation: "主要導覽",
    mobileNavigation: "行動版導覽",
    openMenu: "開啟選單",
    switchLanguage: "切換語言",
    footerNavigation: "頁尾導覽",
    backToTop: "回到頁首",
    skipToContent: "跳至主要內容",
  },
  ja: {
    brandHome: "Mika Spark Studio ホーム",
    mainNavigation: "メインナビゲーション",
    mobileNavigation: "モバイルナビゲーション",
    openMenu: "メニューを開く",
    switchLanguage: "英語に切り替える",
    footerNavigation: "フッターナビゲーション",
    backToTop: "ページ上部へ戻る",
    skipToContent: "本文へ移動",
  },
  en: {
    brandHome: "Mika Spark Studio home",
    mainNavigation: "Main navigation",
    mobileNavigation: "Mobile navigation",
    openMenu: "Open menu",
    switchLanguage: "Switch to Japanese",
    footerNavigation: "Footer navigation",
    backToTop: "Back to top",
    skipToContent: "Skip to content",
  },
} as const;
