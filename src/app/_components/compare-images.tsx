"use client";

import Image from "next/image";
import { useState, type CSSProperties, type PointerEvent } from "react";
import type { PortfolioImage } from "@/data/portfolio";
import styles from "./compare-images.module.css";

/** Antes e depois sobrepostos, com uma divisória que se arrasta. */
export function CompareImages({
  before,
  after,
}: {
  before: PortfolioImage;
  after: PortfolioImage;
}) {
  const [position, setPosition] = useState(50);

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const ratio = ((event.clientX - box.left) / box.width) * 100;
    setPosition(Math.round(Math.min(Math.max(ratio, 0), 100)));
  };

  return (
    <div className={styles.compare}>
      <div className={styles.labels} aria-hidden="true">
        <span>Antes</span>
        <span>Depois</span>
      </div>
      <div
        className={styles.stage}
        style={{ "--position": `${position}%` } as CSSProperties}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          follow(event);
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId))
            follow(event);
        }}
      >
        {[before, after].map((image, i) => (
          <Image
            className={i ? styles.after : undefined}
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            quality={85}
            sizes="596px"
            draggable={false}
          />
        ))}
        <input
          className={styles.range}
          type="range"
          min={0}
          max={100}
          step={5}
          value={position}
          aria-label="Comparar antes e depois"
          aria-valuetext={`${position}% antes, ${100 - position}% depois`}
          onChange={(event) => setPosition(Number(event.target.value))}
        />
        <div className={styles.divider} aria-hidden="true">
          <span className={styles.handle}>
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}
