"use client";

/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import { useRef, useState } from "react";
import type { PortfolioImage } from "@/data/portfolio";
import { track } from "@/lib/analytics";
import styles from "./zoom-image.module.css";

/** Imagem que abre em tela cheia. Lá, um clique alterna entre caber na tela e ampliar. */
export function ZoomImage({
  image,
  radius,
  shadow,
}: {
  image: PortfolioImage;
  radius?: number;
  shadow?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const show = () => {
    setZoomed(false);
    setOpen(true);
    dialog.current?.showModal();
    track("Ampliou imagem", { imagem: image.src.split("/").pop() ?? "" });
  };

  return (
    <>
      <button className={styles.trigger} type="button" onClick={show}>
        <Image
          className={shadow ? styles.shadow : undefined}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          quality={85}
          sizes="(max-width: 699px) 100vw, 743px"
          style={{ borderRadius: radius }}
        />
        <span className={styles.hint}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
          </svg>
          <span className={styles.srOnly}>Ampliar imagem</span>
        </span>
      </button>

      <dialog
        className={styles.dialog}
        ref={dialog}
        aria-label="Imagem ampliada"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        {open && (
          <>
            <div
              className={styles.stage}
              onClick={(event) => {
                if (event.target === event.currentTarget)
                  dialog.current?.close();
              }}
            >
              <button
                className={zoomed ? styles.zoomed : styles.fit}
                type="button"
                aria-label={zoomed ? "Ajustar à tela" : "Aproximar"}
                onClick={() => setZoomed(!zoomed)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                />
              </button>
            </div>
            <button
              className={styles.close}
              type="button"
              onClick={() => dialog.current?.close()}
            >
              Fechar
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
