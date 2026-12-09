import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { WorkGrid } from "@/components/work/WorkGrid";
import { CASE_STUDIES } from "@/lib/content/cases";
import { BookCallCta } from "@/components/cta/BookCallCta";
export const metadata:Metadata={title:"Selected Work",description:"Full-spectrum brand engagements and results.",alternates:{canonical:"/work"}};
export default function WorkPage(){return <><PageHero crumbs={[{label:"Work"}]} eyebrow="Selected work" title="See the system at work." intro="These examples use fictional organizations to show how connected brand decisions solve real business problems. Named client work is added here as projects are approved for publication." /><section className="py-20"><Container><WorkGrid cases={CASE_STUDIES}/></Container></section><BookCallCta title="Bring us the challenge behind the brief." body="We’ll help you identify the decisions to make, and the layers that need to move."/></>}
