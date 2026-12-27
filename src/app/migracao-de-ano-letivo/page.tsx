import type { Metadata } from "next";
import { CasePage } from "../_components/case";
import { case5 } from "@/data/cases/case5";

export const metadata: Metadata = {
  title: "Migração de Ano Letivo | Eduardo Ramalho",
  description: case5.summary,
  openGraph: {
    type: "article",
    locale: "pt_BR",
    siteName: "Eduardo Ramalho",
    title: "Migração de Ano Letivo | Eduardo Ramalho",
    description: case5.summary,
  },
};

export default function Page() {
  return <CasePage caseStudy={case5} />;
}
