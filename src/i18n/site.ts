export type Locale = "ja" | "en";

export const localeRoutes = {
  "/": "/en/",
  "/works/": "/en/works/",
  "/goods/": "/en/goods/",
  "/works/amishirube/": "/en/works/",
  "/works/amishirube/privacy/": "/en/works/",
  "/works/amishirube/terms/": "/en/works/",
  "/about/": "/en/about/",
  "/support/": "/en/support/",
  "/works/amishirube/support/": "/en/support/",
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
