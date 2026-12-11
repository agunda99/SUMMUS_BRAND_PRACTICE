import type { Metadata, Viewport } from "next";
import { SITE } from "@/lib/content/site";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Intro } from "@/components/layout/Intro";
import { MotionProvider } from "@/components/motion/MotionProvider";

const inter = Inter({ variable:"--font-sans", subsets:["latin"] });
const playfair = Playfair_Display({ variable:"--font-serif", subsets:["latin"] });
const mono = JetBrains_Mono({ variable:"--font-mono", subsets:["latin"] });

// Runs before first paint. Marks the first visit of a browser session so the short intro plays once.
const introScript = `(function(){try{var k="summus-intro",s=window.sessionStorage;document.documentElement.setAttribute("data-intro",s.getItem(k)?"0":"1");s.setItem(k,"1")}catch(e){}})()`;

export const viewport: Viewport = { themeColor: "#070d1a", colorScheme: "light" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default:"Summus Brand Practice", template:"%s | Summus" },
  description:"Full-spectrum branding, from strategy to season.",
  alternates:{ canonical:"/" },
  openGraph:{ type:"website", title:"Summus Brand Practice", description:"Full-spectrum branding, from strategy to season.", url:SITE.url, siteName:"Summus Brand Practice" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = { "@context":"https://schema.org", "@type":"ProfessionalService", "@id":`${SITE.url}/#organization`, name:"Summus Brand Practice", url:SITE.url, description:"A full-spectrum brand practice integrating strategy, expression, structure, experience, stewardship, evidence, and evolution.", areaServed:"Global" };
  return <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable} ${mono.variable}`}><body className="min-h-screen bg-white text-charcoal">
    <script dangerouslySetInnerHTML={{__html:introScript}} />
    <Intro />
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:left-4 focus:top-4 focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}} />
    <MotionProvider><Header /><main id="main" className="min-h-[60vh]">{children}</main><Footer /></MotionProvider>
  </body></html>;
}
