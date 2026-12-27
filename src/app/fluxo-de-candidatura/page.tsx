import type { Metadata } from "next";
import { CasePage } from "../_components/case";
import { case4 } from "@/data/cases/case4";

export const metadata: Metadata = {
  title: "Otimização do Fluxo de Candidatura | Eduardo Ramalho",
  description: case4.summary,
  openGraph: {
    type: "article",
    locale: "pt_BR",
    siteName: "Eduardo Ramalho",
    title: "Otimização do Fluxo de Candidatura | Eduardo Ramalho",
    description: case4.summary,
  },
};

export default function Page() {
  return <CasePage caseStudy={case4} />;
}
