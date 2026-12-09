import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { RESOURCES } from "@/lib/content/resources";
import { BookCallCta } from "@/components/cta/BookCallCta";
import { ResourceDownloadButton } from "@/components/resources/ResourceDownloadButton";
export const metadata:Metadata={title:"Resources",description:"Free tools and templates from the Summus practice.",alternates:{canonical:"/resources"}};
export default function ResourcesPage(){return <><PageHero crumbs={[{label:"Resources"}]} eyebrow="Practical tools" title="Put the framework to work." intro="Download a worksheet, map, or diagnostic. No form, no follow-up required." /><section className="py-20"><Container><div className="grid gap-5 md:grid-cols-2">{RESOURCES.map((resource)=><Card key={resource.slug}><div className="flex justify-between"><span className="rounded-full bg-[#edf4f8] px-3 py-1 text-xs font-bold text-blue">{resource.format}</span><span className="text-xs font-bold uppercase tracking-[0.12em] text-gold-ink">Free</span></div><h2 className="mt-5 font-serif text-3xl">{resource.title}</h2><p className="mt-3 text-sm leading-6 text-charcoal/65">{resource.description}</p><ResourceDownloadButton slug={resource.slug}/></Card>)}</div></Container></section><BookCallCta/></>}
