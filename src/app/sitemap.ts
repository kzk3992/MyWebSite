import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { appLocales, appPath, appAlternates, appSections } from "@/i18n/amishirube";
import { getAllNotes } from "@/lib/notes";

export const dynamic = "force-static";

const localizedRoutes = [
  ["/", "/en/"],
  ["/works/", "/en/works/"],
  ["/goods/", "/en/goods/"],
  ["/about/", "/en/about/"],
  ["/support/", "/en/support/"],
] as const;

const japaneseOnlyRoutes = ["/privacy/", "/terms/", "/works/uzmera/", "/works/hirame/", "/works/mahou/", "/works/uzume-stamps/"] as const;

const englishOnlyRoutes = ["/free-bgm/"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const localizedEntries = localizedRoutes.flatMap(([japanese, english]) => {
    const languages = {
      ja: new URL(japanese, siteConfig.baseUrl).toString(),
      en: new URL(english, siteConfig.baseUrl).toString(),
      "x-default": new URL(japanese, siteConfig.baseUrl).toString(),
    };
    return [japanese, english].map((route) => ({
      url: new URL(route, siteConfig.baseUrl).toString(),
      lastModified: new Date(["/works/", "/en/works/", "/en/support/"].includes(route) ? "2026-12-16" : ["/about/", "/support/"].includes(route) ? "2026-12-15" : "2026-09-08"),
      changeFrequency: route === "/" || route === "/en/" ? "monthly" as const : "yearly" as const,
      priority: route === "/" ? 1 : route === "/en/" ? 0.9 : route.endsWith("/works/") ? 0.9 : 0.6,
      alternates: { languages },
    }));
  });

  return [
    ...localizedEntries,
    ...appSections.flatMap(section => {
      const languages = Object.fromEntries(Object.entries(appAlternates(section))
        .map(([lang, path]) => [lang, new URL(path, siteConfig.baseUrl).href]));
      return appLocales.map(locale => ({
        url: new URL(appPath(locale, section), siteConfig.baseUrl).href,
        lastModified: new Date("2026-12-16"),
        changeFrequency: "monthly" as const,
        priority: section ? 0.5 : 0.8,
        alternates: { languages },
      }));
    }),
    ...japaneseOnlyRoutes.map((route) => ({
      url: new URL(route, siteConfig.baseUrl).toString(),
      lastModified: new Date(route === "/privacy/" || route === "/terms/" ? "2026-12-15" : "2026-09-08"),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    ...englishOnlyRoutes.map((route) => ({
      url: new URL(route, siteConfig.baseUrl).toString(),
      lastModified: new Date("2026-09-08"),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: new URL("/notes/", siteConfig.baseUrl).toString(),
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    },
    ...getAllNotes().map((note) => ({
      url: new URL(`/notes/${note.slug}/`, siteConfig.baseUrl).toString(),
      lastModified: new Date(note.date),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
