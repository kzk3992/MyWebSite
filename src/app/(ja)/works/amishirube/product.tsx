import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { amishirube, siteConfig } from "@/config/site";
import { workData } from "@/content/works/amishirube";
import { appPath, type AppLocale } from "@/i18n/amishirube";
import { CounterSample } from "./CounterSample";
import { AppLinks, AppTitle, pageMetadata } from "./shared";
import styles from "./amishirube.module.css";

const copy = {
  ja: {
    name: "あみしるべ", description: "あみしるべは、編みかけの続きがわかる編み物カウンター。日本語・英語・台湾華語の音声とタップで目数・段数を記録し、途中経過と完成写真を作品ごとに残せます。",
    heading: <>編みかけに、<br />しおりを。</>,
    intro: <>編み針を置かずに、声で目数と段数を記録。<br />明日は、今日の続きから。</>,
    store: "App Storeで見る", try: "数え方を試す", status: "App Store 公開準備中",
    image: amishirube.screenshots[0], alt: "春待ちマフラーは27段目の3目まで。次の増し目は30段目。",
    count: <>「次」は、ひと目。<br />「次の段」は、ひと段。</>,
    example: "3目まとめて編んだら「3つ進めて」。段の終わりに「次の段」と言えば、目数は0に戻ります。ほどいたときは「2段戻して」で、記録も一緒に戻せます。",
    position: "「今どこ？」と聞くと、編んでいる段や次の増し目を読み上げます。",
    album: <>糸を替えた日も、<br />編み上がった日も。</>,
    progress: "「どこで色を替えたっけ？」そんなときに、途中の写真が小さな目印になります。写真を追加したときの段数も、作品アルバムに一緒に記録します。",
    finish: "最後の糸を始末したら、完成写真を一枚。ひとつの作品の歩みを、あとから見返せます。",
    photo: "作品アルバムに残したマフラーの編み地", caption: "春待ちマフラー　26段完了",
    free: "ひとつめの作品は、ずっと無料。", unlock: <>広告はありません。マフラーの合間に、手袋も。<br />一度のアプリ内購入で、2作品目以降を追加できます。</>,
    devices: "iPhone・iPad（iOS／iPadOS 17以降）", voice: "音声操作と読み上げは日本語・英語・台湾華語に対応。アプリの表示言語に従います。音声操作にはその言語の端末内認識が必要です。タップだけでも使えます。",
    preview: "掲載画面は開発中のものです。", faq: "よくある質問を見る",
  },
  en: {
    name: "Amishirube", description: "Count stitches and rows by voice or tap, keep progress photos and pick up where you left off. Amishirube is ad-free, and your first knitting project is free.",
    heading: <>A bookmark for<br />your knitting.</>,
    intro: <>Count stitches and rows without putting down your needles. Pick up tomorrow exactly where you left off.</>,
    store: "View on the App Store", try: "Try the counter", status: "Coming soon to the App Store",
    image: "/brand/amishirube/counter-en.webp", alt: "Spring scarf: 3 stitches into row 27, with the next increase on row 30.",
    count: <>“Next stitch” or “Next row”?</>,
    example: "Knit three, then say “Add three stitches.” At the end of the row, say “Next row” to start again at zero stitches. Had to unravel two rows? Say “Go back two rows.”",
    position: "Ask “Where am I?” to hear your current row and when to make your next increase.",
    album: <>From a change of yarn<br />to the last loose end.</>,
    progress: "Where did you switch colors? Take a photo as you go. Your project album keeps it with the number of rows you’d finished at the time.",
    finish: "Once you’ve woven in the ends, add a photo of the finished piece. Now you can look back at how it all came together.",
    photo: "Close-up of stitches in the scarf’s project album", caption: "Spring scarf · 26 rows finished",
    free: "Your first project is free. No time limit.", unlock: "No ads, either. Want to knit mittens alongside your scarf? A one-time in-app purchase unlocks additional projects. No subscription.",
    devices: "iPhone and iPad · iOS or iPadOS 17 or later", voice: "Voice commands and spoken replies follow the app language: English, Japanese or Mandarin (Taiwan). Voice control requires on-device speech recognition for that language. You can always count by tapping.",
    preview: "Screenshots show a pre-release version.", faq: "Read the FAQs",
  },
  "zh-Hant": {
    name: "Amishirube", description: "用語音或點按分開記錄針數和段數，拍照留下編織進度。Amishirube 無廣告，第一件作品免費，不限時間。",
    heading: <>為編織，<br />留一枚書籤。</>,
    intro: <>不用放下織針，開口就能記下針數和段數。<br />明天，從今天停下的地方接著織。</>,
    store: "在 App Store 查看", try: "試試計數器", status: "即將於 App Store 上架",
    image: "/brand/amishirube/counter-tw.webp", alt: "春日圍巾織到第 27 段的第 3 針，下次加針在第 30 段。",
    count: <>「下一針」加一針，<br />「下一段」換一段。</>,
    example: "織了三針，就說「加三針」。織完一整段，說「下一段」，針數就會歸零。拆了兩段？說「退兩段」，紀錄也會跟著往回調整。",
    position: "問一句「現在織到哪裡？」，就能聽到目前的段數和下次該在哪一段加針。",
    album: <>從換線的那天，<br />到收好最後一個線頭。</>,
    progress: "「上次是在哪一段換色的？」隨手拍張照片，作品相簿會一併記下當時已完成的段數，下次翻開就知道。",
    finish: "收好線頭後，再替成品拍張照。從編織進度到完成的模樣，都能在同一本相簿裡回顧。",
    photo: "作品相簿中圍巾的編織紋路", caption: "春日圍巾 · 已完成 26 段",
    free: "第一件作品免費，不限時間。", unlock: "沒有廣告。圍巾還沒織完，也想織雙手套？只要在 App 內一次買斷，就能新增更多作品，不必訂閱。",
    devices: "適用於 iPhone 和 iPad，需搭載 iOS 或 iPadOS 17 以上版本。", voice: "語音操作與朗讀會依照 App 的顯示語言，使用台灣華語、英語或日語。使用語音操作時，裝置須支援該語言的裝置端語音辨識。也可以直接點按計數。",
    preview: "畫面為開發中版本。", faq: "查看常見問題",
  },
};

export const productMetadata = (lang: AppLocale) => pageMetadata("", copy[lang].description, lang);

export function ProductPage({ lang }: { lang: AppLocale }) {
  const t = copy[lang];
  const store = amishirube.appStoreUrl;
  const storeLink = store && <a className={styles.cta} href={store}>{t.store} <span aria-hidden="true">↗</span></a>;
  return (
    <article className={styles.book} lang={lang}>
      <JsonLd data={{ ...workData.jsonLd, name: t.name, description: t.description, url: new URL(appPath(lang), siteConfig.baseUrl).href }} />
      <header className={styles.meadow}>
        <div className={styles.cover}>
          <div className={styles.intro}>
            <AppTitle lang={lang} />
            <h1><span className={styles.reader}>{t.name} </span>{t.heading}</h1>
            <svg className={styles.thread} viewBox="0 0 425 48" fill="none" aria-hidden="true">
              <path d="M3 20C103 4 186 39 267 21C300 14 293 0 276 11C246 34 319 49 360 25C384 11 393 15 420 21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <p>{t.intro}</p>
            <div className={styles.actions}>
              {storeLink || <a className={styles.cta} href="#try">{t.try} <span aria-hidden="true">↓</span></a>}
              {!store && <span>{t.status}</span>}
            </div>
          </div>
          <div className={styles.phone}><Image src={t.image} alt={t.alt} width={660} height={1435} priority /></div>
        </div>
      </header>
      <section id="try" className={styles.spread}>
        <div className={styles.chapter}>
          <Image src="/brand/amishirube/needles.webp" alt="" width={112} height={112} />
          <h2>{t.count}</h2>
          <p>{t.example}</p>
          <p>{t.position}</p>
        </div>
        <CounterSample lang={lang} />
      </section>
      <section className={styles.album}>
        <div className={styles.spread}>
          <div className={styles.chapter}>
            <h2>{t.album}</h2>
            <p>{t.progress}</p>
            <p>{t.finish}</p>
          </div>
          <figure className={styles.print}>
            <div><Image src={amishirube.screenshots[1]} alt={t.photo} width={660} height={1434} /></div>
            <figcaption>{t.caption}</figcaption>
          </figure>
        </div>
      </section>
      <section className={styles.colophon}>
        <h2>{t.free}</h2>
        <p>{t.unlock}</p>
        <p className={styles.fine}>{t.devices}<br />{t.voice}<br />{t.preview}</p>
        {storeLink || <a className={styles.cta} href={appPath(lang, "support/")}>{t.faq} <span aria-hidden="true">→</span></a>}
      </section>
      <AppLinks lang={lang} />
    </article>
  );
}
