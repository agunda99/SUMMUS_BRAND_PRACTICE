import { jsPDF } from "jspdf";
import { TIE_BREAK_RULES } from "@/lib/content/tiebreak";

export function downloadTieBreakPdf(): void {
  const doc = new jsPDF();
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("The Summus Tie-Break Rules", 20, 24);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  let y = 38;
  TIE_BREAK_RULES.forEach((rule) => {
    if (y > 270) { doc.addPage(); y = 20; }
    doc.setFont("helvetica", "bold");
    doc.text(rule.topic, 20, y);
    y += 7;
    doc.setFont("helvetica", "normal");
    const detail = doc.splitTextToSize(`${rule.livesIn}\nReceives: ${rule.receives}\n${rule.detail}`, 170) as string[];
    doc.text(detail, 20, y);
    y += detail.length * 5 + 8;
  });
  doc.save("summus-tie-break-rules.pdf");
}
