import type { Metadata } from "next";
import SoonShelf from "../components/SoonShelf";
import styles from "./stories.module.css";

export const metadata: Metadata = {
  title: "Kiteru Lab Stories",
  description:
    "The stories we grew up with, told with care in English and Hindi. Begin with the Ramayana.",
  openGraph: {
    title: "Kiteru Lab Stories",
    description: "The stories we grew up with, told with care.",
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
  ["Ravana's boon", "Why Lord Vishnu came to us as Shri Rama"],
  ["The prince and the bow", "Sage Vishvamitra, and Lord Shiva's bow at Mithila"],
  ["Two promises", "Manthara, Kaikeyi, and the night the crown was lost"],
  ["Into the forest", "A father's grief, and Bharata's devotion"],
  ["The golden deer", "Maricha's disguise, and how Mata Sita was taken"],
  ["Friends in exile", "Jatayu, Mata Shabari, Hanuman ji, and Vali's question"],
  ["The leap", "Hanuman ji remembers his strength and finds Mata Sita"],
  ["The bridge", "Vibhishana's choice, the ocean, and Nala's bridge"],
  ["The war of brothers", "Kumbhakarna, Indrajit, and the mountain of herbs"],
  ["The last arrow", "Shri Rama faces Ravana"],
  ["The return", "Mata Sita's courage, the Pushpaka, and the lamps"],
  ["What the city said", "Mata Sita, Lava and Kusha"],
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
          <a href="#soon" className={styles.glass}>
            Coming soon
          </a>
        </header>
        <div className={styles.heroText}>
          <h1>Kiteru Lab Stories</h1>
          <p>The stories we grew up with, told with care in English and Hindi.</p>
        </div>
      </section>

      <section className={styles.cards} aria-label="Stories">
        <a href={PLAY} className={`${styles.card} ${styles.ramayana}`}>
          <span className={styles.tag}>Begin now</span>
          <h2>Ramayana</h2>
          <p>Phase one: Ravana&apos;s boon, and the birth of Shri Rama. About three minutes.</p>
          <span className={styles.play}>
            Begin the story
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5.5 15.5 12 9 18.5" />
            </svg>
          </span>
        </a>
      </section>

      <SoonShelf />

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
