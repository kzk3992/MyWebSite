import { JsonLd } from "@/components/JsonLd";
import styles from "./free-bgm.module.css";

// Audio files live in a Cloudflare R2 bucket (custom domain dl.mikaspark.com).
// If the bucket URL ever changes, this is the only line to update.
const DOWNLOAD_BASE = "https://dl.mikaspark.com/free-bgm/vol1";
const ZIP_URL = `${DOWNLOAD_BASE}/FLUTE_and_CO_Vol1_A_Day_in_a_Port_Town.zip`;
const DOWNLOAD_BASE_V2 = "https://dl.mikaspark.com/free-bgm/vol2";
const ZIP_URL_V2 = `${DOWNLOAD_BASE_V2}/FLUTE_and_CO_Vol2_A_Night_at_the_Ballroom.zip`;
const DOWNLOAD_BASE_V3 = "https://dl.mikaspark.com/free-bgm/vol3";
const ZIP_URL_V3 = `${DOWNLOAD_BASE_V3}/FLUTE_and_CO_Vol3_The_Velvet_Hour.zip`;
const DOWNLOAD_BASE_V4 = "https://dl.mikaspark.com/free-bgm/vol4";
const ZIP_URL_V4 = `${DOWNLOAD_BASE_V4}/FLUTE_and_CO_Vol4_A_Cozy_Little_Christmas.zip`;
const DOWNLOAD_BASE_V5 = "https://dl.mikaspark.com/free-bgm/vol5";
const ZIP_URL_V5 = `${DOWNLOAD_BASE_V5}/FLUTE_and_CO_Vol5_Morning_Circuit.zip`;
const YOUTUBE_URL = "https://www.youtube.com/@FluteAndCo";

type Track = { title: string; duration: string; file: string };

const tracks: Track[] = [
  { title: "Before the Town Wakes", duration: "2:59", file: "01-before-the-town-wakes.mp3" },
  { title: "Sunlight on the Pavement", duration: "2:56", file: "02-sunlight-on-the-pavement.mp3" },
  { title: "Sunlight on the Patio", duration: "2:55", file: "03-sunlight-on-the-patio.mp3" },
  { title: "Terrace at Noon", duration: "2:56", file: "04-terrace-at-noon.mp3" },
  { title: "Coastal Veranda", duration: "2:55", file: "05-coastal-veranda.mp3" },
  { title: "Salt and Sun", duration: "2:56", file: "06-salt-and-sun.mp3" },
  { title: "Salts and Keys", duration: "2:55", file: "07-salts-and-keys.mp3" },
  { title: "Tide Below the Pier", duration: "2:56", file: "08-tide-below-the-pier.mp3" },
  { title: "Harbor Reflections", duration: "2:40", file: "09-harbor-reflections.mp3" },
  { title: "Beneath the Cedar Bough", duration: "1:28", file: "10-beneath-the-cedar-bough.mp3" },
];

const tracksVol2: Track[] = [
  { title: "Opening Night", duration: "2:51", file: "01-opening-night.mp3" },
  { title: "Tempo of the Avenue", duration: "3:00", file: "02-tempo-of-the-avenue.mp3" },
  { title: "Dunes at Midnight", duration: "2:58", file: "03-dunes-at-midnight.mp3" },
  { title: "Moonlit Promenade", duration: "2:59", file: "04-moonlit-promenade.mp3" },
  { title: "Mambo at the Marina", duration: "3:02", file: "05-mambo-at-the-marina.mp3" },
  { title: "Tailwind over the Malecon", duration: "3:00", file: "06-tailwind-over-the-malecon.mp3" },
  { title: "Before the Light Fades", duration: "2:58", file: "07-before-the-light-fades.mp3" },
  { title: "City Still Asleep", duration: "2:40", file: "08-city-still-asleep.mp3" },
  { title: "Bass Sirocco", duration: "3:01", file: "09-bass-sirocco.mp3" },
  { title: "Before the Streets Wake", duration: "2:57", file: "10-before-the-streets-wake.mp3" },
  { title: "Last Set, Full House", duration: "2:32", file: "11-last-set-full-house.mp3" },
];

const tracksVol3: Track[] = [
  { title: "Low Tide at Midnight", duration: "2:40", file: "01-low-tide-at-midnight.mp3" },
  { title: "Lamplight and Paper", duration: "2:39", file: "02-lamplight-and-paper.mp3" },
  { title: "Midnight on the Avenue", duration: "2:29", file: "03-midnight-on-the-avenue.mp3" },
  { title: "Three A.M. Tide", duration: "2:52", file: "04-three-am-tide.mp3" },
  { title: "Before the Morning Breaks", duration: "2:50", file: "05-before-the-morning-breaks.mp3" },
  { title: "Sunday in the Low Light", duration: "2:36", file: "06-sunday-in-the-low-light.mp3" },
  { title: "Three AM Mahogany", duration: "2:39", file: "07-three-am-mahogany.mp3" },
  { title: "After Hours at the Hearth", duration: "2:46", file: "08-after-hours-at-the-hearth.mp3" },
  { title: "Where the Tide Sleeps", duration: "2:36", file: "09-where-the-tide-sleeps.mp3" },
  { title: "Midnight at the Corner", duration: "2:42", file: "10-midnight-at-the-corner.mp3" },
];

const tracksVol4: Track[] = [
  { title: "Mistletoe Walk", duration: "2:52", file: "01-mistletoe-walk.mp3" },
  { title: "December by the Hearth", duration: "2:51", file: "02-december-by-the-hearth.mp3" },
  { title: "December's First Waltz", duration: "2:31", file: "03-decembers-first-waltz.mp3" },
  { title: "Tide Under Winter Light", duration: "2:54", file: "04-tide-under-winter-light.mp3" },
  { title: "Tiptoeing Past the Pine", duration: "2:56", file: "05-tiptoeing-past-the-pine.mp3" },
  { title: "Cedar and Candlelight", duration: "2:57", file: "06-cedar-and-candlelight.mp3" },
  { title: "December Midnight Sway", duration: "2:40", file: "07-december-midnight-sway.mp3" },
  { title: "Window by the Avenue", duration: "2:45", file: "08-window-by-the-avenue.mp3" },
  { title: "Embers by the Hearth", duration: "2:55", file: "09-embers-by-the-hearth.mp3" },
  { title: "Winter's Last Embers", duration: "2:42", file: "10-winters-last-embers.mp3" },
];

const tracksVol5: Track[] = [
  { title: "Morning on the Boulevard", duration: "2:57", file: "01-morning-on-the-boulevard.mp3" },
  { title: "Sidewalk Swagger", duration: "2:56", file: "02-sidewalk-swagger.mp3" },
  { title: "Sidewalk Sprint", duration: "2:47", file: "03-sidewalk-sprint.mp3" },
  { title: "Seven O'Clock Rush", duration: "2:54", file: "04-seven-oclock-rush.mp3" },
  { title: "Sun on the Dashboard", duration: "2:56", file: "05-sun-on-the-dashboard.mp3" },
  { title: "Every Green Light", duration: "2:54", file: "06-every-green-light.mp3" },
  { title: "Coffee in the Early Light", duration: "2:57", file: "07-coffee-in-the-early-light.mp3" },
  { title: "8:15 Platform Rush", duration: "2:51", file: "08-815-platform-rush.mp3" },
  { title: "The Second Cup", duration: "2:46", file: "09-the-second-cup.mp3" },
  { title: "Morning Ledger", duration: "2:28", file: "10-morning-ledger.mp3" },
];

/** FAQ本文とFAQPage JSON-LDは同じ正本から生成する（内容を一致させるため）。 */
const FAQ = [
  {
    question: "Is the music on this page really free to use?",
    answer:
      'Yes. Every track published on this page can be used as background music in your own videos, live streams, and podcasts, free of charge, including monetized content. Credit is required: Music: "[Track Title]" by FLUTE & CO. — https://www.youtube.com/@FluteAndCo',
  },
  {
    question: "What am I not allowed to do with these tracks?",
    answer:
      "You may not re-upload a track on its own, include the tracks in a music compilation, or sell or redistribute the music itself. Trimming or fading a track to fit your video is allowed.",
  },
  {
    question: "Who makes this music?",
    answer:
      "FLUTE & CO. is a jazz project led by the flute, published by Mika Spark Studio, a solo indie studio in Nagano, Japan. The tracks are composed with Google Gemini (Lyria) and contain AI-generated music.",
  },
  {
    question: 'What is Vol.1 "A Day in a Port Town"?',
    answer:
      "Vol.1 is a set of 10 flute-and-piano jazz and bossa nova tracks (27 minutes in total) themed on a day in a port town. All 10 tracks can be downloaded as MP3 files from this page.",
  },
  {
    question: 'What is Vol.2 "A Night at the Ballroom"?',
    answer:
      "Vol.2 is a set of 11 flute-and-big-band swing jazz tracks (31 minutes in total) themed on a night at the ballroom. All 11 tracks can be downloaded as MP3 files from this page.",
  },
  {
    question: 'What is Vol.3 "The Velvet Hour"?',
    answer:
      "Vol.3 is a set of 10 alto flute and vibraphone modal jazz tracks (27 minutes in total) themed on the last quiet hours of the night. All 10 tracks can be downloaded as MP3 files from this page.",
  },
  {
    question: 'What is Vol.4 "A Cozy Little Christmas"?',
    answer:
      "Vol.4 is a set of 10 flute-and-piano Christmas jazz tracks (28 minutes in total) themed on a cozy Christmas by the hearth. All 10 tracks can be downloaded as MP3 files from this page.",
  },
  {
    question: 'What is Vol.5 "Morning Circuit"?',
    answer:
      "Vol.5 is a set of 10 flute and Hammond organ trio soul jazz tracks (28 minutes in total) themed on the morning drive into the city. All 10 tracks can be downloaded as MP3 files from this page.",
  },
  {
    question: "Do I need to ask permission before using a track?",
    answer: "No. Use within the license terms above does not require permission or notification.",
  },
] as const;

const albumJsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicAlbum",
  name: "A Day in a Port Town (Vol.1)",
  byArtist: { "@type": "MusicGroup", name: "FLUTE & CO." },
  publisher: { "@type": "Organization", name: "Mika Spark Studio", url: "https://mikaspark.com/" },
  genre: ["Jazz", "Bossa Nova"],
  numTracks: tracks.length,
  url: "https://mikaspark.com/free-bgm/",
  license: "https://mikaspark.com/free-bgm/#license",
  track: tracks.map((track, index) => ({
    "@type": "MusicRecording",
    position: index + 1,
    name: track.title,
  })),
};

const albumJsonLdVol2 = {
  "@context": "https://schema.org",
  "@type": "MusicAlbum",
  name: "A Night at the Ballroom (Vol.2)",
  byArtist: { "@type": "MusicGroup", name: "FLUTE & CO." },
  publisher: { "@type": "Organization", name: "Mika Spark Studio", url: "https://mikaspark.com/" },
  genre: ["Jazz", "Swing"],
  numTracks: tracksVol2.length,
  url: "https://mikaspark.com/free-bgm/",
  license: "https://mikaspark.com/free-bgm/#license",
  track: tracksVol2.map((track, index) => ({
    "@type": "MusicRecording",
    position: index + 1,
    name: track.title,
  })),
};

const albumJsonLdVol3 = {
  "@context": "https://schema.org",
  "@type": "MusicAlbum",
  name: "The Velvet Hour (Vol.3)",
  byArtist: { "@type": "MusicGroup", name: "FLUTE & CO." },
  publisher: { "@type": "Organization", name: "Mika Spark Studio", url: "https://mikaspark.com/" },
  genre: ["Jazz", "Modal Jazz"],
  numTracks: tracksVol3.length,
  url: "https://mikaspark.com/free-bgm/",
  license: "https://mikaspark.com/free-bgm/#license",
  track: tracksVol3.map((track, index) => ({
    "@type": "MusicRecording",
    position: index + 1,
    name: track.title,
  })),
};

const albumJsonLdVol4 = {
  "@context": "https://schema.org",
  "@type": "MusicAlbum",
  name: "A Cozy Little Christmas (Vol.4)",
  byArtist: { "@type": "MusicGroup", name: "FLUTE & CO." },
  publisher: { "@type": "Organization", name: "Mika Spark Studio", url: "https://mikaspark.com/" },
  genre: ["Jazz", "Christmas Jazz"],
  numTracks: tracksVol4.length,
  url: "https://mikaspark.com/free-bgm/",
  license: "https://mikaspark.com/free-bgm/#license",
  track: tracksVol4.map((track, index) => ({
    "@type": "MusicRecording",
    position: index + 1,
    name: track.title,
  })),
};

const albumJsonLdVol5 = {
  "@context": "https://schema.org",
  "@type": "MusicAlbum",
  name: "Morning Circuit (Vol.5)",
  byArtist: { "@type": "MusicGroup", name: "FLUTE & CO." },
  publisher: { "@type": "Organization", name: "Mika Spark Studio", url: "https://mikaspark.com/" },
  genre: ["Jazz", "Soul Jazz"],
  numTracks: tracksVol5.length,
  url: "https://mikaspark.com/free-bgm/",
  license: "https://mikaspark.com/free-bgm/#license",
  track: tracksVol5.map((track, index) => ({
    "@type": "MusicRecording",
    position: index + 1,
    name: track.title,
  })),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function FreeBgmPage() {
  return (
    <div className={styles.page}>
      <JsonLd data={albumJsonLd} />
      <JsonLd data={albumJsonLdVol2} />
      <JsonLd data={albumJsonLdVol3} />
      <JsonLd data={albumJsonLdVol4} />
      <JsonLd data={albumJsonLdVol5} />
      <JsonLd data={faqJsonLd} />
      <header className={styles.topbar}>
        <p className={styles.brand}>FLUTE &amp; CO.</p>
        <a className={styles.topLink} href={YOUTUBE_URL} target="_blank" rel="noreferrer">
          YouTube
        </a>
      </header>

      <main className={styles.main}>
        <p className={styles.eyebrow}>Free BGM — no fees, credit only</p>
        <h1 className={styles.title}>Free Jazz Flute BGM</h1>
        <p className={styles.lead}>
          FLUTE &amp; CO. is a YouTube channel for jazz led by the flute — concert, alto and bass
          flutes paired with piano, guitar, vibraphone, harp and more, across styles, eras and
          moods. Every track is free to use as background music in your own videos, live streams
          and podcasts, including monetized content. All we ask is a credit line (see the license
          below).
        </p>
        <p className={styles.lead}>
          New here? Start with Vol. 1, press play, and let the flute keep you company.
        </p>

        <section className={styles.volume} aria-labelledby="vol1-heading">
          <div className={styles.volumeHead}>
            <img
              className={styles.cover}
              src="/brand/flute-and-co/vol1-cover.jpg"
              alt="Cover art for Vol. 1 — A Day in a Port Town (Before the Town Wakes)"
              width={720}
              height={720}
              loading="lazy"
            />
            <div className={styles.volumeHeadText}>
              <h2 id="vol1-heading" className={styles.volumeTitle}>
                Vol. 1 — A Day in a Port Town
              </h2>
              <p className={styles.volumeMeta}>Flute &amp; Piano · Jazz &amp; Bossa Nova · 10 tracks · MP3 320 kbps</p>
            </div>
            <a className={styles.zipButton} href={ZIP_URL}>
              Download all (ZIP, 66 MB)
            </a>
          </div>
          <p className={styles.volumeText}>
            A quiet day in a port town, told in flute and piano. Morning jazz for a slow walk,
            bossa nova for a sunny terrace, and a calm close under the cedar trees. For studying,
            working, reading, or simply doing nothing.
          </p>

          <ol className={styles.tracks}>
            {tracks.map((track, index) => (
              <li className={styles.track} key={track.file}>
                <span className={styles.trackNo}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.trackTitle}>{track.title}</span>
                <span className={styles.trackDuration}>{track.duration}</span>
                <audio
                  className={styles.player}
                  controls
                  preload="none"
                  src={`${DOWNLOAD_BASE}/${track.file}`}
                  aria-label={`Play ${track.title}`}
                />
                <a className={styles.trackDl} href={`${DOWNLOAD_BASE}/${track.file}`} download>
                  Download
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.volume} aria-labelledby="vol2-heading">
          <div className={styles.volumeHead}>
            <img
              className={styles.cover}
              src="/brand/flute-and-co/vol2-cover.jpg"
              alt="Cover art for Vol. 2 — A Night at the Ballroom (Opening Night)"
              width={720}
              height={720}
              loading="lazy"
            />
            <div className={styles.volumeHeadText}>
              <h2 id="vol2-heading" className={styles.volumeTitle}>
                Vol. 2 — A Night at the Ballroom
              </h2>
              <p className={styles.volumeMeta}>Flute &amp; Big Band · Swing Jazz · 11 tracks · MP3 320 kbps</p>
            </div>
            <a className={styles.zipButton} href={ZIP_URL_V2}>
              Download all (ZIP, 76 MB)
            </a>
          </div>
          <p className={styles.volumeText}>
            One night at the ballroom, with the flute out front of a full big band. Hot swing to
            open the night, a moonlit ballad, a mambo at the marina, quiet city-morning pieces,
            and a shout-chorus finale. For working, studying, or whenever the room needs energy.
          </p>

          <ol className={styles.tracks}>
            {tracksVol2.map((track, index) => (
              <li className={styles.track} key={track.file}>
                <span className={styles.trackNo}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.trackTitle}>{track.title}</span>
                <span className={styles.trackDuration}>{track.duration}</span>
                <audio
                  className={styles.player}
                  controls
                  preload="none"
                  src={`${DOWNLOAD_BASE_V2}/${track.file}`}
                  aria-label={`Play ${track.title}`}
                />
                <a className={styles.trackDl} href={`${DOWNLOAD_BASE_V2}/${track.file}`} download>
                  Download
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.volume} aria-labelledby="vol3-heading">
          <div className={styles.volumeHead}>
            <img
              className={styles.cover}
              src="/brand/flute-and-co/vol3-cover.jpg"
              alt="Cover art for Vol. 3 — The Velvet Hour (Low Tide at Midnight)"
              width={720}
              height={720}
              loading="lazy"
            />
            <div className={styles.volumeHeadText}>
              <h2 id="vol3-heading" className={styles.volumeTitle}>
                Vol. 3 — The Velvet Hour
              </h2>
              <p className={styles.volumeMeta}>Alto Flute &amp; Vibraphone · Modal Jazz · 10 tracks · MP3 320 kbps</p>
            </div>
            <a className={styles.zipButton} href={ZIP_URL_V3}>
              Download all (ZIP, 64 MB)
            </a>
          </div>
          <p className={styles.volumeText}>
            The velvet hour: an alto flute in its low, dark register, wrapped in the slow tremolo
            of a vibraphone. Ten slow modal pieces for reading, deep focus, and the last quiet
            hours of the night.
          </p>

          <ol className={styles.tracks}>
            {tracksVol3.map((track, index) => (
              <li className={styles.track} key={track.file}>
                <span className={styles.trackNo}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.trackTitle}>{track.title}</span>
                <span className={styles.trackDuration}>{track.duration}</span>
                <audio
                  className={styles.player}
                  controls
                  preload="none"
                  src={`${DOWNLOAD_BASE_V3}/${track.file}`}
                  aria-label={`Play ${track.title}`}
                />
                <a className={styles.trackDl} href={`${DOWNLOAD_BASE_V3}/${track.file}`} download>
                  Download
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.volume} aria-labelledby="vol4-heading">
          <div className={styles.volumeHead}>
            <img
              className={styles.cover}
              src="/brand/flute-and-co/vol4-cover.jpg"
              alt="Cover art for Vol. 4 — A Cozy Little Christmas (Mistletoe Walk)"
              width={720}
              height={720}
              loading="lazy"
            />
            <div className={styles.volumeHeadText}>
              <h2 id="vol4-heading" className={styles.volumeTitle}>
                Vol. 4 — A Cozy Little Christmas
              </h2>
              <p className={styles.volumeMeta}>Flute &amp; Piano · Christmas Jazz · 10 tracks · MP3 320 kbps</p>
            </div>
            <a className={styles.zipButton} href={ZIP_URL_V4}>
              Download all (ZIP, 64 MB)
            </a>
          </div>
          <p className={styles.volumeText}>
            A cozy little Christmas: a concert flute singing over a classic piano trio —
            swinging piano, walking double bass, brushed drums, and sleigh bells tucked into
            the corners. Ten original Christmas jazz pieces for holiday evenings, family
            dinners, and slow nights by the fire.
          </p>

          <ol className={styles.tracks}>
            {tracksVol4.map((track, index) => (
              <li className={styles.track} key={track.file}>
                <span className={styles.trackNo}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.trackTitle}>{track.title}</span>
                <span className={styles.trackDuration}>{track.duration}</span>
                <audio
                  className={styles.player}
                  controls
                  preload="none"
                  src={`${DOWNLOAD_BASE_V4}/${track.file}`}
                  aria-label={`Play ${track.title}`}
                />
                <a className={styles.trackDl} href={`${DOWNLOAD_BASE_V4}/${track.file}`} download>
                  Download
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.volume} aria-labelledby="vol5-heading">
          <div className={styles.volumeHead}>
            <img
              className={styles.cover}
              src="/brand/flute-and-co/vol5-cover.jpg"
              alt="Cover art for Vol. 5 — Morning Circuit (Morning on the Boulevard)"
              width={720}
              height={720}
              loading="lazy"
            />
            <div className={styles.volumeHeadText}>
              <h2 id="vol5-heading" className={styles.volumeTitle}>
                Vol. 5 — Morning Circuit
              </h2>
              <p className={styles.volumeMeta}>Flute &amp; Organ Trio · Soul Jazz · 10 tracks · MP3 320 kbps</p>
            </div>
            <a className={styles.zipButton} href={ZIP_URL_V5}>
              Download all (ZIP, 65 MB)
            </a>
          </div>
          <p className={styles.volumeText}>
            Morning Circuit: a concert flute riding over a Hammond organ trio — swirling Leslie
            chords, deep bass pedals, and a crisp backbeat. Ten original soul jazz pieces for
            the morning drive, the first coffee, and getting work moving.
          </p>

          <ol className={styles.tracks}>
            {tracksVol5.map((track, index) => (
              <li className={styles.track} key={track.file}>
                <span className={styles.trackNo}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.trackTitle}>{track.title}</span>
                <span className={styles.trackDuration}>{track.duration}</span>
                <audio
                  className={styles.player}
                  controls
                  preload="none"
                  src={`${DOWNLOAD_BASE_V5}/${track.file}`}
                  aria-label={`Play ${track.title}`}
                />
                <a className={styles.trackDl} href={`${DOWNLOAD_BASE_V5}/${track.file}`} download>
                  Download
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.license} id="license" aria-labelledby="license-heading">
          <h2 id="license-heading" className={styles.sectionTitle}>
            License — how you can use this music
          </h2>
          <p>
            Free BGM: You can use these tracks as background music in your own videos, live
            streams, and podcasts — including monetized content — free of charge, with credit.
            Trimming or fading a track to fit your video is fine.
          </p>
          <div className={styles.licenseGrid}>
            <div>
              <h3>You can</h3>
              <ul>
                <li>Use the tracks as background music in videos, live streams and podcasts</li>
                <li>Use them in monetized content, free of charge</li>
                <li>Trim or fade a track to fit your content</li>
              </ul>
            </div>
            <div>
              <h3>You must</h3>
              <ul>
                <li>Include the credit below in your description</li>
              </ul>
              <h3>You must not</h3>
              <ul>
                <li>Re-upload the tracks on their own, or as part of a music compilation</li>
                <li>Sell, redistribute, or sublicense the music itself</li>
                <li>Claim the music as your own work</li>
              </ul>
            </div>
          </div>
          <p className={styles.creditLabel}>Required credit (copy &amp; paste, with the track title filled in):</p>
          <pre className={styles.credit}>
            Music: &quot;[Track Title]&quot; by FLUTE &amp; CO. — https://www.youtube.com/@FluteAndCo
          </pre>
          <p className={styles.note}>
            These terms are FLUTE &amp; CO.&rsquo;s own license (not Creative Commons). Music
            composed with Google Gemini (Lyria); this page distributes AI-generated music,
            curated by a flute player.
          </p>
        </section>

        <section aria-labelledby="faq-heading">
          <h2 id="faq-heading" className={styles.sectionTitle}>
            Frequently asked questions
          </h2>
          {FAQ.map((item) => (
            <div className={styles.faqItem} key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby="about-heading">
          <h2 id="about-heading" className={styles.sectionTitle}>
            About FLUTE &amp; CO.
          </h2>
          <p className={styles.lead}>
            Jazz, led by the flute — in every combination. New sets for work, study and relaxing
            are published on YouTube. If the music found a place in your project, subscribing is
            the best way to say thanks.
          </p>
          <p>
            <a className={styles.ytButton} href={YOUTUBE_URL} target="_blank" rel="noreferrer">
              Visit the YouTube channel
            </a>
          </p>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>© FLUTE &amp; CO. / Mika Spark Studio</p>
        <p>
          <a href="/">Mika Spark Studio — home</a>
        </p>
      </footer>
    </div>
  );
}
