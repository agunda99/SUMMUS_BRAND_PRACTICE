import { jsPDF } from "jspdf";
import { DIAGNOSTIC_QUESTIONS } from "@/lib/content/questions";
import { FRAMEWORK_LAYERS } from "@/lib/content/framework";
import { downloadTieBreakPdf } from "@/lib/pdf/generateTieBreakPdf";
import type { ResourceDownload } from "@/types";

function addParagraph(doc: jsPDF, text: string, y: number): number {
  const lines = doc.splitTextToSize(text, 170) as string[];
  if (y + lines.length * 6 > 275) {
    doc.addPage();
    y = 20;
  }
  doc.text(lines, 20, y);
  return y + lines.length * 6 + 4;
}

function makeDocument(title: string, subtitle: string): jsPDF {
  const doc = new jsPDF();
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text(title, 20, 24);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(subtitle, 20, 34);
  return doc;
}

export function downloadResourcePdf(slug: ResourceDownload["slug"]): void {
  if (slug === "tie-break-rules") {
    downloadTieBreakPdf();
    return;
  }

  if (slug === "full-spectrum-diagnostic") {
    const doc = makeDocument("The Full-Spectrum Diagnostic", "Rate each statement from 1 (not true) to 5 (very true).");
    let y = 48;
    DIAGNOSTIC_QUESTIONS.forEach((question, index) => {
      y = addParagraph(doc, `${index + 1}. ${question.question}\nScore: 1  2  3  4  5`, y);
    });
    doc.save("summus-full-spectrum-diagnostic.pdf");
    return;
  }

  if (slug === "brand-decision-canvas") {
    const doc = makeDocument("The Brand Decision Canvas", "A short brief for making clear, connected brand decisions.");
    const prompts = [
      "The decision we need to make:",
      "The business outcome this should support:",
      "The customer or team most affected:",
      "The brand layer that owns the decision:",
      "The other layers that need to respond:",
      "The evidence that will tell us it worked:",
      "The person accountable for the next step:",
    ];
    let y = 50;
    prompts.forEach((prompt) => {
      doc.setFont("helvetica", "bold");
      doc.text(prompt, 20, y);
      y += 7;
      doc.setDrawColor(190, 190, 190);
      doc.line(20, y + 8, 190, y + 8);
      y += 22;
    });
    doc.save("summus-brand-decision-canvas.pdf");
    return;
  }

  if (slug === "framework-map") {
    const doc = makeDocument("The Full-Spectrum Framework", "Eight layers. One connected brand.");
    let y = 48;
    FRAMEWORK_LAYERS.forEach((layer) => {
      doc.setFont("helvetica", "bold");
      doc.text(`${String(layer.id).padStart(2, "0")}  ${layer.title}: ${layer.subtitle}`, 20, y);
      y += 7;
      doc.setFont("helvetica", "normal");
      y = addParagraph(doc, layer.tagline, y);
    });
    doc.save("summus-full-spectrum-framework.pdf");
  }
}
