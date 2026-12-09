import type { Principle } from "@/types";

export const ABOUT = {
  beliefs: [
    { title: "Brands fail between the layers.", body: "Most brand problems aren't about one weak piece. They happen in the gaps: between strategy and sales, between design and service, between what leaders decide and what teams do." },
    { title: "Clarity beats cleverness.", body: "A brand people can explain in one sentence is worth more than a brilliant idea they can't." },
    { title: "The people who do the work should understand it.", body: "If your team can't use the brand in daily decisions, the work isn't finished." },
    { title: "A brand is never finished.", body: "Organizations change, so brands need looking after. The question is whether change is deliberate or accidental." },
  ] satisfies Principle[],
  whoWeWorkWith: "We work with founders, executives, and marketing and brand leaders at organizations that are growing, changing, or have outgrown their brand. That might be a business whose offers have grown apart, a company preparing for a merger or a new market, or a team whose customer experience no longer matches its promise.",
  different: [
    { title: "We work across the whole system.", body: "Many firms specialize in one piece, such as naming, design, or campaigns. We look at how the pieces fit together and where the real problem lives." },
    { title: "We are senior-led.", body: "The person who diagnoses your problem stays with you through the solution." },
    { title: "We build for your team, not for ourselves.", body: "We leave you with tools, rules, and owners, so the brand keeps working without us." },
  ] satisfies Principle[],
} as const;
