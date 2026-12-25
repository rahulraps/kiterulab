"use client";

import { useEffect, useRef } from "react";
import styles from "../home.module.css";

/** Loads the moving glass cube after the words are on screen, then fades it in. */
export default function GlassCube() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let gone = false;
    let scene: { stop(): void } | null = null;
    const fail = () => canvas.parentElement?.setAttribute("data-still", "");
    import("./glassWorlds.js")
      .then(({ mount }) => {
        if (gone) return;
        scene = mount(canvas, { onReady: () => (canvas.style.opacity = "1") });
        if (!scene) fail();
      })
      .catch(fail);
    return () => {
      gone = true;
      scene?.stop();
    };
  }, []);

  return (
    <div className={styles.cube} aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
