import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { appAlternates, appPath, appSections, type AppLocale, type AppSection } from "@/i18n/amishirube";
import styles from "./amishirube.module.css";

const labels = {
  ja: {
    name: "あみしるべ", subtitle: "iPhone・iPadの編み物カウンター", title: "あみしるべ｜声で目数と段数を数える編み物カウンター",
    sections: { "": "アプリ紹介", "support/": "サポート", "privacy/": "プライバシーポリシー", "terms/": "利用規約" },
    locale: "ja_JP", alt: "薄紫とピンクの編み目", related: "あみしるべの関連ページ", works: "作品一覧へ", subject: "あみしるべについて",
  },
  en: {
    name: "Amishirube", subtitle: "Knitting counter for iPhone & iPad", title: "Amishirube: Knitting Row & Stitch Counter",
    sections: { "": "Overview", "support/": "Support", "privacy/": "Privacy Policy", "terms/": "Terms of Use" },
    locale: "en_US", alt: "Lavender and pink knit stitches", related: "Amishirube links", works: "All works", subject: "Amishirube support",
  },
  "zh-Hant": {
    name: "Amishirube", subtitle: "iPhone 和 iPad 編織計數器", title: "Amishirube 編織計數器｜用語音記錄針數與段數",
    sections: { "": "App 介紹", "support/": "使用支援", "privacy/": "隱私權政策", "terms/": "使用條款" },
    locale: "zh_TW", alt: "淡紫色和粉紅色的編織紋路", related: "Amishirube 相關頁面", works: "所有作品（英文）", subject: "Amishirube 使用問題",
  },
};

export function pageMetadata(path: AppSection, description: string, lang: AppLocale = "ja"): Metadata {
  const t = labels[lang];
  const title = path ? t.name + (lang === "ja" ? "の" : " | ") + t.sections[path] : t.title;
  const url = appPath(lang, path);
  const icon = "/brand/amishirube/icon.webp";
  return {
    title, description, alternates: { canonical: url, languages: appAlternates(path) },
    openGraph: {
      title, description, url, locale: t.locale, type: "website", siteName: siteConfig.brandName,
      images: [{ url: icon, width: 512, height: 512, alt: t.alt }],
    },
    twitter: { card: "summary", title, description, images: [icon] },
  };
}

export function AppTitle({ lang = "ja" }: { lang?: AppLocale }) {
  const t = labels[lang];
  return (
    <div className={styles.brand}>
      <Image src="/brand/amishirube/icon.webp" alt="" width={72} height={72} loading="eager" />
      <span>{t.name}<small>{t.subtitle}</small></span>
    </div>
  );
}

export function AppLinks({ current = "", lang = "ja" }: { current?: AppSection; lang?: AppLocale }) {
  const t = labels[lang];
  return (
    <nav className={styles.appLinks} aria-label={t.related}>
      {appSections.map(path =>
        current === path ? null : <a key={path} href={appPath(lang, path)}>{t.sections[path]}</a>
      )}
      <a href={lang === "ja" ? "/works/" : "/en/works/"}>{t.works}</a>
    </nav>
  );
}

export function Email({ lang = "ja" }: { lang?: AppLocale }) {
  return <a href={`mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(labels[lang].subject)}`}>{siteConfig.supportEmail}</a>;
}

export function GuidePage({ page, lang = "ja", children }: { page: Exclude<AppSection, "">; lang?: AppLocale; children: ReactNode }) {
  return (
    <article className={styles.book} lang={lang}>
      <header className={styles.guideHeader}>
        <a href={appPath(lang)}><AppTitle lang={lang} /></a>
        <h1>{labels[lang].sections[page]}</h1>
      </header>
      <div className={styles.prose}>{children}</div>
      <AppLinks current={page} lang={lang} />
    </article>
  );
}
