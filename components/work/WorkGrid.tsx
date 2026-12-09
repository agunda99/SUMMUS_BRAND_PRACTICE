"use client";

import { useState } from "react";
import Link from "next/link";
import type { CaseStudy } from "@/types";
import { Card } from "@/components/ui/Card";
import { FRAMEWORK_LAYERS } from "@/lib/content/framework";

interface Props {
  cases: CaseStudy[];
}

export function WorkGrid({ cases }: Props) {
  const [layer, setLayer] = useState("All");
  const [sector, setSector] = useState("All");
  const sectors = ["All", ...Array.from(new Set(cases.map((item) => item.sector)))];
  const selectedLayer = FRAMEWORK_LAYERS.find((item) => item.title === layer);
  const filtered = cases.filter((item) =>
    (sector === "All" || item.sector === sector)
    && (layer === "All" || item.layersApplied.includes(selectedLayer?.slug ?? "strategy")),
  );

  return <>
    <div className="mb-8 flex flex-wrap gap-3">
      <label className="grid gap-1 text-xs font-semibold text-charcoal/65">
        Sector
        <select aria-label="Filter by sector" value={sector} onChange={(event) => setSector(event.target.value)} className="min-h-11 rounded-sm border border-charcoal/20 px-3 text-sm text-charcoal">
          <option value="All">All sectors</option>
          {sectors.slice(1).map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      <label className="grid gap-1 text-xs font-semibold text-charcoal/65">
        Framework layer
        <select aria-label="Filter by layer" value={layer} onChange={(event) => setLayer(event.target.value)} className="min-h-11 rounded-sm border border-charcoal/20 px-3 text-sm text-charcoal">
          <option value="All">All layers</option>
          {FRAMEWORK_LAYERS.map((item) => <option key={item.slug} value={item.title}>{item.title}</option>)}
        </select>
      </label>
    </div>
    {filtered.length > 0 ? <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {filtered.map((item) => <Card key={item.slug} className="flex h-full flex-col">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-ink">{item.verified ? "Client work" : "Illustrative example"} · {item.sector} · {item.year}</p>
        <h2 className="mt-4 font-serif text-3xl">{item.client}</h2>
        <p className="mt-4 text-sm leading-6 text-charcoal/65">{item.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">{item.layersApplied.slice(0, 3).map((slug) => {
          const title = FRAMEWORK_LAYERS.find((frameworkLayer) => frameworkLayer.slug === slug)?.title;
          return title ? <span key={slug} className="rounded-full border border-charcoal/10 px-2 py-1 text-xs">{title}</span> : null;
        })}</div>
        {item.verified
          ? <div className="mt-6 grid grid-cols-2 gap-3 border-t border-charcoal/10 pt-5">{item.metrics.slice(0, 2).map((metric) => <div key={metric.label}><p className="font-serif text-2xl text-blue">{metric.value}</p><p className="text-xs text-charcoal/65">{metric.label}</p></div>)}</div>
          : <ul className="mt-6 space-y-2 border-t border-charcoal/10 pt-5 text-sm text-charcoal/75">{item.changes.slice(0, 2).map((change) => <li key={change} className="flex gap-2"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />{change}</li>)}</ul>}
        <Link href={`/work/${item.slug}`} className="mt-auto pt-6 text-sm font-bold text-blue">Read example →</Link>
      </Card>)}
    </div> : <div className="rounded-sm border border-charcoal/10 bg-[#f7f7f5] p-8" role="status">
      <p className="font-serif text-2xl">No examples match those filters.</p>
      <button type="button" className="mt-4 text-sm font-bold text-blue underline underline-offset-4" onClick={() => { setLayer("All"); setSector("All"); }}>Clear filters</button>
    </div>}
  </>;
}
