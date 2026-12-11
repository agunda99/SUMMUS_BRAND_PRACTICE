import { ImageResponse } from "next/og";
import { OgMark } from "@/components/layout/OgMark";

export const alt = "Summus Brand Practice: full-spectrum branding, from strategy to season";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LAYERS = ["Strategy", "Expression", "Structure", "Encounter", "Stewardship", "Evidence", "Season", "Governance"];

export default function OpengraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#070d1a", padding: 64, fontFamily: "sans-serif", position: "relative" }}>
      <div style={{ position: "absolute", top: -180, left: -140, width: 620, height: 620, borderRadius: 620, background: "radial-gradient(circle, rgba(31,111,209,.55), rgba(7,13,26,0))", display: "flex" }} />
      <div style={{ position: "absolute", bottom: -220, right: -120, width: 560, height: 560, borderRadius: 560, background: "radial-gradient(circle, rgba(201,150,74,.4), rgba(7,13,26,0))", display: "flex" }} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <OgMark height={104} />
          <div style={{ display: "flex", flexDirection: "column", marginLeft: 22 }}>
            <div style={{ fontSize: 62, fontWeight: 700, color: "#ffffff", lineHeight: 1 }}>Summus</div>
            <div style={{ fontSize: 18, letterSpacing: 7, color: "#8ec5ff", fontWeight: 700, marginTop: 8 }}>BRAND PRACTICE</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 58, lineHeight: 1.08, color: "#ffffff", fontWeight: 700 }}>Make every part of your brand pull in the same direction.</div>
          <div style={{ marginTop: 22, fontSize: 28, color: "#e6bd7b", fontWeight: 600 }}>Full-spectrum branding, from strategy to season</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 330, marginLeft: 48, position: "relative" }}>
        {LAYERS.map((layer, i) => <div key={layer} style={{ display: "flex", alignItems: "center", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.16)", borderRadius: 6, padding: "10px 16px", marginTop: i ? 8 : 0, marginLeft: (i % 2) * 18, fontSize: 24, color: "#ffffff" }}><span style={{ color: "#e6bd7b", marginRight: 14, fontWeight: 700 }}>{String(i + 1).padStart(2, "0")}</span>{layer}</div>)}
      </div>
    </div>,
    size,
  );
}
