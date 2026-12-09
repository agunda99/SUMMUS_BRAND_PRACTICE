"use client";

import { useState } from "react";

export function RulesDownloadButton() {
  const [downloaded, setDownloaded] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState(false);

  async function handleDownload() {
    setDownloading(true);
    setDownloaded(false);
    setDownloadError(false);
    try {
      const { downloadTieBreakPdf } = await import("@/lib/pdf/generateTieBreakPdf");
      downloadTieBreakPdf();
      setDownloaded(true);
    } catch {
      setDownloadError(true);
    } finally {
      setDownloading(false);
    }
  }

  return <div>
    <button type="button" onClick={handleDownload} disabled={downloading} className="min-h-12 rounded-sm bg-blue px-5 font-semibold text-white hover:bg-[#00487d] disabled:cursor-wait disabled:opacity-70">
      {downloading ? "Preparing PDF..." : "Download the rules"}
    </button>
    {downloaded && <p role="status" className="mt-3 text-sm text-charcoal/65">Your PDF download has started.</p>}
    {downloadError && <p role="alert" className="mt-3 text-sm text-charcoal/65">Unable to prepare your PDF. Please try again.</p>}
  </div>;
}
