import Link from "next/link";
import type { ReactNode } from "react";
import { Mark, Wordmark } from "./Logo";
import styles from "./Header.module.css";

export default function Header({ children }: { children: ReactNode }) {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brand}>
        <Mark size={36} />
        <Wordmark height={19} />
      </Link>
      {children}
    </header>
  );
}

/** The glossy capsule at the top right. */
export function StoriesCapsule() {
  return (
    <Link href="/stories" className={styles.capsule}>
      Stories
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="7" height="7" rx="2" />
        <rect x="13" y="4" width="7" height="7" rx="2" />
        <rect x="4" y="13" width="7" height="7" rx="2" />
        <rect x="13" y="13" width="7" height="7" rx="2" />
      </svg>
    </Link>
  );
}
