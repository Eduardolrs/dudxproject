import { CasePage } from "../_components/portfolio";
import { caseStudies } from "@/data/portfolio";

export default function Page() {
  return <CasePage caseStudy={caseStudies.case1} />;
}
