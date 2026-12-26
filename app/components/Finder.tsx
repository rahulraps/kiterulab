"use client";

import { useState } from "react";
import { FEELINGS, IMG, part } from "../feelings";
import Header from "./Header";
import Wash from "./Wash";
import styles from "./Finder.module.css";

const WHOLE = {
  label: "The whole story",
  over: "Play now",
  name: "Ramayana",
  note: "The whole story in twelve phases, from Ravana's boon to the lamps of Ayodhya. About half an hour.",
  go: "Play the story",
  href: "/stories/ramayana",
  img: `${IMG}/flat_ayodhya.jpg`,
  wash: 0,
};
const CHOICES = [
  WHOLE,
  ...FEELINGS.map((f) => ({
    label: f.label,
    over: `Ramayana, phase ${f.part}`,
    name: f.name,
    note: f.note,
    go: "Play this part",
    href: part(f.part),
    img: `${IMG}/c${f.part}.jpg`,
    wash: f.wash,
  })),
];

export default function Finder() {
  const [index, setIndex] = useState(0);
  const now = CHOICES[index];
  return (
    <div className={styles.top}>
      <div className={styles.back}>
        <Wash index={now.wash} />
      </div>
      <Header>
        <a href="#soon">Coming soon</a>
      </Header>
      <div className={styles.body}>
        <h1>Find the story you need.</h1>
        <div className={styles.chips} role="group" aria-label="Choose what you need">
          {CHOICES.map((c, i) => (
            <button key={c.label} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
              {c.label}
            </button>
          ))}
        </div>
        <a href={now.href} className={styles.card} aria-live="polite">
          <span className={styles.pictures} aria-hidden="true">
            {CHOICES.map((c, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={c.label} src={c.img} alt="" width={1280} height={800} data-on={i === index || undefined} />
            ))}
          </span>
          <span className={styles.words}>
            <span>{now.over}</span>
            <b>{now.name}</b>
            <span>{now.note}</span>
            <i>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.5 4.5v15l12-7.5z" />
              </svg>
              {now.go}
            </i>
          </span>
        </a>
      </div>
    </div>
  );
}
