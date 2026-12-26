"use client";

import { useState } from "react";
import { FEELINGS, part, wash } from "../feelings";
import { CHOICES } from "./choices";
import Header, { StoriesCapsule } from "./Header";
import { Lock, SOON } from "./soon";
import Wash from "./Wash";
import styles from "./Ask.module.css";

/** The home page question: choose a story by its name. The ones still being made are shown locked. */
export default function Ask() {
  const [index, setIndex] = useState(0);
  const now = CHOICES[index];
  const words = (
    <span className={styles.words}>
      {!now.open && <span>Coming soon</span>}
      <b>{now.name}</b>
      <span>{now.note}</span>
    </span>
  );

  return (
    <div className={styles.top}>
      <Wash index={now.wash} />
      <Header>
        <StoriesCapsule />
      </Header>
      <section className={styles.ask}>
        <h1>Which story do you need today?</h1>
        <div className={styles.card}>
          <div className={styles.chips} role="group" aria-label="Choose a story">
            {CHOICES.map((c, i) => (
              <button key={c.name} type="button" aria-pressed={i === index} data-locked={!c.open || undefined} onClick={() => setIndex(i)}>
                {!c.open && <Lock />}
                {c.name}
                {!c.open && <span className={styles.hidden}>, coming soon</span>}
              </button>
            ))}
          </div>
          {index === 0 && (
            <>
              <p id="about">I want a story about</p>
              <ul className={styles.about} aria-labelledby="about">
                {FEELINGS.map((f) => (
                  <li key={f.key}>
                    {/* The Ramayana is a static page, so it needs a full page load. */}
                    <a href={part(f.part)}>{f.label}</a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <div aria-live="polite" className={styles.live}>
          {now.open ? (
            <a className={styles.answer} href={now.open.href}>
              <span className={styles.pictures}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img key={now.name} src={now.open.img} alt="" width={1280} height={800} />
              </span>
              {words}
              <span className={styles.play}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.5 4.5v15l12-7.5z" />
                </svg>
                <span>{now.open.go}</span>
              </span>
            </a>
          ) : (
            <div className={styles.answer} data-locked>
              <span className={styles.pictures} style={{ backgroundImage: wash(now.wash) }}>
                <svg key={now.name} viewBox="0 0 120 120" aria-hidden="true">
                  {SOON.find((s) => s.name === now.name)?.art}
                </svg>
              </span>
              {words}
              <span className={styles.play}>
                <Lock />
                <span>Locked for now</span>
              </span>
            </div>
          )}
        </div>
        <p className={styles.free}>Learn and play for free, in Hindi and English.</p>
      </section>
    </div>
  );
}
