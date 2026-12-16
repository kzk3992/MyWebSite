import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import { siteConfig } from "@/config/site";
import { shellText } from "@/i18n/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    default: "Mika Spark Studio | Independent Apps & Games",
    template: `%s | ${siteConfig.brandName}`,
  },
  icons: { icon: "/brand/logo-mono.png", apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }] },
  appleWebApp: { title: "MikaSpark" },
  manifest: "/manifest.webmanifest",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function TraditionalChineseLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant">
      <body>
        <a className="skip-link" href="#main-content">{shellText["zh-Hant"].skipToContent}</a>
        <Header locale="zh-Hant" />
        <main id="main-content">{children}</main>
        <Footer locale="zh-Hant" />
        <RevealObserver />
      </body>
    </html>
  );
}
