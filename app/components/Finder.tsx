"use client";

import { useState } from "react";
import { wash } from "../feelings";
import { CHOICES } from "./choices";
import Header from "./Header";
import header from "./Header.module.css";
import { Lock, SOON } from "./soon";
import Wash from "./Wash";
import styles from "./Finder.module.css";

export default function Finder() {
  const [index, setIndex] = useState(0);
  const now = CHOICES[index];
  return (
    <div className={styles.top}>
      <div className={styles.back}>
        <Wash index={now.wash} />
      </div>
      <Header>
        <a href="#soon" className={header.capsule}>
          Coming soon
          <Lock />
        </a>
      </Header>
      <div className={styles.body}>
        <h1>Choose your story.</h1>
        <div className={styles.chips} role="group" aria-label="Choose a story">
          {CHOICES.map((c, i) => (
            <button key={c.name} type="button" aria-pressed={i === index} data-locked={!c.open || undefined} aria-label={c.open ? undefined : `${c.name}, coming soon`} onClick={() => setIndex(i)}>
              {!c.open && <Lock />}
              {c.name}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {now.open ? (
            <a href={now.open.href} className={styles.card}>
              <span className={styles.pictures}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img key={now.name} src={now.open.img} alt="" width={1280} height={800} />
              </span>
              <span className={styles.words}>
                <b>{now.name}</b>
                <span>{now.note}</span>
                <i>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7.5 4.5v15l12-7.5z" />
                  </svg>
                  {now.open.go}
                </i>
              </span>
            </a>
          ) : (
            <div className={styles.card} data-locked>
              <span className={styles.pictures} style={{ backgroundImage: wash(now.wash) }}>
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  {SOON.find((s) => s.name === now.name)?.art}
                </svg>
              </span>
              <span className={styles.words}>
                <b>{now.name}</b>
                <span>{now.note}</span>
                <i>
                  <Lock />
                  Coming soon
                </i>
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
