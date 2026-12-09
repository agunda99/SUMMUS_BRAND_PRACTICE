import { SITE } from "@/lib/content/site";
import type { MetadataRoute } from "next";
import { FRAMEWORK_LAYERS } from "@/lib/content/framework";
import { SERVICES } from "@/lib/content/services";
import { CASE_STUDIES } from "@/lib/content/cases";
import { INSIGHTS } from "@/lib/content/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const staticRoutes = ["","/about","/framework","/brand-basics","/services","/approach","/tie-break-rules","/diagnostic","/work","/insights","/resources","/careers","/contact","/legal/privacy","/legal/terms"];
  const routes = staticRoutes.map((path) => ({ url:`${base}${path}`, changeFrequency:"monthly" as const, priority:path===""?1:.8 }));
  return [
    ...routes,
    ...FRAMEWORK_LAYERS.map((layer)=>({url:`${base}/framework/${layer.slug}`,changeFrequency:"monthly" as const,priority:.7})),
    ...SERVICES.map((service)=>({url:`${base}/services/${service.slug}`,changeFrequency:"monthly" as const,priority:.7})),
    ...CASE_STUDIES.map((item)=>({url:`${base}/work/${item.slug}`,changeFrequency:"monthly" as const,priority:.6})),
    ...INSIGHTS.map((item)=>({url:`${base}/insights/${item.slug}`,changeFrequency:"monthly" as const,priority:.6})),
  ];
}
