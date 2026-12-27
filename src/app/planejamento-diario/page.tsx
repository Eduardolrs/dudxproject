import type { Metadata } from "next";
import { CasePage } from "../_components/case";
import { case1 } from "@/data/cases/case1";

export const metadata: Metadata = {
  title: "Planejamento Diário de Performance | Eduardo Ramalho",
  description: case1.summary,
  openGraph: {
    type: "article",
    locale: "pt_BR",
    siteName: "Eduardo Ramalho",
    title: "Planejamento Diário de Performance | Eduardo Ramalho",
    description: case1.summary,
  },
};

export default function Page() {
  return <CasePage caseStudy={case1} />;
}
