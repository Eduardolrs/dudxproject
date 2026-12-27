"use client";

import { useEffect } from "react";

/** A animação de abertura roda só no primeiro carregamento do site. */
export function IntroGate() {
  useEffect(() => {
    const timer = setTimeout(() => {
      delete document.documentElement.dataset.intro;
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return null;
}
