import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { InsightGrid } from "@/components/insights/InsightGrid";
import { INSIGHTS } from "@/lib/content/insights";
import { SITE } from "@/lib/content/site";
export const metadata:Metadata={title:"Insights",description:"Notes from a full-spectrum brand practice.",alternates:{canonical:"/insights"}};
export default function InsightsPage(){return <><PageHero crumbs={[{label:"Insights"}]} eyebrow="Ideas from the practice" title="Insights" intro="Clear thinking on the decisions that make or break a brand." /><section className="py-20"><Container><InsightGrid articles={INSIGHTS}/></Container></section><section className="border-t border-charcoal/10 py-16"><Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><h2 className="font-serif text-3xl">Have a question worth exploring?</h2><p className="mt-3 text-charcoal/65">Send it to the practice. We may answer it in a future note.</p></div><a href={`mailto:${SITE.email}?subject=${encodeURIComponent("A question for Summus")}`} className="inline-flex min-h-11 items-center rounded-sm bg-blue px-5 text-sm font-semibold text-white">Send us a question</a></Container></section></>}
