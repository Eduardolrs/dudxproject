"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { ProjectCover as Cover } from "@/data/portfolio";
import styles from "./home.module.css";

/**
 * Capa em retícula azul que revela a imagem original.
 * Com mouse, a cor aparece no hover (home.module.css). Em telas de toque,
 * aparece enquanto o meio da capa está na faixa central da tela.
 */
export function ProjectCover({ color, halftone, alt, width, height }: Cover) {
  const cover = useRef<HTMLDivElement>(null);
  const middle = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const touch = matchMedia("(hover: none)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        cover.current?.toggleAttribute("data-color", entry.isIntersecting);
      },
      // Faixa central: 36% da altura da tela.
      { rootMargin: "-32% 0px -32% 0px" },
    );
    const update = () => {
      observer.disconnect();
      if (touch.matches && middle.current) observer.observe(middle.current);
      else cover.current?.removeAttribute("data-color");
    };
    update();
    touch.addEventListener("change", update);
    return () => {
      observer.disconnect();
      touch.removeEventListener("change", update);
    };
  }, []);

  return (
    <div
      className={styles.cover}
      ref={cover}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <Image
        src={color}
        alt=""
        width={width}
        height={height}
        quality={85}
        sizes="(max-width: 999px) 100vw, 468px"
      />
      {/* Sem otimização: redimensionar a retícula deforma os pontos. */}
      <Image
        className={styles.halftone}
        src={halftone}
        alt={alt}
        width={width}
        height={height}
        unoptimized
      />
      <span className={styles.middle} ref={middle} aria-hidden="true" />
      <span className={styles.cta} aria-hidden="true">
        Ver projeto →
      </span>
    </div>
  );
}
