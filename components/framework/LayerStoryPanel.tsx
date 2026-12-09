"use client";

import { useEffect, useState } from "react";
import { LayerArt } from "@/components/art/LayerArt";
import type { LayerSlug } from "@/types";

interface Item { slug: LayerSlug; id: number; title: string; subtitle: string; }

/**
 * Sticky companion to the long list of layers: as each layer scrolls into the middle of the screen,
 * its number and illustration take over here. The dots double as a jump list.
 */
export function LayerStoryPanel({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const targets = items.map((item) => document.getElementById(`layer-${item.slug}`)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(items.findIndex((item) => `layer-${item.slug}` === entry.target.id)); });
    }, { rootMargin: "-42% 0px -42% 0px" });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return <div className="relative overflow-hidden rounded-md border border-white/10 bg-ink p-8 text-white">
    <div aria-hidden="true" className="aurora" /><div aria-hidden="true" className="grid-lines" />
    <div className="relative">
      <div aria-hidden="true" className="relative h-24">
        {items.map((item, index) => <span key={item.slug} className={`outline-text absolute left-0 top-0 font-serif text-[5.5rem] leading-none transition duration-500 ${index === active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>{String(item.id).padStart(2, "0")}</span>)}
      </div>
      <div aria-hidden="true" className="relative mt-4 aspect-[4/3] w-full">
        {items.map((item, index) => <div key={item.slug} className={`absolute inset-0 transition duration-500 ${index === active ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}><LayerArt slug={item.slug} className="h-full w-full" /></div>)}
      </div>
      <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.24em] text-gold-soft">{items[active]?.subtitle}</p>
      <p className="mt-1 font-serif text-3xl">{items[active]?.title}</p>
      <nav aria-label="Jump to a layer" className="mt-6"><ul className="flex flex-wrap gap-2">
        {items.map((item, index) => <li key={item.slug}><a href={`#layer-${item.slug}`} aria-label={`${item.title}, layer ${item.id}`} aria-current={index === active ? "true" : undefined} className={`flex size-8 items-center justify-center rounded-full font-mono text-[11px] transition ${index === active ? "bg-gold-soft text-ink" : "border border-white/20 text-white/70 hover:border-gold-soft hover:text-white"}`}>{item.id}</a></li>)}
      </ul></nav>
    </div>
  </div>;
}
