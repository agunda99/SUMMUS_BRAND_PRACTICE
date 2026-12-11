"use client";

import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, BarChart3, Building2, Compass, Map, Palette, RefreshCw, Shield, Users, type LucideIcon } from "lucide-react";
import type { LayerSlug } from "@/types";

interface PlateLayer { slug: LayerSlug; id: number; title: string; subtitle: string; plain: string; }
interface Props { layers: PlateLayer[]; label: string; hint: string; }

const ICONS: Record<LayerSlug, LucideIcon> = { strategy: Map, expression: Palette, structure: Building2, encounter: Users, stewardship: Shield, evidence: BarChart3, season: RefreshCw, governance: Compass };

/**
 * The eight layers as glass plates floating in 3D. The stack tilts toward the pointer (mouse only),
 * the plate under focus lifts out, and a caption explains what that layer answers.
 * Every plate is a real link, so it works with keyboard, touch, and screen readers.
 */
export function HoloStack({ layers, label, hint }: Props) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-24, -2]), { stiffness: 110, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [12, -2]), { stiffness: 110, damping: 18 });

  function move(event: PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - box.left) / box.width - 0.5);
    py.set((event.clientY - box.top) / box.height - 0.5);
  }
  function leave() { px.set(0); py.set(0); setActive(null); }

  const current = active === null ? null : layers[active];

  return <figure aria-label={label} className="w-full max-w-md justify-self-center lg:justify-self-end">
    <figcaption aria-hidden="true" className="mt-5 min-h-[116px] rounded-md border border-white/10 bg-white/[.04] p-4 backdrop-blur-sm">
      {current
        ? <><p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold-soft">Layer {String(current.id).padStart(2, "0")} · {current.title} answers</p><p className="mt-2 text-sm leading-6 text-white/85">{current.plain}</p></>
        : <><p className="font-mono text-[10px] uppercase tracking-[0.22em] text-glow">{label}</p><p className="mt-2 text-sm leading-6 text-white/65">{hint}</p></>}
    </figcaption>
    <div onPointerMove={move} onPointerLeave={leave} style={{ perspective: 1400 }} className="py-2">
      <m.ol style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }} className="space-y-2.5">
        {layers.map((layer, index) => {
          const Icon = ICONS[layer.slug];
          const isActive = active === index;
          const dimmed = active !== null && !isActive;
          return <li key={layer.slug} style={reduce ? undefined : { transform: `translateZ(${index * 7}px)` }}>
            <Link
              href={`/framework/${layer.slug}`}
              aria-label={`${layer.title}: ${layer.plain}`}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(null)}
              style={{ "--i": index } as React.CSSProperties}
              className={`plate-in group flex items-center gap-4 rounded-md border px-4 py-3 backdrop-blur-md transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft motion-reduce:transform-none ${isActive ? "translate-x-3 border-gold-soft/70 bg-white/[.14] shadow-[0_0_40px_rgba(230,189,123,.25)]" : "border-white/15 bg-white/[.06]"} ${dimmed ? "opacity-55" : ""}`}
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-white/10 ring-1 ring-white/15"><Icon className="size-5 text-glow" aria-hidden="true" /></span>
              <span className="font-mono text-sm text-gold-soft">{String(layer.id).padStart(2, "0")}</span>
              <span className="font-semibold text-white">{layer.title}</span>
              <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 sm:inline">{layer.subtitle}</span>
              <ArrowUpRight aria-hidden="true" className={`size-4 shrink-0 text-gold-soft transition duration-300 ${isActive ? "translate-x-0.5 -translate-y-0.5 opacity-100" : "opacity-0 group-focus-visible:opacity-100"}`} />
            </Link>
          </li>;
        })}
      </m.ol>
    </div>
    
  </figure>;
}
