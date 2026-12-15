import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { amishirube, siteConfig } from "@/config/site";
import styles from "./amishirube.module.css";

const sections = {
  "": "アプリ紹介",
  "support/": "サポート",
  "privacy/": "プライバシーポリシー",
  "terms/": "利用規約",
} as const;
type Section = keyof typeof sections;
type Guide = Exclude<Section, "">;

export function pageMetadata(path: Section, description: string): Metadata {
  const title = path ? `あみしるべの${sections[path]}` : "あみしるべ｜声で目数と段数を数える編み物カウンター";
  const url = amishirube.href + path;
  const icon = "/brand/amishirube/icon.webp";
  return {
    title, description, alternates: { canonical: url },
    openGraph: {
      title, description, url, locale: "ja_JP", type: "website", siteName: siteConfig.brandName,
      images: [{ url: icon, width: 512, height: 512, alt: "あみしるべの薄紫とピンクの編み目" }],
    },
    twitter: { card: "summary", title, description, images: [icon] },
  };
}

export function AppTitle() {
  return (
    <div className={styles.brand}>
      <Image src="/brand/amishirube/icon.webp" alt="" width={72} height={72} loading="eager" />
      <span>あみしるべ<small>iPhoneの編み物カウンター</small></span>
    </div>
  );
}

export function AppLinks({ current = "" }: { current?: Section }) {
  return (
    <nav className={styles.appLinks} aria-label="あみしるべの関連ページ">
      {Object.entries(sections).map(([path, label]) =>
        current === path ? null : <a key={path} href={amishirube.href + path}>{label}</a>
      )}
      <a href="/works/">作品一覧へ</a>
    </nav>
  );
}

export function Email() {
  return <a href={`mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent("あみしるべについて")}`}>{siteConfig.supportEmail}</a>;
}

export function GuidePage({ page, children }: { page: Guide; children: ReactNode }) {
  return (
    <article className={styles.book}>
      <header className={styles.guideHeader}>
        <a href={amishirube.href}><AppTitle /></a>
        <h1>{sections[page]}</h1>
      </header>
      <div className={styles.prose}>{children}</div>
      <AppLinks current={page} />
    </article>
  );
}
