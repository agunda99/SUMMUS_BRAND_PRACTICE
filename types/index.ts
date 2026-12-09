import type { LucideIcon } from "lucide-react";

export type LayerSlug =
  | "strategy"
  | "expression"
  | "structure"
  | "encounter"
  | "stewardship"
  | "evidence"
  | "season"
  | "governance";

export interface FrameworkLayer {
  id: number;
  slug: LayerSlug;
  title: string;
  subtitle: string;
  plain: string;      // one plain-English sentence, no jargon
  problem: string[];  // what goes wrong when this layer is weak
  tagline: string;
  description: string;
  whatWeDo: string[];
  deliverables: string[];
  process: { phase: string; description: string }[];
  inDepth: {
    whatItIs: string[];
    whyItMatters: string[];
    howItConnects: string;
  };
  commonMistakes: string[];
  questionsToAsk: string[];
  glossaryTerms: string[];
  signals: string[];
  outcomes: string[];
  faq: { q: string; a: string }[];
  icon: LucideIcon;
  accentVar: string;
}

export interface TieBreakRule {
  topic: string;
  livesIn: string;
  receives: string;
  detail: string;
  example: string;
}

export interface GlossaryTerm {
  slug: string;
  term: string;
  definition: string;
  layer?: LayerSlug;
}

export interface Principle {
  title: string;
  body: string;
}

export interface EngagementStage {
  stage: string;
  description: string;
}

export interface ServiceEngagement {
  slug: string;
  name: string;
  summary: string;
  duration: string;
  idealFor: string;
  rightFor: string[];
  notRightFor: string[];
  includes: string[];
  deliverables: string[];
  priceTier: "sprint" | "project" | "retainer" | "custom";
  layersCovered: LayerSlug[];
  process: { phase: string; description: string }[];
  faq: { q: string; a: string }[];
}

export interface CaseStudy {
  slug: string;
  client: string;
  sector: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  /** Qualitative changes. Safe to show for illustrative examples. */
  changes: string[];
  /** Numeric results and quotes are shown ONLY when verified is true (real client, approved figures). */
  verified: boolean;
  metrics: { label: string; value: string }[];
  layersApplied: LayerSlug[];
  year: number;
  quote?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface InsightArticle {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  category: "Strategy" | "Expression" | "Structure" | "Encounter"
    | "Stewardship" | "Evidence" | "Season" | "Practice";
  readMinutes: number;
  body: string[];
}

export interface ResourceDownload {
  slug: "tie-break-rules" | "full-spectrum-diagnostic" | "brand-decision-canvas" | "framework-map";
  title: string;
  description: string;
  format: "PDF" | "Notion" | "XLSX";
  gated: boolean;
}

export interface DiagnosticQuestion {
  id: string;
  layer: LayerSlug;
  question: string;
}

export interface DiagnosticResult {
  score: number;
  band: "fragmented" | "emerging" | "aligned" | "whole";
  headline: string;
  body: string;
  nextSteps: string[];
  recommendedLayers: LayerSlug[];
}

