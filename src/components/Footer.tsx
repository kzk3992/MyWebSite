"use client";

import { usePathname } from "next/navigation";
import { appSection, appPath, type AppLocale } from "@/i18n/amishirube";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { footerLinks, shellText } from "@/i18n/site";
import { BrandIcon } from "./BrandIcon";
import { Container } from "./Container";
import styles from "./components.module.css";

export function Footer({ locale }: { locale: AppLocale }) {
  const section = appSection(usePathname(), locale);
  const links = locale === "zh-Hant" ? [
    { label: "隱私權政策", href: appPath(locale, "privacy/") },
    { label: "使用條款", href: appPath(locale, "terms/") },
    { label: "使用支援", href: appPath(locale, "support/") },
    { label: "關於工作室（英文）", href: "/en/about/" },
  ] : section === undefined ? footerLinks[locale] : [
    { label: "Privacy", href: appPath(locale, "privacy/") },
    { label: "Terms", href: appPath(locale, "terms/") },
    { label: "Support", href: appPath(locale, "support/") },
    { label: "About", href: locale === "ja" ? "/about/" : "/en/about/" },
  ];
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.footerTop}>
          <div className={styles.footerIdentity}>
            <Image src="/brand/logo-mark-small.png" width={56} height={50} alt="" />
            <div>
              <p className={styles.footerBrand}>{siteConfig.brandName}</p>
            <p className={styles.footerTagline}>{siteConfig.tagline}</p>
            </div>
          </div>
          <div className={styles.footerNavGroup}>
            <nav className={styles.footerNav} aria-label={shellText[locale].footerNavigation}>
              {links.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
            <nav className={styles.footerSocials} aria-label="Social links">
              {siteConfig.socials.map((social) => (
                <a key={social.href} href={social.href} target="_blank" rel="noopener noreferrer">
                  {social.label} <span>{social.handle}</span> ↗
                </a>
              ))}
            </nav>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>
            Copyright © {siteConfig.copyrightYear} {siteConfig.brandName}
          </p>
          <p className={styles.footerMade}>Made independently in Japan.</p>
          <a className={styles.toTop} href="#main-content" aria-label={shellText[locale].backToTop}>
            <BrandIcon name="power" size={34} />
          </a>
        </div>
      </Container>
    </footer>
  );
}
