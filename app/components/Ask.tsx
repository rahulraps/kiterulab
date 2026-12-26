"use client";

import { useEffect, useState } from "react";
import { FEELINGS, IMG, part } from "../feelings";
import Wash from "./Wash";
import Header from "./Header";
import styles from "./Ask.module.css";

/** The home page question. It walks through the feelings once by itself, until someone chooses. */
export default function Ask() {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const now = FEELINGS[index];

  useEffect(() => {
    if (held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => {
      const next = (index + 1) % FEELINGS.length;
      setIndex(next);
      if (!next) setHeld(true);
    }, 4200);
    return () => clearTimeout(id);
  }, [index, held]);

  const hold = () => setHeld(true);

  return (
    <div className={styles.top}>
      <Wash index={now.wash} />
      <Header>
        { }
        <a href="/stories">Stories</a>
      </Header>
      <section className={styles.ask} onPointerEnter={hold} onFocus={hold}>
        <h1>Which story do you need today?</h1>
        <div className={styles.card}>
          <p>
            I want a story about <b>{now.key}</b>
          </p>
          <div className={styles.chips} role="group" aria-label="Choose a feeling">
            {FEELINGS.map((f, i) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={i === index}
                onClick={() => {
                  hold();
                  setIndex(i);
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
        {/* The Ramayana is a static page, so it needs a full page load. */}
        <a className={styles.answer} href={part(now.part)} aria-live={held ? "polite" : "off"}>
          <span className={styles.pictures} aria-hidden="true">
            {FEELINGS.map((f, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={f.key} src={`${IMG}/c${f.part}.jpg`} alt="" width={640} height={400} data-on={i === index || undefined} />
            ))}
          </span>
          <span className={styles.words}>
            <span>Ramayana, phase {now.part}</span>
            <b>{now.name}</b>
            <span>{now.note}</span>
          </span>
          <span className={styles.play}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7.5 4.5v15l12-7.5z" />
            </svg>
            <span>Play</span>
          </span>
        </a>
        <p className={styles.free}>Learn and play for free, in Hindi and English.</p>
      </section>
    </div>
  );
}
