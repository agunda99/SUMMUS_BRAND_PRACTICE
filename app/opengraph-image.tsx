import { ImageResponse } from "next/og";

export const alt = "Summus Brand Practice: full-spectrum branding, from strategy to season";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LAYERS = ["Strategy", "Expression", "Structure", "Encounter", "Stewardship", "Evidence", "Season", "Governance"];

export default function OpengraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#edf4f8", padding: 64, fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, color: "#1a1a1a" }}>Summus</div>
          <div style={{ fontSize: 20, letterSpacing: 8, color: "#005A9C", fontWeight: 700 }}>BRAND PRACTICE</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 60, lineHeight: 1.1, color: "#1a1a1a", fontWeight: 700 }}>Make every part of your brand pull in the same direction.</div>
          <div style={{ marginTop: 24, fontSize: 28, color: "#8A6420", fontWeight: 600 }}>Full-spectrum branding, from strategy to season</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 340, marginLeft: 48 }}>
        {LAYERS.map((layer, i) => <div key={layer} style={{ display: "flex", alignItems: "center", background: "#fff", border: "1px solid #dfe5ea", borderRadius: 4, padding: "10px 16px", marginTop: i ? 8 : 0, marginLeft: (i % 2) * 20, fontSize: 24, color: "#1a1a1a" }}><span style={{ color: "#8A6420", marginRight: 14, fontWeight: 700 }}>{String(i + 1).padStart(2, "0")}</span>{layer}</div>)}
      </div>
    </div>,
    size,
  );
}
