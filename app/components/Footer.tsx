import Link from "next/link";
import { KAHANI, STORY } from "../site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.foot}>
      <p>Our Ramayana is based on Valmiki&apos;s Ramayana, using M. N. Dutt&apos;s public-domain translation.</p>
      <nav aria-label="More">
        <span>© 2026 Kiteru Lab</span>
        <Link href={STORY}>Ramayana story in English</Link>
        <Link href={KAHANI} lang="hi">
          रामायण की कहानी
        </Link>
        <Link href="/stories">Stories</Link>
      </nav>
    </footer>
  );
}
