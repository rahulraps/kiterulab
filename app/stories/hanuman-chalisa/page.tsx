import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import Footer from "../../components/Footer";
import { CHALISA, OG_CHALISA, SITE } from "../../site";
import Chalisa from "./Chalisa";
import { VERSES } from "./verses";
import styles from "./text.module.css";

const tiro = localFont({ src: "../../fonts/tiro-devanagari-hindi.woff2", display: "swap", variable: "--tiro" });

const title = "Hanuman Chalisa: Listen, Sing Along and Read With Meaning";
const description =
  "The whole Shri Hanuman Chalisa, free. Hanuman ji sits with you while each word lights up. Listen or read in Hindi and Roman letters, with the meaning of all 40 chaupais in English and Hindi.";

export const metadata: Metadata = {
  title: `${title} | Kiteru Lab`,
  description,
  alternates: { canonical: CHALISA },
  openGraph: { title, description, url: CHALISA, siteName: "Kiteru Lab", type: "website", images: [{ url: OG_CHALISA, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: [OG_CHALISA] },
};

const DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CreativeWork",
      "@id": `${SITE + CHALISA}#chalisa`,
      name: "Shri Hanuman Chalisa",
      alternateName: ["Hanuman Chalisa", "हनुमान चालीसा", "श्री हनुमान चालीसा"],
      author: { "@type": "Person", name: "Goswami Tulsidas" },
      inLanguage: ["awa", "hi", "en"],
      url: SITE + CHALISA,
      image: SITE + OG_CHALISA,
      isAccessibleForFree: true,
      description,
      publisher: { "@id": `${SITE}/#org` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Kiteru Lab", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Stories", item: `${SITE}/stories` },
        { "@type": "ListItem", position: 3, name: "Shri Hanuman Chalisa", item: SITE + CHALISA },
      ],
    },
  ],
};

export default function ChalisaPage() {
  return (
    <main className={`${styles.page} ${tiro.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DATA) }} />
      <Chalisa />
      <article className={styles.text} id="text">
        <h1>
          Shri Hanuman Chalisa <span lang="hi">श्री हनुमान चालीसा</span>
        </h1>
        <p>
          The Hanuman Chalisa is a prayer to Hanuman ji by Goswami Tulsidas: two dohas, forty chaupais and a closing doha. Here is every line in Hindi and Roman
          letters, with its meaning in English and Hindi.
        </p>
        <ol>
          {VERSES.map((v, i) => (
            <li key={v.hi[0]} id={v.n ? `chaupai-${v.n}` : i ? (i > 1 ? "closing-doha" : "doha-2") : "doha-1"}>
              <h2>{v.n ? `Chaupai ${v.n}` : i > 1 ? "Closing doha" : "Doha"}</h2>
              <p lang="hi">
                {v.hi[0]}
                <br />
                {v.hi[1]}
              </p>
              <p lang="hi-Latn">
                {v.ro[0]}
                <br />
                {v.ro[1]}
              </p>
              <p>{v.en}</p>
              <p lang="hi">{v.hm}</p>
            </li>
          ))}
        </ol>
        <section>
          <h2>Voices and credits</h2>
          <p>
            <a href="https://www.youtube.com/watch?v=letkfRNuEs0">Hanuman Chalisa</a>, sung by Vijay Soni, music arranged by Krishna Kanta Nandi (Pitu Nandi), JMD
            Rajasthani, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>.
          </p>
          <p>
            <a href="https://en.wikipedia.org/wiki/File:Shri_Hanuman_Chalisa_Harmony_Voices.ogg">Shri Hanuman Chalisa</a>, recited by Sandeep Khurana,{" "}
            <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.
          </p>
          <p>We changed only the loudness and the file format of these two recordings.</p>
          <p>
            <a href="https://www.youtube.com/watch?v=D8hF5uSP3u8">Hanuman Chalisa</a>, sung by Lata Mangeshkar, plays from T-Series Bhakti Sagar on YouTube.
          </p>
          <p>Hanuman ji&apos;s avatars and the two places were made with Google Gemini. The words are the traditional text.</p>
          <p>
            More to learn and play: <Link href="/stories">all the stories</Link> or <a href="/stories/ramayana">the Ramayana</a>.
          </p>
        </section>
      </article>
      <Footer />
    </main>
  );
}
