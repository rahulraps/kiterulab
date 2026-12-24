import Link from "next/link";
import CubeAssembly from "./components/CubeAssembly";
import SoonShelf from "./components/SoonShelf";
import styles from "./home.module.css";

const PLAY = "/stories/ramayana";

export default function Home() {
  return (
    <div className={styles.page}>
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
            <h1>Old stories you can step inside.</h1>
            <p>
              Watch, listen and choose for yourself, in English or Hindi. Every story leaves you
              with one small thing to use in your own day.
            </p>
            <div className={styles.actions}>
              {/* The Ramayana is a static page, so it needs a full page load. */}
              <a href={PLAY} className={styles.primary}>
                Play the Ramayana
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
            <p>Phase one is ready. Sit in Ravana&apos;s place, ask for your boon, and find the one name he forgot.</p>
            <span className={styles.play}>Begin the story</span>
          </a>
        </div>

        <SoonShelf />
      </main>

      <footer className={styles.foot}>
        <span>© 2026 Kiteru Lab</span>
        <Link href="/stories">Stories</Link>
      </footer>
    </div>
  );
}
