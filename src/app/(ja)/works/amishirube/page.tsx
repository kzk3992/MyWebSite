import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { amishirube } from "@/config/site";
import { workData } from "@/content/works/amishirube";
import { CounterSample } from "./CounterSample";
import { AppLinks, AppTitle, pageMetadata } from "./shared";
import styles from "./amishirube.module.css";

export const metadata = pageMetadata("", "あみしるべは、編みかけの続きがわかるiPhone向け編み物カウンター。日本語の音声とタップで目数・段数を記録し、途中経過と完成写真を作品ごとに残せます。");

export default function AmishirubePage() {
  return (
    <article className={styles.book}>
      <JsonLd data={workData.jsonLd} />
      <header className={styles.meadow}>
        <div className={styles.cover}>
          <div className={styles.intro}>
            <AppTitle />
            <h1><span className={styles.reader}>あみしるべ。</span>編みかけに、<br />しおりを。</h1>
            <svg className={styles.thread} viewBox="0 0 425 48" fill="none" aria-hidden="true">
              <path d="M3 20C103 4 186 39 267 21C300 14 293 0 276 11C246 34 319 49 360 25C384 11 393 15 420 21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <p>編み針を置かずに、声で目数と段数を記録。<br />明日は、今日の続きから。</p>
            <div className={styles.actions}>
              {amishirube.appStoreUrl
                ? <a className={styles.cta} href={amishirube.appStoreUrl}>App Storeで見る <span aria-hidden="true">↗</span></a>
                : <a className={styles.cta} href="#try">数え方を試す <span aria-hidden="true">↓</span></a>}
              {!amishirube.appStoreUrl && <span>App Store 公開準備中</span>}
            </div>
          </div>
          <div className={styles.phone}>
            <Image src={amishirube.screenshots[0]} alt="開発中のあみしるべ。すみれ色のマフラーは27段目の3目まで。次の増し目は30段目。" width={660} height={1434} priority />
          </div>
        </div>
      </header>

      <section id="try" className={styles.spread}>
        <div className={styles.chapter}>
          <Image src="/brand/amishirube/needles.webp" alt="" width={112} height={112} />
          <h2>「次」は、ひと目。<br />「次の段」は、ひと段。</h2>
          <p>3目まとめて編んだら「3つ進めて」。段の終わりに「次の段」と言えば、目数は0に戻ります。ほどいたときは「2段戻して」で、記録も一緒に戻せます。</p>
          <p>「今どこ？」と聞くと、編んでいる段や次の増し目を読み上げます。</p>
        </div>
        <CounterSample />
      </section>

      <section className={styles.album}>
        <div className={styles.spread}>
          <div className={styles.chapter}>
            <h2>糸を替えた日も、<br />編み上がった日も。</h2>
            <p>「どこで色を替えたっけ？」そんなときに、途中の写真が小さな目印になります。写真を追加したときの段数も、作品アルバムに一緒に記録します。</p>
            <p>最後の糸を始末したら、完成写真を一枚。ひとつの作品の歩みを、あとから見返せます。</p>
          </div>
          <figure className={styles.print}>
            <div><Image src={amishirube.screenshots[1]} alt="作品アルバムに残したマフラーの編み地" width={660} height={1434} /></div>
            <figcaption>すみれ色のマフラー　26段完了</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.colophon}>
        <h2>ひとつめの作品は、ずっと無料。</h2>
        <p>マフラーの合間に、手袋も。複数の作品を並行して編みたいときは、<br />一度のアプリ内購入で、2作品目以降を追加できます。</p>
        <p className={styles.fine}>iPhone・iOS 17以降 ／ 日本語<br />音声操作には日本語の端末内認識に対応したiPhoneが必要です。タップだけでも使えます。<br />掲載画面は開発中のものです。</p>
        {amishirube.appStoreUrl
          ? <a className={styles.cta} href={amishirube.appStoreUrl}>App Storeで見る <span aria-hidden="true">↗</span></a>
          : <a className={styles.cta} href={amishirube.href + "support/"}>よくある質問を見る <span aria-hidden="true">→</span></a>}
      </section>
      <AppLinks />
    </article>
  );
}
