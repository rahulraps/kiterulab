import Link from "next/link";
import { CHALISA } from "../site";
import styles from "./ChalisaCard.module.css";

const IMG = `${CHALISA}/img`;

export default function ChalisaCard() {
  return (
    <section className={styles.wrap} aria-labelledby="chalisa">
      <div className={styles.card}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.ghat} src={`${IMG}/ghat.webp`} alt="" width={1920} height={1080} loading="lazy" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.him} src={`${IMG}/hriday.webp`} alt="Hanuman ji, with Shri Rama and Mata Sita in his heart" width={908} height={1211} loading="lazy" />
        <div>
          <b lang="hi">श्री हनुमान चालीसा</b>
          <h2 id="chalisa">Shri Hanuman Chalisa</h2>
          <p>Sit with Hanuman ji. Hear all forty chaupais, sing along word by word, and read what each one means.</p>
          <Link href={CHALISA}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 4.5v15l12.5-7.5z" />
            </svg>
            Begin the Chalisa
          </Link>
        </div>
      </div>
    </section>
  );
}
