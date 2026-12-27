declare global {
  interface Window {
    umami?: { track: (name: string, data?: Record<string, string>) => void };
  }
}

/** Registra um evento no Umami. Não faz nada fora do site publicado. */
export function track(name: string, data?: Record<string, string>) {
  window.umami?.track(name, data);
}
