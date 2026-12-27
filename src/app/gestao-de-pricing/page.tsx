import type { Metadata } from "next";
import { CasePage } from "../_components/case";
import { case2 } from "@/data/cases/case2";

export const metadata: Metadata = {
  title: "Painel de Gestão de Pricing e Margens | Eduardo Ramalho",
  description: case2.summary,
  openGraph: {
    type: "article",
    locale: "pt_BR",
    siteName: "Eduardo Ramalho",
    title: "Painel de Gestão de Pricing e Margens | Eduardo Ramalho",
    description: case2.summary,
  },
};

export default function Page() {
  return <CasePage caseStudy={case2} />;
}
