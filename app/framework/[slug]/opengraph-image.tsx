import { ImageResponse } from "next/og";
import { FRAMEWORK_LAYERS, getLayer } from "@/lib/content/framework";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export function generateStaticParams() { return FRAMEWORK_LAYERS.map((layer) => ({ slug: layer.slug })); }

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const layer = getLayer(slug);
  const title = layer?.title ?? "Framework";
  const plain = layer?.plain ?? "The Full-Spectrum Framework";
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#edf4f8", padding: 72, fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", fontSize: 28, color: "#005A9C", fontWeight: 700, letterSpacing: 6 }}>SUMMUS · THE FULL-SPECTRUM FRAMEWORK</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 40, color: "#8A6420", fontWeight: 700 }}>{`Layer ${String(layer?.id ?? 0).padStart(2, "0")} · ${layer?.subtitle ?? ""}`}</div>
        <div style={{ display: "flex", fontSize: 120, color: "#1a1a1a", fontWeight: 700, marginTop: 8 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 36, color: "#1a1a1a", marginTop: 16, maxWidth: 980, lineHeight: 1.3 }}>{plain}</div>
      </div>
    </div>,
    size,
  );
}
