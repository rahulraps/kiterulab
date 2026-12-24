import type { Metadata } from "next";
import { OG, PLAY, SITE } from "./site";
import Link from "next/link";
import CubeAssembly from "./components/CubeAssembly";
import SoonShelf from "./components/SoonShelf";
import styles from "./home.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { title: "Play the Ramayana Story Online, Free", description: "Narrated in Hindi and English. No download.", url: "/", images: [{ url: OG, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: [OG] },
};

const DATA = [
  { "@context": "https://schema.org", "@type": "Organization", name: "Kiteru Lab", url: SITE, logo: `${SITE}/icon.png` },
  { "@context": "https://schema.org", "@type": "WebSite", name: "Kiteru Lab", url: SITE, inLanguage: ["en", "hi"] },
];


export default function Home() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DATA) }} />
      <div className="dot-grid"></div>
      <header className={styles.nav}>
        <Link href="/" className={styles.brand}>
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="28" height="28" rx="8" fill="#F97316" />
            <path d="M10 15L15 10L20 15L15 20Z" fill="#fff" opacity=".92" />
          </svg>
          Kiteru Lab
        </Link>
        <Link href="/stories" className={styles.navLink}>
          Stories
        </Link>
      </header>

      <main>
        <section className={styles.hero}>
          <div>
            <h1>Step inside the stories we grew up with.</h1>
            <p>
              Told with care, in English and Hindi. Listen, take part, and carry one small lesson
              into your own day.
            </p>
            <div className={styles.actions}>
              {/* The Ramayana is a static page, so it needs a full page load. */}
              <a href={PLAY} className={styles.primary}>
                Begin the Ramayana
              </a>
              <Link href="/stories" className={styles.secondary}>
                See all stories
              </Link>
            </div>
          </div>
          <div className={styles.cube}>
            <CubeAssembly />
          </div>
        </section>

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
        <Link href="/stories/ramayana/kahani" lang="hi">रामायण की कहानी</Link>
        <Link href="/stories">Stories</Link>
      </footer>
    </div>
  );
}
