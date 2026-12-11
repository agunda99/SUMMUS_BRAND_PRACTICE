import { ImageResponse } from "next/og";
import { OgMark } from "@/components/layout/OgMark";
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
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#070d1a", padding: 72, fontFamily: "sans-serif", position: "relative" }}>
      <div style={{ position: "absolute", top: -200, left: -120, width: 640, height: 640, borderRadius: 640, background: "radial-gradient(circle, rgba(31,111,209,.5), rgba(7,13,26,0))", display: "flex" }} />
      <div style={{ display: "flex", alignItems: "center", position: "relative" }}>
        <OgMark height={76} />
        <div style={{ display: "flex", fontSize: 24, color: "#8ec5ff", fontWeight: 700, letterSpacing: 6, marginLeft: 22 }}>SUMMUS · THE FULL-SPECTRUM FRAMEWORK</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
        <div style={{ display: "flex", fontSize: 38, color: "#e6bd7b", fontWeight: 700 }}>{`Layer ${String(layer?.id ?? 0).padStart(2, "0")} · ${layer?.subtitle ?? ""}`}</div>
        <div style={{ display: "flex", fontSize: 120, color: "#ffffff", fontWeight: 700, marginTop: 8 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 34, color: "#d5dfec", marginTop: 16, maxWidth: 980, lineHeight: 1.3 }}>{plain}</div>
      </div>
    </div>,
    size,
  );
}
