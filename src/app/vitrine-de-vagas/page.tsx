import type { Metadata } from "next";
import { CasePage } from "../_components/case";
import { case3 } from "@/data/cases/case3";

export const metadata: Metadata = {
  title: "Redesign da Vitrine de Vagas | Eduardo Ramalho",
  description: case3.summary,
  openGraph: {
    type: "article",
    locale: "pt_BR",
    siteName: "Eduardo Ramalho",
    title: "Redesign da Vitrine de Vagas | Eduardo Ramalho",
    description: case3.summary,
  },
};

export default function Page() {
  return <CasePage caseStudy={case3} />;
}
