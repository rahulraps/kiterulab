import type { Metadata } from "next";
import { ABOUT, OG_HOME, PLAY, SITE, TITLE } from "./site";
import Link from "next/link";
import GlassCube from "./components/GlassCube";
import SoonShelf from "./components/SoonShelf";
import { Mark, Wordmark } from "./components/Logo";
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
    {
      "@type": "Organization",
      "@id": `${SITE}/#org`,
      name: "Kiteru Lab",
      url: `${SITE}/`,
      logo: `${SITE}/icon.png`,
      description: ABOUT,
    },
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
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DATA) }} />

      <main>
        <div className={styles.sky}>
          <GlassCube />
          <header className={styles.nav}>
            <Link href="/" className={styles.brand}>
              <Mark size={34} />
              <Wordmark height={19} />
            </Link>
            <Link href="/stories" className={styles.navLink}>
              Stories
            </Link>
          </header>
          <section className={styles.hero}>
            <div>
              <h1>Step inside the stories we grew up with.</h1>
              <p>
                Learn and play for free, in English and Hindi. Listen, make your choices, and carry one small lesson
                into your own day.
              </p>
              <div className={styles.actions}>
                <Link href="/stories" className={styles.primary}>
                  Explore the stories
                </Link>
                {/* The Ramayana is a static page, so it needs a full page load. */}
                <a href={PLAY} className={styles.secondary}>
                  Begin with the Ramayana
                </a>
              </div>
            </div>
          </section>
        </div>

        <div className={styles.feature}>
          <a href={PLAY} className={styles.ramayana}>
            <h2>Ramayana</h2>
            <p>The whole story in twelve phases, from Ravana&apos;s boon to the lamps of Ayodhya.</p>
            <span className={styles.play}>Begin the story</span>
          </a>
        </div>

        <SoonShelf />
      </main>

      <footer className={styles.foot}>
        <span>© 2026 Kiteru Lab</span>
        <Link href="/stories/ramayana/story">Ramayana story in English</Link>
        <Link href="/stories/ramayana/kahani" lang="hi">
          रामायण की कहानी
        </Link>
        <Link href="/stories">Stories</Link>
      </footer>
    </div>
  );
}
