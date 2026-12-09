"use client";

import { useState } from "react";
import type { ResourceDownload } from "@/types";

interface Props {
  slug: ResourceDownload["slug"];
}

export function ResourceDownloadButton({ slug }: Props) {
  const [downloaded, setDownloaded] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState(false);

  async function handleDownload() {
    setDownloading(true);
    setDownloaded(false);
    setDownloadError(false);
    try {
      const { downloadResourcePdf } = await import("@/lib/pdf/generateResourcePdf");
      downloadResourcePdf(slug);
      setDownloaded(true);
    } catch {
      setDownloadError(true);
    } finally {
      setDownloading(false);
    }
  }

  return <div>
    <button type="button" onClick={handleDownload} disabled={downloading} className="mt-6 inline-flex min-h-11 items-center rounded-sm bg-blue px-5 text-sm font-semibold text-white hover:bg-[#00487d] disabled:cursor-wait disabled:opacity-70">
      {downloading ? "Preparing PDF..." : "Download PDF"}
    </button>
    {downloaded && <p role="status" className="mt-2 text-sm text-charcoal/65">Your download has started.</p>}
    {downloadError && <p role="alert" className="mt-2 text-sm text-charcoal/65">Unable to prepare your PDF. Please try again.</p>}
  </div>;
}
