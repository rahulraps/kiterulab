import { wash } from "../feelings";
import { Lock, SOON } from "./soon";
import styles from "./SoonShelf.module.css";

export default function SoonShelf() {
  return (
    <section className={styles.shelf} id="soon" aria-labelledby="soon-title">
      <h2 id="soon-title">Coming soon</h2>
      <ul>
        {SOON.map((s) => (
          <li key={s.name} style={{ backgroundImage: wash(s.wash) }}>
            <span className={styles.lock}>
              <Lock />
            </span>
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
