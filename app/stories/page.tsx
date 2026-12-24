import type { CSSProperties } from "react";
import type { Metadata } from "next";
import SoonShelf from "../components/SoonShelf";
import { KAHANI, OG, PLAY, STORY } from "../site";
import styles from "./stories.module.css";

const title = "Kiteru Lab Stories: Ramayana in Hindi and English";
const description =
  "The stories we grew up with, told with care. Play or read the whole Ramayana in twelve parts, in Hindi and English. Mahabharata and Hanuman Chalisa are coming.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/stories" },
  openGraph: { title, description, url: "/stories", images: [{ url: OG, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: [OG] },
};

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
          <p>The whole story in twelve phases, from Ravana&apos;s boon to the lamps of Ayodhya. About half an hour.</p>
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
          Begin at the beginning, or open any phase. Each one asks you to choose, and gives you one small thing to carry into your own day.
        </p>
        <ol className={styles.rail} tabIndex={0}>
          {PHASES.map(([name, note], i) => (
            <li
              key={name}
              className={styles.ready}
              style={{ "--im": `url(/stories/ramayana/img/c${i + 1}.jpg)` } as CSSProperties}
            >
              <span className={styles.num}>{i + 1}</span>
              <b>
                <a href={i ? `${PLAY}#phase-${i + 1}` : PLAY}>{name}</a>
              </b>
              <span>{note}</span>
            </li>
          ))}
        </ol>
        <p className={styles.read}>
          Prefer to read? <a href={STORY}>Read the Ramayana story in English</a> or{" "}
          <a href={KAHANI} lang="hi">रामायण की कहानी हिंदी में पढ़िए</a>.
        </p>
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
