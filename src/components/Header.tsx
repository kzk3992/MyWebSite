"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { languageSwitchPath, navigation, shellText } from "@/i18n/site";
import { appLocales, appPath, appSection, type AppLocale } from "@/i18n/amishirube";
import { Container } from "./Container";
import styles from "./components.module.css";

export function Header({ locale }: { locale: AppLocale }) {
  const pathname = usePathname();
  const text = shellText[locale];
  const section = appSection(pathname, locale);
  const names = { ja: "日本語", en: "English", "zh-Hant": "繁體中文" };
  const languageLinks = section === undefined ? null : (
    <span className={styles.appLanguages}>
      {appLocales.map(lang => (
        <a key={lang} href={appPath(lang, section)} hrefLang={lang} lang={lang}
           aria-current={lang === locale ? "page" : undefined} aria-label={names[lang]}>
          {lang === "zh-Hant" ? "繁中" : lang.toUpperCase()}
        </a>
      ))}
    </span>
  );
  const languageHref = languageSwitchPath(pathname, locale === "zh-Hant" ? "en" : locale);
  const otherLocale = locale === "ja" ? "EN" : "JA";

  return (
    <header className={styles.siteHeader}>
      <Container className={styles.headerInner}>
        <a className={styles.brand} href={locale === "ja" ? "/" : "/en/"} aria-label={text.brandHome}>
          <Image src="/brand/logo-mark-small.png" width={36} height={32} alt="" priority />
          <span>Mika Spark <b>Studio</b></span>
        </a>
        <nav className={styles.nav} aria-label={text.mainNavigation}>
          {navigation[locale].map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          {languageLinks ?? <a className={styles.languageSwitch} href={languageHref} hrefLang={locale === "ja" ? "en" : "ja"} aria-label={text.switchLanguage}>
            <span aria-current="page">{locale.toUpperCase()}</span><i>/</i><b>{otherLocale}</b>
          </a>}
        </nav>
        <div className={styles.mobileHeaderActions}>
          {languageLinks ?? <a className={`${styles.languageSwitch} ${styles.mobileLanguageSwitch}`} href={languageHref} hrefLang={locale === "ja" ? "en" : "ja"} aria-label={text.switchLanguage}>
            <span aria-current="page">{locale.toUpperCase()}</span><i>/</i><b>{otherLocale}</b>
          </a>}
          <details className={styles.mobileMenu}>
            <summary aria-label={text.openMenu}>
              <span className={styles.menuIcon} aria-hidden="true"><i /><i /><i /></span>
            </summary>
            <nav aria-label={text.mobileNavigation}>
              {navigation[locale].map((item, index) => (
                <a key={item.href} href={item.href}>
                  <span>0{index + 1}</span>{item.label}
                </a>
              ))}
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
