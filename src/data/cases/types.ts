import type { PortfolioImage } from "../portfolio";

/*
 * Textos aceitam uma marcação mínima:
 *   linha em branco  separa parágrafos
 *   "— " no início   item de lista
 *   **trecho**       negrito (nos títulos: destaque em azul)
 */

export type Figure = {
  images: PortfolioImage[];
  caption: string;
  /** "compact": imagem com 317px de altura. Sem isso, ocupa a largura toda. */
  size?: "compact";
  radius?: number;
  shadow?: boolean;
  /** Moldura com cantos de 20px. */
  rounded?: boolean;
  tone?: "sand";
};

export type Card = { label?: string; title?: string; body: string };

export type Block =
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string; heavy?: boolean }
  | { type: "text"; text: string }
  | { type: "note"; text: string }
  | { type: "disclaimer"; text: string }
  | { type: "callout"; text: string }
  | { type: "quote"; text: string; serif?: boolean }
  | { type: "divider" }
  | ({ type: "figure" } & Figure)
  | { type: "figureRow"; figures: Figure[] }
  | {
      type: "cards";
      variant: "numbered" | "panel" | "outline" | "solid";
      items: Card[];
    }
  | {
      type: "stats";
      items: { value: string; label: string; detail: string }[];
    }
  | { type: "matrix"; columns: { title: string; items: string[] }[] }
  | { type: "findings"; items: { icon: string; text: string }[] };

export type CaseStudy = {
  slug: string;
  title: string;
  /** Título alternativo para telas menores que 1200px. */
  phoneTitle?: string;
  /** Fonte do título em telas menores. O padrão é a serifada. */
  phoneTitleFont?: "display";
  summary: string;
  meta: { label: string; value: string }[];
  hero: { image?: PortfolioImage; prototype?: string; caption?: string };
  sections: { divider?: boolean; blocks: Block[] }[];
  closingDivider?: boolean;
};
