"use client";

import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics";
import styles from "./case.module.css";

/** Barra no topo da tela que acompanha a leitura do case. */
export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    // Só conta a leitura de quem passou pelo começo da página.
    let started = false;
    let finished = false;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const total = root.scrollHeight - root.clientHeight;
      const ratio = total > 0 ? Math.min(root.scrollTop / total, 1) : 0;
      if (ratio < 0.5) started = true;
      if (ratio >= 0.85 && started && !finished) {
        finished = true;
        track("Leu até o fim");
      }
      if (bar.current) bar.current.style.transform = `scaleX(${ratio})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  return <div className={styles.progress} ref={bar} aria-hidden="true" />;
}
