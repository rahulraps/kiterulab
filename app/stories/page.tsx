import type { Metadata } from "next";
import styles from "./stories.module.css";

export const metadata: Metadata = {
  title: "Kiteru Lab Stories",
  description:
    "Old stories you can play. Start with the Ramayana, narrated in English and Hindi.",
  openGraph: {
    title: "Kiteru Lab Stories",
    description: "Old stories you can play. Start with the Ramayana.",
    images: ["/stories/ramayana/img/flat_lanka.jpg"],
  },
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000",
  ),
};

const PLAY = "/stories/ramayana";

const PHASES = [
  ["The loophole", "Ravana's boon, and why Rama had to be human"],
  ["The boy and the bow", "Vishvamitra, Tataka, and Shiva's bow at Mithila"],
  ["Two promises", "Manthara, Kaikeyi, and the night the crown was lost"],
  ["Into the forest", "The river, a father's death, and Bharata's sandals"],
  ["The golden deer", "Shurpanakha, Maricha, and the abduction"],
  ["Friends in exile", "Jatayu, Shabari, Hanuman, and the hard case of Vali"],
  ["The leap", "Hanuman remembers his strength and finds Sita"],
  ["The bridge", "Vibhishana's choice, the ocean, and Nala's bridge"],
  ["The war of brothers", "Kumbhakarna, Indrajit, and the mountain of herbs"],
  ["The last arrow", "Rama and Ravana, human against boon"],
  ["The return", "Sita's fire, the flying chariot, and the lamps"],
  ["What the city said", "Sita's exile, Lava and Kusha, and the earth"],
];

export default function StoriesPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <header className={styles.nav}>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className={styles.brand}>
            <svg width="28" height="28" viewBox="0 0 30 30" fill="none" aria-hidden="true">
              <rect x="1" y="1" width="28" height="28" rx="8" fill="#F97316" />
              <path d="M10 15L15 10L20 15L15 20Z" fill="#fff" opacity=".92" />
            </svg>
            Kiteru Lab
          </a>
          <a href="#phases" className={styles.glass}>
            All phases
          </a>
        </header>
        <div className={styles.heroText}>
          <h1>Kiteru Lab Stories</h1>
          <p>Old stories you can play, in English and Hindi.</p>
        </div>
      </section>

      <section className={styles.cards} aria-label="Stories">
        <a href={PLAY} className={`${styles.card} ${styles.ramayana}`}>
          <span className={styles.tag}>Play now</span>
          <h2>Ramayana</h2>
          <p>Phase one: The loophole. About three minutes, with a full voice cast.</p>
          <span className={styles.play}>
            Begin the story
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5.5 15.5 12 9 18.5" />
            </svg>
          </span>
        </a>
        <div className={`${styles.card} ${styles.next}`}>
          <span className={styles.tag}>Soon</span>
          <h2>Mahabharata</h2>
          <p>It comes after the Ramayana is complete.</p>
        </div>
      </section>

      <section className={styles.phases} id="phases">
        <h2>The Ramayana, in twelve phases</h2>
        <p className={styles.lead}>
          Each phase has one choice to make and one small thing to carry into your own day.
        </p>
        <ol className={styles.rail} tabIndex={0}>
          {PHASES.map(([name, note], i) => (
            <li key={name} className={i ? undefined : styles.ready}>
              <span className={styles.num}>{i + 1}</span>
              <span className={styles.state}>{i ? "Soon" : "Ready"}</span>
              <b>{i ? name : <a href={PLAY}>{name}</a>}</b>
              <span>{note}</span>
            </li>
          ))}
        </ol>
      </section>

      <footer className={styles.foot}>
        <p>
          Based on Valmiki&apos;s Ramayana, using M. N. Dutt&apos;s public-domain translation.
        </p>
        <p>© 2026 Kiteru Lab</p>
      </footer>
    </main>
  );
}
