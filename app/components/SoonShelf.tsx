import type { ReactNode } from "react";
import { wash } from "../feelings";
import styles from "./SoonShelf.module.css";

const spokes = Array.from({ length: 16 }, (_, i) => i * 22.5);

/* One line drawing per story, all on a 120 x 120 grid. */
const STORIES: { name: string; hindi: string; note: string; wash: number; gives: string; art: ReactNode }[] = [
  {
    name: "Mahabharata",
    hindi: "महाभारत",
    note: "Dharma in the hardest hour, and Shri Krishna's words to Arjuna.",
    wash: 0,
    gives: "doing what is right",
    art: (
      <>
        <circle cx="60" cy="60" r="50" />
        <circle cx="60" cy="60" r="42" />
        <circle cx="60" cy="60" r="11" />
        {spokes.map((a) => (
          <path key={a} d="M60 49V18" transform={`rotate(${a} 60 60)`} />
        ))}
      </>
    ),
  },
  {
    name: "Shri Hanuman Chalisa",
    hindi: "श्री हनुमान चालीसा",
    note: "The forty verses of Goswami Tulsidas, to hear and understand line by line.",
    wash: 4,
    gives: "strength",
    art: (
      <>
        <circle cx="80" cy="40" r="25" />
        <path d="M80 15c-12 14-12 36 0 50M80 15c12 14 12 36 0 50M57 31c14 7 32 7 46 0M57 49c14-7 32-7 46 0M80 15V7M75 7h10" />
        <path d="M59 53l8 8M55 57l8 8-5 5-8-8zM52 65 20 97M58 71l-32 32M18 95l10 10-7 7-10-10z" />
      </>
    ),
  },
  {
    name: "Shri Krishna",
    hindi: "श्री कृष्ण",
    note: "His childhood in Vrindavan, his flute, and Govardhan.",
    wash: 3,
    gives: "joy",
    art: (
      <>
        <path d="M22 104 98 28M29 110l76-76M22 104c-2 5 2 9 7 6M98 28c5-3 10 2 7 6" />
        <path d="M44 82l7 7M53 73l7 7M62 64l7 7M71 55l7 7" />
        <path d="M40 60C18 42 18 20 30 8c18 8 24 30 10 52z" />
        <ellipse cx="33" cy="30" rx="7" ry="10" transform="rotate(-12 33 30)" />
        <circle cx="33" cy="31" r="3" />
      </>
    ),
  },
  {
    name: "Panchatantra",
    hindi: "पंचतंत्र",
    note: "Vishnu Sharma's wise tales about friendship and good sense.",
    wash: 1,
    gives: "good sense",
    art: (
      <>
        <path d="M18 78c10-34 40-46 66-34l20-6-12 16c4 26-16 44-42 44H30l-16 10 4-30z" />
        <path d="M46 72c12-14 26-16 40-12-4 18-22 26-40 12zM52 98v12M64 97v13" />
        <circle cx="82" cy="50" r="2.5" />
      </>
    ),
  },
  {
    name: "Vikram and Betaal",
    hindi: "विक्रम और बेताल",
    note: "King Vikramaditya, and a question of justice every night.",
    wash: 2,
    gives: "justice",
    art: (
      <>
        <circle cx="84" cy="32" r="18" />
        <path d="M30 112c4-26 2-42-6-62M44 112c-2-24 2-44 16-60M36 72c-8-10-18-12-28-10M42 82c14-12 30-16 50-12M60 52c-2-12-10-22-22-28M24 50C20 36 14 28 6 24" />
        <path d="M74 72v14M74 86c-7 0-9 8-7 20 3-3 5-3 7 1 2-4 4-4 7-1 2-12 0-20-7-20z" />
      </>
    ),
  },
];

export default function SoonShelf() {
  return (
    <section className={styles.shelf} id="soon" aria-labelledby="soon-title">
      <h2 id="soon-title">Coming soon</h2>
      <ul>
        {STORIES.map((s) => (
          <li key={s.name} style={{ backgroundImage: wash(s.wash) }}>
            <span>For {s.gives}</span>
            <h3>{s.name}</h3>
            <b lang="hi">{s.hindi}</b>
            <p>{s.note}</p>
            <svg viewBox="0 0 120 120" aria-hidden="true">
              {s.art}
            </svg>
          </li>
        ))}
      </ul>
    </section>
  );
}
