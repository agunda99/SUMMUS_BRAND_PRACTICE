import type { EngagementStage, Principle } from "@/types";

export const APPROACH_COPY = {
  intro: "Structured. Senior-led. Accountable to outcomes. Here is what that means in practice.",
} as const;

export const PRINCIPLES: Principle[] = [
  { title: "A topic lives where the decision is made.", body: "Every brand topic has one layer where it is decided. Other layers receive that decision instead of redoing it. This ends the circular debates about who owns price, names, or rules. Our [Tie-Break Rules](/tie-break-rules) show how." },
  { title: "Strategy before aesthetics.", body: "We settle what the brand stands for before we decide what it looks like. A logo chosen first is a guess. A logo chosen from a clear strategy is an answer." },
  { title: "Systems over artifacts.", body: "A logo, a deck, or a style guide is an artifact. A system has owners, rules, and routines that keep the artifacts consistent. We build the system, so the artifacts keep working after we leave." },
  { title: "Senior practitioners, no handoffs.", body: "The people who diagnose your problem are the people who solve it. You won't meet senior people in the pitch and junior people in the work." },
  { title: "Evidence, not opinion.", body: "We base recommendations on what customers say and do, what the data shows, and what your own teams tell us. We say plainly when the evidence is thin." },
  { title: "Stewardship is not optional.", body: "A brand that nobody looks after drifts apart. Every engagement ends with clear ownership, simple routines, and a plan for who keeps the work healthy." },
];

export const ENGAGEMENT_STAGES: EngagementStage[] = [
  { stage: "First conversation", description: "We listen to what is changing and what feels wrong. You don't need a formal brief. We'll tell you honestly whether we are the right fit." },
  { stage: "Diagnose", description: "A short, fixed review across the eight layers shows where the brand is strong and where it is pulling apart. This is the Brand Diagnostic, which takes two weeks." },
  { stage: "Agree priorities", description: "We recommend which layers to work on, in what order, and what each would involve. You decide what to go ahead with." },
  { stage: "Do the work", description: "We carry out the work in the chosen layers, with regular check-ins and clear points where you approve direction." },
  { stage: "Hand over and sustain", description: "We leave you with the tools, owners, and routines to keep the brand consistent. If you want ongoing support, the Stewardship Program is available." },
];

export const WE_NEED_FROM_YOU = [
  "A senior sponsor who can make decisions, or get them made.",
  "Honest access to the people who run, sell, and serve the brand.",
  "Your existing materials, even if they are messy or out of date.",
  "A willingness to hear where the brand isn't working.",
];

export const WE_WONT = [
  "Take on logo-only projects that ignore the strategy and experience behind them.",
  "Work without someone who has the authority to decide.",
  "Promise results we can't control, such as a specific sales figure.",
  "Pass your project to a junior team after the sales conversation.",
];
