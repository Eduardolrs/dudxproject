"use client";

import Script from "next/script";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

/**
 * Métricas de acesso (Umami, sem cookies).
 *
 * Links com data-track="Nome" viram eventos. Não use data-umami-event: em links
 * internos ele recarrega a página e desfaz a transição entre páginas.
 *
 * Para não contar as próprias visitas, abra o site uma vez, em cada navegador,
 * com ?ignorar-visitas=1 no endereço (?ignorar-visitas=0 volta a contar).
 */
export function Analytics() {
  useEffect(() => {
    const choice = new URLSearchParams(location.search).get("ignorar-visitas");
    try {
      if (choice === "1") localStorage.setItem("umami.disabled", "1");
      if (choice === "0") localStorage.removeItem("umami.disabled");
    } catch {
      // Navegador sem armazenamento: a visita é contada normalmente.
    }

    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLElement>("[data-track]");
      if (!link?.dataset.track) return;
      const place = link.dataset.trackPlace;
      track(link.dataset.track, place ? { local: place } : undefined);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id="0a730c86-8e9f-4937-87b8-fab166f4302b"
      // Só conta no site publicado: previews e testes ficam de fora.
      data-domains="eduramalho.com,www.eduramalho.com"
      data-exclude-hash="true"
    />
  );
}
