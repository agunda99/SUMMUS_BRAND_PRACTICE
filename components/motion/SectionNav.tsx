"use client";

import { useEffect, useState } from "react";

interface Item { id: string; label: string; }
interface Props { items: Item[]; orientation?: "bar" | "list"; label: string; }

/** Highlights the section currently in view. Works as a sticky bar or a vertical list. */
export function SectionNav({ items, orientation = "bar", label }: Props) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  useEffect(() => {
    const targets = items.map((item) => document.getElementById(item.id)).filter((el): el is HTMLElement => !!el);
    if (!targets.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-18% 0px -68% 0px" });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  const link = (item: Item) => {
    const on = active === item.id;
    return <a href={`#${item.id}`} aria-current={on ? "true" : undefined} className={orientation === "bar"
      ? `whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${on ? "bg-blue text-white" : "text-charcoal/75 hover:bg-charcoal/5 hover:text-blue"}`
      : `block border-l-2 py-1.5 pl-4 text-sm font-medium transition-colors ${on ? "border-gold text-blue" : "border-charcoal/15 text-charcoal/70 hover:border-blue/50 hover:text-blue"}`}>{item.label}</a>;
  };

  if (orientation === "list") return <nav aria-label={label}><ul className="space-y-1">{items.map((item) => <li key={item.id}>{link(item)}</li>)}</ul></nav>;
  return <nav aria-label={label} className="sticky top-[72px] z-40 border-b border-charcoal/10 bg-white/85 backdrop-blur-xl"><div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8"><ul className="no-scrollbar flex gap-1 overflow-x-auto py-2.5">{items.map((item) => <li key={item.id}>{link(item)}</li>)}</ul></div></nav>;
}
