import Link from "next/link";
import type { FrameworkLayer } from "@/types";
import { Card } from "@/components/ui/Card";

interface Props { layer: FrameworkLayer; compact?: boolean; }

export function LayerCard({ layer }: Props) {
  const Icon = layer.icon;
  return <Card className="group h-full">
    <Link href={`/framework/${layer.slug}`} className="flex h-full flex-col rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue" aria-label={`Explore ${layer.title}: ${layer.plain}`}>
      <div className="flex items-start justify-between"><span className="font-serif text-2xl text-gold-ink">{String(layer.id).padStart(2,"0")}</span><Icon className="size-6 text-blue transition group-hover:-translate-y-1" aria-hidden="true" /></div>
      <h3 className="mt-6 font-serif text-2xl text-charcoal">{layer.title}</h3>
      <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-blue">{layer.subtitle}</p>
      <p className="mt-4 text-sm leading-6 text-charcoal/75">{layer.plain}</p>
      <span className="mt-auto pt-6 text-sm font-bold text-blue">Explore layer <span aria-hidden="true">→</span></span>
    </Link>
  </Card>;
}
