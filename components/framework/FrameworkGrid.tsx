import type { FrameworkLayer } from "@/types";
import { LayerCard } from "@/components/framework/LayerCard";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

interface Props { layers: FrameworkLayer[]; compact?: boolean; }

export function FrameworkGrid({ layers, compact = true }: Props) {
  return <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{layers.map((layer) => <StaggerItem key={layer.slug} className="h-full"><LayerCard layer={layer} compact={compact} /></StaggerItem>)}</Stagger>;
}
