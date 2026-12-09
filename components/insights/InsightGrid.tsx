"use client";

import { useState } from "react";
import Link from "next/link";
import type { InsightArticle } from "@/types";
import { Card } from "@/components/ui/Card";
import { formatPublishedDate } from "@/lib/format-date";

interface Props {
  articles: InsightArticle[];
}

const CATEGORIES = ["All", "Practice", "Strategy", "Expression", "Structure", "Encounter", "Stewardship", "Evidence", "Season"] as const;
type Category = (typeof CATEGORIES)[number];

export function InsightGrid({ articles }: Props) {
  const [category, setCategory] = useState<Category>("All");
  const filtered = category === "All"
    ? articles
    : articles.filter((article) => article.category === category);

  return <>
    <div role="group" aria-label="Filter insights by category" className="mb-8 flex flex-wrap gap-2">
      {CATEGORIES.map((item) => <button
        key={item}
        type="button"
        aria-pressed={category === item}
        onClick={() => setCategory(item)}
        className={`rounded-full border px-4 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue ${category === item ? "border-blue bg-blue text-white" : "border-charcoal/15"}`}
      >{item}</button>)}
    </div>
    {filtered.length > 0 ? <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {filtered.map((article) => <Card key={article.slug}>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-ink">{article.category}</p>
        <h2 className="mt-4 font-serif text-2xl">{article.title}</h2>
        <p className="mt-3 text-sm leading-6 text-charcoal/65">{article.excerpt}</p>
        <p className="mt-5 text-xs text-charcoal/65">{article.author} · {formatPublishedDate(article.publishedAt)} · {article.readMinutes} min read</p>
        <Link href={`/insights/${article.slug}`} className="mt-6 inline-block text-sm font-bold text-blue">Read insight →</Link>
      </Card>)}
    </div> : <div className="rounded-sm border border-charcoal/10 bg-[#f7f7f5] p-8" role="status">
      <p className="font-serif text-2xl">No articles in this category yet.</p>
      <button type="button" onClick={() => setCategory("All")} className="mt-4 text-sm font-bold text-blue underline underline-offset-4">Show all insights</button>
    </div>}
  </>;
}
