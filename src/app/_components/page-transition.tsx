/// <reference types="react/canary" />
import { ViewTransition, type ReactNode } from "react";

/*
 * Transição entre páginas. As animações ficam em globals.css.
 * Em navegadores sem suporte, a troca de página acontece sem animação.
 */

/** A página antiga some e a nova aparece. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}

/** A capa clicada vira a imagem principal do projeto. */
export function CoverTransition({
  slug,
  children,
}: {
  slug: string;
  children: ReactNode;
}) {
  return (
    <ViewTransition name={`capa-${slug}`} share="cover" default="none">
      {children}
    </ViewTransition>
  );
}
