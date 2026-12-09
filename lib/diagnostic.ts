import type { DiagnosticResult, LayerSlug } from "@/types";
import { FRAMEWORK_LAYERS } from "@/lib/content/framework";
import { BAND_COPY } from "@/lib/content/diagnostic-copy";

export function scoreDiagnostic(answers: Record<LayerSlug, number>): DiagnosticResult {
  const score = FRAMEWORK_LAYERS.reduce((sum, layer) => sum + (answers[layer.slug] ?? 1), 0);
  const rankedLayers = [...FRAMEWORK_LAYERS].sort(
    (a, b) => (answers[a.slug] ?? 1) - (answers[b.slug] ?? 1),
  );
  const weakestLayers = rankedLayers.filter((layer) => (answers[layer.slug] ?? 1) <= 3);
  const recommendedLayers = (weakestLayers.length > 0 ? weakestLayers.slice(0, 3) : rankedLayers.slice(0, 2))
    .map((layer) => layer.slug);

  if (score <= 17) return { score, band:"fragmented", ...BAND_COPY.fragmented, recommendedLayers };
  if (score <= 25) return { score, band:"emerging", ...BAND_COPY.emerging, recommendedLayers };
  if (score <= 33) return { score, band:"aligned", ...BAND_COPY.aligned, recommendedLayers };
  return { score, band:"whole", ...BAND_COPY.whole, recommendedLayers };
}
