import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { InlineLinks } from "@/components/ui/InlineLinks";
import { formatPublishedDate } from "@/lib/format-date";
import { INSIGHTS } from "@/lib/content/insights";
import { BookCallCta } from "@/components/cta/BookCallCta";
import { LayerArt } from "@/components/art/LayerArt";
import type { LayerSlug } from "@/types";

const ART: Record<string, LayerSlug> = { Strategy:"strategy", Expression:"expression", Structure:"structure", Encounter:"encounter", Stewardship:"stewardship", Evidence:"evidence", Season:"season", Practice:"governance" };
interface Props{params:Promise<{slug:string}>}
export function generateStaticParams(){return INSIGHTS.map((article)=>({slug:article.slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const article=INSIGHTS.find((item)=>item.slug===slug);return article?{title:article.title,description:article.excerpt,alternates:{canonical:`/insights/${slug}`},openGraph:{title:article.title,description:article.excerpt,type:"article"}}:{title:"Article not found"}}
export default async function ArticlePage({params}:Props){const {slug}=await params;const article=INSIGHTS.find((item)=>item.slug===slug);if(!article)notFound();const related=INSIGHTS.filter((item)=>item.slug!==slug).slice(0,3);return <><PageHero crumbs={[{label:"Insights",href:"/insights"},{label:article.title}]} eyebrow={article.category} title={article.title} intro={<>{article.author} · {formatPublishedDate(article.publishedAt)} · {article.readMinutes} min read</>} aside={null} />
<article><div className="py-16"><Container className="max-w-3xl"><div className="mb-10 overflow-hidden rounded-sm bg-[#edf4f8] p-6"><LayerArt slug={ART[article.category] ?? "strategy"} className="mx-auto h-auto max-h-72 w-full" label={`Illustration for ${article.category}`} /></div><div className="space-y-6">{article.body.map((paragraph,index)=><p key={paragraph} className={index===0?"font-serif text-2xl leading-10":"text-lg leading-8 text-charcoal/75"}><InlineLinks text={paragraph} className="font-bold text-blue underline underline-offset-4" /></p>)}</div><div className="mt-12 border-t border-charcoal/10 pt-8"><p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-ink">About the author</p><p className="mt-3 font-semibold">{article.author}</p><p className="mt-2 text-sm text-charcoal/65">Senior practitioners across the Summus full-spectrum practice.</p></div></Container></div></article><section className="border-t border-charcoal/10 py-16"><Container><h2 className="font-serif text-4xl">Related insights</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{related.map((item)=><Card key={item.slug}><p className="text-gold-ink">{item.category}</p><h3 className="mt-3 font-serif text-2xl">{item.title}</h3><Link href={`/insights/${item.slug}`} className="mt-5 inline-block text-sm font-bold text-blue">Read →</Link></Card>)}</div></Container></section><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Article",headline:article.title,description:article.excerpt,datePublished:article.publishedAt,author:{"@type":"Organization",name:article.author}})}}/><BookCallCta/></>}
