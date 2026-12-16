// Only Amishirube has a Traditional Chinese edition of the product and help pages.
export const appLocales = ["ja", "en", "zh-Hant"] as const;
export type AppLocale = (typeof appLocales)[number];
export const appSections = ["", "support/", "privacy/", "terms/"] as const;
export type AppSection = (typeof appSections)[number];

const roots = {
  ja: "/works/amishirube/",
  en: "/en/works/amishirube/",
  "zh-Hant": "/zh-hant/works/amishirube/",
};

export const appPath = (locale: AppLocale, section: AppSection = "") => roots[locale] + section;

export function appSection(pathname: string, locale: AppLocale) {
  const path = pathname.endsWith("/") ? pathname : pathname + "/";
  return appSections.find(section => path === appPath(locale, section));
}

export function appAlternates(section: AppSection) {
  return {
    ja: appPath("ja", section),
    en: appPath("en", section),
    "zh-Hant": appPath("zh-Hant", section),
    "x-default": appPath("ja", section),
  };
}
