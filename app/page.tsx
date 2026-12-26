import type { Metadata } from "next";
import { ABOUT, OG_HOME, SITE, TITLE } from "./site";
import { FEELINGS, IMG, part, wash } from "./feelings";
import Ask from "./components/Ask";
import ChalisaCard from "./components/ChalisaCard";
import Footer from "./components/Footer";
import SoonShelf from "./components/SoonShelf";
import styles from "./home.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: ABOUT,
    url: "/",
    siteName: "Kiteru Lab",
    type: "website",
    images: [{ url: OG_HOME, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: ABOUT, images: [OG_HOME] },
};

const DATA = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE}/#org`, name: "Kiteru Lab", url: `${SITE}/`, logo: `${SITE}/icon.png`, description: ABOUT },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#site`,
      name: "Kiteru Lab",
      alternateName: ["KiteruLab", "kiterulab.com"],
      url: `${SITE}/`,
      description: ABOUT,
      inLanguage: ["en", "hi"],
      publisher: { "@id": `${SITE}/#org` },
    },
  ],
};

export default function Home() {
  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DATA) }} />
      <Ask />
      <section className={styles.feelings} aria-labelledby="feelings">
        <h2 id="feelings">Every feeling has a story.</h2>
        <ul>
          {FEELINGS.map((f) => (
            <li key={f.key} style={{ backgroundImage: wash(f.wash) }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${IMG}/c${f.part}.jpg`} alt="" width={640} height={400} loading="lazy" />
              <div>
                <h3>{f.label}</h3>
                <a href={part(f.part)}>{f.name}</a>
                <p>{f.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <ChalisaCard />
      <SoonShelf />
      <Footer />
    </main>
  );
}
