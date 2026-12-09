import type { DiagnosticResult } from "@/types";

export const DIAGNOSTIC_INTRO = {
  title: "Free 2-minute brand check",
  body: "Eight statements, one for each layer of the framework. Rate how true each one is for your organization, from 1 (not true) to 5 (very true). There are no right answers, and nothing is sent to us. When you finish, you'll see which layers to look at first.",
  steps: [
    "Rate each statement quickly. Go with your first instinct.",
    "See your overall result and the layers that scored lowest.",
    "Decide your next step: read about those layers, or talk to us.",
  ],
  basicsLink: "New to these terms? Read [Brand Basics](/brand-basics).",
} as const;

export const BAND_COPY: Record<DiagnosticResult["band"], Pick<DiagnosticResult, "headline" | "body" | "nextSteps">> = {
  fragmented: {
    headline: "Your brand is fragmented.",
    body: "Your answers suggest the layers aren't working together yet. Different teams may be telling different stories, and important brand decisions may not have a clear owner. That is common in organizations that have grown quickly, and it can be fixed. The best place to start is the layers where you scored lowest.",
    nextSteps: [
      "Read about your lowest-scoring layers below.",
      "Ask three colleagues from different teams to take the check, then compare answers.",
      "Consider a Brand Diagnostic to see the full picture, with evidence from your own teams and customers.",
    ],
  },
  emerging: {
    headline: "Your brand is emerging.",
    body: "You have useful foundations, but they aren't yet consistent enough to hold as you scale. Some layers are probably working well while others rely on individual people instead of clear rules. A few targeted decisions can make a large difference.",
    nextSteps: [
      "Read about your lowest-scoring layers below.",
      "Pick the one or two layers where a decision is missing, and write down who owns it.",
      "A Brand Diagnostic can show which gaps matter most for your goals.",
    ],
  },
  aligned: {
    headline: "Your brand is aligned.",
    body: "Most of your layers are working together. The risk now is drift: small gaps that grow as the organization changes. Closing them early costs far less than fixing them later.",
    nextSteps: [
      "Look at the layers where you scored lowest.",
      "Check that ownership and decision rights are written down, not just understood.",
      "Consider ongoing stewardship if you don't have senior capacity to look after the brand.",
    ],
  },
  whole: {
    headline: "Your brand is whole.",
    body: "Your answers suggest the layers are working as a system. Your focus now is keeping it that way: clear ownership, regular measurement, and deliberate change instead of accidental drift.",
    nextSteps: [
      "Make sure your decision rights and measures are written down and owned.",
      "Review the Season layer: what changes in your business might the brand need to handle next?",
      "Test your own view by asking customers or frontline teams whether they would rate you the same way.",
    ],
  },
};

export const SCORE_LIMITS = {
  title: "What this check can and can't tell you",
  body: "This is a quick self-assessment based on your own view, and one person's view is partial. It is a good way to start a conversation, not a full audit. Scores can differ between teams, so we suggest several colleagues try it. A full diagnostic adds interviews, customer evidence, and a review of what the brand looks like in practice.",
} as const;
