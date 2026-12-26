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
    </Link>
  );
}
