import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const outputDirectory = join(process.cwd(), "out");

const amishirube = "/works/amishirube/";
const appRoots = { ja: amishirube, en: "/en" + amishirube, "zh-Hant": "/zh-hant" + amishirube };
const appSections = ["", "privacy/", "terms/", "support/"];
const amishirubeRoutes = Object.values(appRoots).flatMap(root => appSections.map(section => root + section));

const routes = [
  ...amishirubeRoutes,
  "/",
  "/works/",
  "/works/uzmera/",
  "/works/hirame/",
  "/works/mahou/",
  "/works/uzume-stamps/",
  "/goods/",
  "/notes/",
  "/privacy/",
  "/terms/",
  "/about/",
  "/support/",
  "/en/",
  "/en/works/",
  "/en/goods/",
  "/en/about/",
  "/en/support/",
  "/free-bgm/",
];

// 開発ノートの記事ルートは src/content/notes/*.md から動的に足す（ファイル名＝スラッグ）。
const notesDirectory = join(process.cwd(), "src", "content", "notes");
if (existsSync(notesDirectory)) {
  for (const name of readdirSync(notesDirectory)) {
    if (name.endsWith(".md")) routes.push(`/notes/${name.replace(/\.md$/, "")}/`);
  }
}

const localizedRoutePairs = [
  ["/", "/en/"],
  ["/works/", "/en/works/"],
  ["/goods/", "/en/goods/"],
  ["/about/", "/en/about/"],
  ["/support/", "/en/support/"],
];

const routeFile = (route) =>
  route === "/"
    ? join(outputDirectory, "index.html")
    : join(outputDirectory, ...route.split("/").filter(Boolean), "index.html");

const failures = [];

for (const route of routes) {
  const file = routeFile(route);
  if (!existsSync(file)) {
    failures.push(`${route}: 静的HTMLがありません`);
    continue;
  }

  const html = readFileSync(file, "utf8");
  if (!html.includes("<title>")) failures.push(`${route}: title metadataがありません`);
  if (!html.includes('name="description"')) failures.push(`${route}: description metadataがありません`);
  if (!html.includes('property="og:title"')) failures.push(`${route}: OGP metadataがありません`);
}

for (const [japaneseRoute, englishRoute] of localizedRoutePairs) {
  const japaneseHtml = readFileSync(routeFile(japaneseRoute), "utf8");
  const englishHtml = readFileSync(routeFile(englishRoute), "utf8");
  const japaneseUrl = `https://mikaspark.com${japaneseRoute}`;
  const englishUrl = `https://mikaspark.com${englishRoute}`;

  if (!japaneseHtml.includes('<html lang="ja">')) failures.push(`${japaneseRoute}: html langがjaではありません`);
  if (!englishHtml.includes('<html lang="en">')) failures.push(`${englishRoute}: html langがenではありません`);
  if (!japaneseHtml.includes(`rel="canonical" href="${japaneseUrl}"`)) failures.push(`${japaneseRoute}: canonicalが正しくありません`);
  if (!englishHtml.includes(`rel="canonical" href="${englishUrl}"`)) failures.push(`${englishRoute}: canonicalが正しくありません`);

  for (const html of [japaneseHtml, englishHtml]) {
    if (!html.includes(`hrefLang="ja" href="${japaneseUrl}"`)) failures.push(`${japaneseRoute} / ${englishRoute}: ja hreflangがありません`);
    if (!html.includes(`hrefLang="en" href="${englishUrl}"`)) failures.push(`${japaneseRoute} / ${englishRoute}: en hreflangがありません`);
    if (!html.includes(`hrefLang="x-default" href="${japaneseUrl}"`)) failures.push(`${japaneseRoute} / ${englishRoute}: x-defaultがありません`);
  }

  if (!japaneseHtml.includes(`href="${englishRoute}" hrefLang="en"`)) failures.push(`${japaneseRoute}: 対応英語ページへの切替がありません`);
  if (!englishHtml.includes(`href="${japaneseRoute}" hrefLang="ja"`)) failures.push(`${englishRoute}: 対応日本語ページへの切替がありません`);
}

for (const requiredFile of ["404.html", "robots.txt", "sitemap.xml", "app-ads.txt", "apps/hirame/app-ads.txt", "works/amishirube.md"]) {
  if (!existsSync(join(outputDirectory, requiredFile))) {
    failures.push(`${requiredFile}: 出力されていません`);
  }
}

const brandFiles = [
  // AI引用対策（GEO）: /llms.txt が出力に含まれることもここで担保する
  "llms.txt",
  "brand/header.jpg",
  "brand/hero-wolf.jpg",
  "brand/logo.png",
  "brand/logo-white.png",
  "brand/logo-mark.png",
  "brand/logo-mark-small.png",
  "brand/logo-mono.png",
  "brand/hero-mono.jpg",
  "brand/header-mono.jpg",
  "brand/icons/wolf.png",
  "brand/icons/spark.png",
  "brand/icons/paw.png",
  "brand/icons/power.png",
  "brand/icons/arrow-left.png",
  "brand/icons/arrow-right.png",
  "brand/hirame/app-icon.jpg",
  ...["icon", "landscape", "needles", "counter", "counter-en", "counter-tw", "photo"].map((name) => `brand/amishirube/${name}.webp`),
  "brand/hirame/screens/home.jpg",
  "brand/hirame/screens/association.jpg",
  "brand/hirame/screens/association-clear.jpg",
  "brand/hirame/screens/association-game.jpg",
  "brand/hirame/screens/methods.jpg",
  "brand/hirame/screens/random.jpg",
  "brand/hirame/screens/random-note.jpg",
  "brand/hirame/screens/note.jpg",
  "brand/hirame/screens/en/01-concept.png",
  "brand/hirame/screens/en/02-note.png",
  "brand/hirame/screens/en/03-with-ai.png",
  "brand/hirame/screens/en/04-random-fusion.png",
  "brand/hirame/screens/en/05-library.png",
  "brand/hirame/screens/en/06-bridge.png",
  "brand/hirame/mascot.png",
  "brand/flute-and-co/vol1-cover.jpg",
];

for (const file of brandFiles) {
  if (!existsSync(join(outputDirectory, file))) failures.push(`${file}: ブランド画像が出力されていません`);
}

const htmlFiles = [];
function collectHtml(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const absolutePath = join(directory, entry.name);
    if (entry.isDirectory()) collectHtml(absolutePath);
    if (entry.isFile() && entry.name.endsWith(".html")) htmlFiles.push(absolutePath);
  }
}
collectHtml(outputDirectory);

const hrefPattern = /href="(\/[^"]*)"/g;
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  for (const image of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="[^"]*"/.test(image[0])) failures.push(`${file}: alt属性のない画像があります`);
  }
  for (const match of html.matchAll(hrefPattern)) {
    const href = match[1];
    if (href.startsWith("/_next/") || href.startsWith("//")) continue;
    const pathname = href.split("#")[0].split("?")[0];
    if (!pathname) continue;
    const target = routeFile(pathname.endsWith("/") ? pathname : `${pathname}/`);
    const directTarget = join(outputDirectory, ...pathname.split("/").filter(Boolean));
    if (!existsSync(target) && !existsSync(directTarget)) {
      failures.push(`${file.replace(`${outputDirectory}\\`, "")}: リンク先 ${href} がありません`);
    }
  }
}

const rootHtml = readFileSync(routeFile("/"), "utf8");
if (!rootHtml.includes("<details")) failures.push("Header: モバイルメニューがありません");
// 2026-11 刷新：ヘッダーの Works はトップ内アンカー（/#works）から Works ページ（/works/）へ付け替えた
if (!rootHtml.includes('href="/works/"')) failures.push("Header: Works ページへのリンクがありません");
if (!rootHtml.includes('href="/privacy/"')) failures.push("Footer: Privacy一覧リンクがありません");
if (!rootHtml.includes('href="/terms/"')) failures.push("Footer: Terms一覧リンクがありません");

const englishRootHtml = readFileSync(routeFile("/en/"), "utf8");
if (!englishRootHtml.includes("Small ideas, built into useful products.")) failures.push("English Home: ブランドコピーがありません");
if (!englishRootHtml.includes('href="/en/works/"')) failures.push("English Header: Works ページへのリンクがありません");
if (!englishRootHtml.includes('href="https://hirame.mikaspark.com/en/privacy/"')) failures.push("English Footer: Privacyリンクがありません");
if (!englishRootHtml.includes('href="https://hirame.mikaspark.com/en/terms/"')) failures.push("English Footer: Termsリンクがありません");

// Works ページ：初期表示（Uzmera が正面）が静的HTMLに含まれ、全作品へのリンクがあること
const worksPages = [
  ["/works/", "Uzmera", [amishirube, "https://uzmera.mikaspark.com/", "https://hirame.mikaspark.com/", "https://apps.apple.com/jp/app/hirame/id6808982302", "https://mahou.mikaspark.com/", "https://line.me/S/sticker/37956024"], "ウズメちゃん"],
  ["/en/works/", "Uzmera", [appRoots.en, "https://uzmera.mikaspark.com/", "https://hirame.mikaspark.com/en/", "https://apps.apple.com/jp/app/hirame/id6808982302", "https://mahou.mikaspark.com/", "https://line.me/S/sticker/37956024"], "Uzume-chan"],
];
for (const [route, firstWork, links, stickerName] of worksPages) {
  const worksHtml = readFileSync(routeFile(route), "utf8");
  if (!worksHtml.includes("<title>Works | Mika Spark Studio</title>")) failures.push(`${route}: タイトルがありません`);
  if (!worksHtml.includes('aria-roledescription="carousel"')) failures.push(`${route}: カルーセルがありません`);
  // 浮遊カードの本体が、JavaScriptなしでも開けるサイト内の詳細リンクであること。
  const floatingCards = worksHtml.match(/<section[^>]+aria-roledescription="carousel"[^>]*>([\s\S]*?)<\/section>/)?.[1].match(/<a\b[^>]*draggable="false"[^>]*>/g) ?? [];
  for (const path of ["/works/uzmera/", "/works/hirame/", route === "/en/works/" ? appRoots.en : amishirube, "/works/mahou/", "/works/uzume-stamps/"]) {
    const card = floatingCards.find((anchor) => anchor.includes(`href="${path}"`));
    if (!card || !card.includes(`hrefLang="${path === appRoots.en ? "en" : "ja"}"`) || card.includes('target="_blank"')) {
      failures.push(`${route}: ${path} を開く浮遊カードがありません`);
    }
  }
  const detailTitle = worksHtml.match(/<h2 class="[^"]*detailTitle[^"]*">([^<]+)<\/h2>/);
  if (!detailTitle || detailTitle[1] !== firstWork) failures.push(`${route}: 初期表示の作品が ${firstWork} ではありません`);
  for (const href of links) if (!worksHtml.includes(`href="${href}"`)) failures.push(`${route}: ${href} へのリンクがありません`);
  if (!worksHtml.includes(stickerName)) failures.push(`${route}: LINEスタンプがありません`);
  if (!worksHtml.includes("/brand/logo-mark.png")) failures.push(`${route}: 中央モデルのロゴがありません`);
  for (const excluded of ["NeCosmos", "necosmos", "Revane"]) if (worksHtml.includes(excluded)) failures.push(`${route}: 掲載対象外の ${excluded} が含まれています`);
}
if (!rootHtml.includes('href="/works/"') || !englishRootHtml.includes('href="/en/works/"')) failures.push("Home: Works ページへの導線がありません");

// Hirame のページは Hirame-site（hirame.mikaspark.com）へ移転。内容の検証はそちらの verify-static で行う。
// ここでは旧URLからの 301 転送と、各ページからの導線を確認する。
const redirects = readFileSync(join(outputDirectory, "_redirects"), "utf8");
for (const [from, to] of [
  ["/apps/hirame/", "https://hirame.mikaspark.com/"],
  ["/apps/hirame/privacy/", "https://hirame.mikaspark.com/privacy/"],
  ["/apps/hirame/terms/", "https://hirame.mikaspark.com/terms/"],
  ["/apps/hirame/support/", "https://hirame.mikaspark.com/support/"],
  ["/en/apps/hirame/", "https://hirame.mikaspark.com/en/"],
  ["/en/apps/hirame/privacy/", "https://hirame.mikaspark.com/en/privacy/"],
  ["/en/apps/hirame/terms/", "https://hirame.mikaspark.com/en/terms/"],
  ["/en/apps/hirame/support/", "https://hirame.mikaspark.com/en/support/"],
]) {
  for (const source of [from, from.slice(0, -1)]) {
    if (!new RegExp(`^${source.replace(/[/.]/g, "\\$&")}\\s+${to.replace(/[/.]/g, "\\$&")}\\s+301$`, "m").test(redirects)) failures.push(`_redirects: ${source} → ${to} の301がありません`);
  }
}
if (/^\/apps\/hirame\/\*/m.test(redirects)) failures.push("_redirects: /apps/hirame/* のワイルドカードは app-ads.txt まで転送するので使わないこと");
if (!existsSync(join(outputDirectory, "apps", "hirame", "app-ads.txt"))) failures.push("apps/hirame/app-ads.txt: 出力されていません");
// トップの NOTES オブジェ（Notes ページは日本語のみ）
{
  const homeHtml = readFileSync(routeFile("/"), "utf8");
  if (!homeHtml.includes("/brand/room/notes-book.png")) failures.push("/: NOTES のオブジェがありません");
  if (!homeHtml.includes('href="/notes/"')) failures.push("/: Notes へのリンクがありません");
}

// ホーム画面に追加したときのアイコンと表示名（MikaSpark）
for (const file of ["apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "manifest.webmanifest"]) {
  if (!existsSync(join(outputDirectory, file))) failures.push(`${file}: 出力されていません`);
}
for (const route of ["/", "/en/", "/works/", "/about/"]) {
  const html = readFileSync(routeFile(route), "utf8");
  if (!html.includes('rel="apple-touch-icon" href="/apple-touch-icon.png"')) failures.push(`${route}: apple-touch-icon がありません`);
  if (!html.includes('name="apple-mobile-web-app-title" content="MikaSpark"')) failures.push(`${route}: ホーム画面の表示名（MikaSpark）がありません`);
  if (!html.includes('rel="manifest" href="/manifest.webmanifest"')) failures.push(`${route}: manifest がありません`);
}
for (const route of ["/", "/en/"]) {
  const homeHtml = readFileSync(routeFile(route === "/" ? "/works/" : "/en/works/"), "utf8");
  const hirameUrl = route === "/" ? "https://hirame.mikaspark.com/" : "https://hirame.mikaspark.com/en/";
  if (!homeHtml.includes(`href="${hirameUrl}"`)) failures.push(`${route}: Hirame サイトへのリンクがありません`);
  if (homeHtml.includes("/apps/hirame/")) failures.push(`${route}: 旧 Hirame URL へのリンクが残っています`);
}
for (const [route, href] of [["/privacy/", "https://hirame.mikaspark.com/privacy/"], ["/terms/", "https://hirame.mikaspark.com/terms/"], ["/support/", "https://hirame.mikaspark.com/support/"], ["/en/support/", "https://hirame.mikaspark.com/en/support/"]]) {
  if (!readFileSync(routeFile(route), "utf8").includes(`href="${href}"`)) failures.push(`${route}: ${href} へのリンクがありません`);
}

for (const route of ["/", "/en/"]) {
  const homeHtml = readFileSync(routeFile(route), "utf8");
  if (homeHtml.includes("https://necosmos.mikaspark.com/")) failures.push(`${route}: NeCosmosへの導線が残っています`);
  // 2026-11: トップは部屋だけになり、グッズは /goods/ へ移した
  const goodsHtml = readFileSync(routeFile(route === "/" ? "/goods/" : "/en/goods/"), "utf8");
  if (!goodsHtml.includes("/brand/line-stickers/14_renshuushinasai.svg")) failures.push(`${route}goods/: グッズ（LINEスタンプ）がありません`);
  if (!goodsHtml.includes(route === "/" ? "ウズメちゃん LINEスタンプ" : "Uzume-chan LINE Stickers") || !goodsHtml.includes("¥120")) failures.push(`${route}goods/: グッズの商品名・価格がありません`);
  if (!goodsHtml.includes('href="https://line.me/S/sticker/37956024"')) failures.push(`${route}goods/: LINE STORE へのリンクがありません`);
  if (!goodsHtml.includes("/brand/line-stickers/16_ato1kai.svg")) failures.push(`${route}goods/: スタンプ全16種の一覧がありません`);
  // SNS導線は JSON-LD の sameAs（表記統一の正本）と一致させる
  for (const sns of ["https://www.instagram.com/mika_spark_studio", "https://www.threads.com/@mika_spark_studio", "https://www.youtube.com/@FluteAndCo", "https://zenn.dev/mikartmis", "https://github.com/kzk3992"]) {
    if (!homeHtml.includes(sns)) failures.push(`${route}: ${sns} への導線がありません`);
  }
}

// トップの部屋（RoomHero）：About・Works・Support・Privacy へのリンクと、オブジェクト用の画像
for (const [route, links] of [["/", ["/about/", "/works/", "/support/", "/privacy/", "/goods/"]], ["/en/", ["/en/about/", "/en/works/", "/en/support/", "https://hirame.mikaspark.com/en/privacy/", "/en/goods/"]]]) {
  const homeHtml = readFileSync(routeFile(route), "utf8");
  if (!homeHtml.includes('aria-labelledby="room-title"')) failures.push(`${route}: トップの部屋がありません`);
  for (const href of links) if (!homeHtml.includes(`href="${href}"`)) failures.push(`${route}: 部屋から ${href} へのリンクがありません`);
  // 小さなリンクのSNS分は JSON-LD の sameAs（表記統一の正本）と一致させる
  for (const href of [route === "/" ? "/terms/" : "https://hirame.mikaspark.com/en/terms/", "https://www.instagram.com/mika_spark_studio", "https://www.threads.com/@mika_spark_studio", "https://www.youtube.com/@FluteAndCo", "https://zenn.dev/mikartmis", "https://github.com/kzk3992"]) {
    if (!homeHtml.includes(`href="${href}"`)) failures.push(`${route}: トップの小さなリンク ${href} がありません`);
  }
  for (const image of ["/brand/logo-mark.png", "/brand/logo-mark-green.png", "/brand/room/support-hands.png", "/brand/room/goods-box.png", "/brand/room/sign.png", "/brand/room/privacy-shield.png", "/brand/room/works-bg.png"]) {
    if (!homeHtml.includes(image)) failures.push(`${route}: 部屋の画像 ${image} がありません`);
  }
}

const sitemapXml = readFileSync(join(outputDirectory, "sitemap.xml"), "utf8");
for (const [, englishRoute] of localizedRoutePairs) {
  if (!sitemapXml.includes(`<loc>https://mikaspark.com${englishRoute}</loc>`)) failures.push(`sitemap: ${englishRoute} がありません`);
}
for (const [locale, root] of Object.entries(appRoots)) {
  for (const section of appSections) {
    const route = root + section;
    const url = "https://mikaspark.com" + route;
    const page = readFileSync(routeFile(route), "utf8");
    if (!sitemapXml.includes(`<loc>${url}</loc>`)) failures.push(`sitemap: ${route} がありません`);
    if (!page.includes(`rel="canonical" href="${url}"`)) failures.push(`${route}: canonicalが正しくありません`);
    if (!page.includes(`<html lang="${locale}">`)) failures.push(`${route}: html lang mismatch`);
    for (const other of appSections) {
      if (section !== other && !page.includes(`href="${root}${other}"`)) failures.push(`${route}: ${other} へのリンクがありません`);
    }
    for (const [lang, path] of Object.entries(appRoots)) {
      if (!page.includes(`hrefLang="${lang}" href="https://mikaspark.com${path}${section}"`) ||
          !page.includes(`href="${path}${section}" hrefLang="${lang}"`)) failures.push(`${route}: ${lang} language links missing`);
    }
    if (section && !page.includes("mailto:support@mikaspark.com")) failures.push(`${route}: missing contact`);
  }
}
for (const route of ["/privacy/", "/terms/", "/support/", "/en/support/"]) {
  const href = (route.startsWith("/en/") ? appRoots.en : amishirube) + route.replace(/^\/(en\/)?/, "");
  if (!readFileSync(routeFile(route), "utf8").includes(`href="${href}"`)) failures.push(`${route}: ${href} へのリンクがありません`);
}

if (!sitemapXml.includes('hreflang="en"')) failures.push("sitemap: en hreflangがありません");

if (failures.length > 0) {
  console.error("静的出力の検証に失敗しました:\n" + failures.map((item) => `- ${item}`).join("\n"));
  process.exit(1);
}

console.log(`静的出力を検証しました: ${routes.length}ルート、${htmlFiles.length} HTML、リンク切れなし`);
