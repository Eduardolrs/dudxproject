"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./mobile-menu.module.css";

/** Menu do celular: o botão abre um painel que entra pela direita. */
export function MobileMenu({ children }: { children: ReactNode }) {
  const panel = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => panel.current?.close();

  // Ao girar o aparelho ou alargar a janela, o menu normal volta a aparecer.
  useEffect(() => {
    const wide = matchMedia("(min-width: 700px)");
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <div className={styles.menu}>
      <button
        className={styles.toggle}
        type="button"
        aria-label="Abrir menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          panel.current?.showModal();
          setOpen(true);
        }}
      >
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>

      <dialog
        className={styles.panel}
        ref={panel}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          const target = event.target as Element;
          // Fecha ao tocar fora do painel ou ao escolher um link.
          if (target === event.currentTarget || target.closest("a")) close();
        }}
      >
        <div className={styles.content}>
          <button
            className={styles.toggle}
            type="button"
            aria-label="Fechar menu"
            onClick={close}
          >
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
          <div className={styles.links}>{children}</div>
        </div>
      </dialog>
    </div>
  );
}
