import type { ServiceEngagement } from "@/types";

type BaseService = Omit<ServiceEngagement, "process" | "faq" | "rightFor" | "notRightFor">;

const BASE_SERVICES: BaseService[] = [
  { slug: "brand-diagnostic", name: "Brand Diagnostic", summary: "A fast, rigorous audit across all eight layers.", duration: "2 weeks", idealFor: "Teams unsure where to start.", includes: ["Cross-layer evidence review", "Stakeholder interviews", "Prioritized gap map"], deliverables: ["Scored diagnostic", "Priority roadmap", "Executive review"], priceTier: "sprint", layersCovered: ["strategy","expression","structure","encounter","stewardship","evidence","season","governance"] },
  { slug: "strategy-sprint", name: "Strategy Sprint", summary: "Purpose, positioning, promise, values, and audience.", duration: "3-4 weeks", idealFor: "Organizations needing a sharper strategic foundation.", includes: ["Research synthesis", "Stakeholder alignment", "Positioning decisions"], deliverables: ["Insight report", "Strategic frame", "Rollout brief"], priceTier: "sprint", layersCovered: ["strategy"] },
  { slug: "expression-system", name: "Expression System", summary: "A complete name, identity, voice, and asset system.", duration: "6-8 weeks", idealFor: "Brands ready for a distinct, usable expression.", includes: ["Creative platform", "Identity and verbal design", "Asset rollout"], deliverables: ["Visual identity", "Verbal identity", "Guidelines", "Launch toolkit"], priceTier: "project", layersCovered: ["expression","strategy"] },
  { slug: "structural-design", name: "Structural Design", summary: "A clear offer portfolio, architecture, naming, and pricing ladder.", duration: "6-8 weeks", idealFor: "Growing portfolios and complex service offers.", includes: ["Portfolio diagnosis", "Architecture options", "Naming and pricing"], deliverables: ["Portfolio map", "Brand architecture", "Naming system", "Offer ladder"], priceTier: "project", layersCovered: ["structure","strategy","governance"] },
  { slug: "encounter-design", name: "Encounter Design", summary: "End-to-end journeys, channels, sales, and retention.", duration: "8-12 weeks", idealFor: "Brands whose customer experience has become inconsistent.", includes: ["Journey mapping", "Channel model", "Service standards"], deliverables: ["Journey map", "Channel plan", "Retention program", "Enablement kit"], priceTier: "project", layersCovered: ["encounter","evidence","stewardship"] },
  { slug: "stewardship-program", name: "Stewardship Program", summary: "Fractional brand stewardship for scaling teams.", duration: "Ongoing", idealFor: "Teams without the senior capacity to govern the brand.", includes: ["Monthly stewardship", "Decision governance", "Team enablement"], deliverables: ["Governance model", "Brand standards", "Training", "Decision support"], priceTier: "retainer", layersCovered: ["stewardship","governance","evidence"] },
  { slug: "full-spectrum-engagement", name: "Full-Spectrum Engagement", summary: "All eight layers, sequenced around the decisions that matter.", duration: "12-24 weeks", idealFor: "Organizations making a major brand or business shift.", includes: ["Cross-layer diagnosis", "Sequenced delivery", "Executive alignment"], deliverables: ["Strategic frame", "Integrated brand system", "Governance model", "Measurement plan"], priceTier: "custom", layersCovered: ["strategy","expression","structure","encounter","stewardship","evidence","season","governance"] },
  { slug: "refresh-or-rebrand", name: "Refresh or Rebrand", summary: "A rigorous change decision followed by delivery in the layers that need it.", duration: "8-16 weeks", idealFor: "Brands at a lifecycle, market, or merger inflection.", includes: ["Change diagnosis", "Refresh/rebrand decision", "Targeted delivery"], deliverables: ["Change brief", "Transition plan", "Updated brand system"], priceTier: "custom", layersCovered: ["season","strategy","expression","structure","governance"] },
];

const DETAIL: Record<string, Pick<ServiceEngagement, "process" | "faq">> = {
  "brand-diagnostic": {
    process: [
      { phase: "Listen", description: "Short interviews with leaders, sales, and service teams to hear how the brand really works today." },
      { phase: "Review", description: "We look at your materials, offers, and customer touchpoints across all eight layers." },
      { phase: "Score", description: "Each layer is rated and the gaps between layers are mapped, so the real problem is visible." },
      { phase: "Present", description: "An executive review walks through the scores and a prioritized roadmap of what to fix first." },
    ],
    faq: [
      { q: "What do we need to provide?", a: "Your current brand materials, a list of your offers, and time with a handful of people from leadership, sales, and service." },
      { q: "Is this required before other work?", a: "No, but it is the most common starting point. It shows which layers need work, so you don't pay for work you don't need." },
      { q: "What do we walk away with?", a: "A scored diagnostic, a priority roadmap, and an executive review you can use whether or not you work with us afterwards." },
    ],
  },
  "strategy-sprint": {
    process: [
      { phase: "Immerse", description: "We synthesize research, interview stakeholders, and study customers and competitors." },
      { phase: "Align", description: "Working sessions bring decision-makers to a shared view of the real choices." },
      { phase: "Decide", description: "You leave with clear decisions on purpose, positioning, promise, values, and audience." },
      { phase: "Hand over", description: "The strategic frame and a rollout brief give every other team something usable on day one." },
    ],
    faq: [
      { q: "Who needs to be in the room?", a: "The people who own the big decisions: usually the founder or CEO, plus leaders of marketing, sales, and product or service." },
      { q: "Does a new strategy mean a rebrand?", a: "Not necessarily. We decide which layers actually need to change, and often the answer is fewer than expected." },
      { q: "What happens after the sprint?", a: "The strategic frame guides expression, structure, and experience work. You can continue with us or take it to your own team." },
    ],
  },
  "expression-system": {
    process: [
      { phase: "Platform", description: "We turn the strategy into a creative platform: the idea every visual and verbal choice will express." },
      { phase: "Explore", description: "Name, identity, and voice directions are explored and tested for recognition and fit." },
      { phase: "Build", description: "The chosen direction becomes a complete, usable system with guidelines and a distinctive asset set." },
      { phase: "Launch", description: "A launch toolkit and team guidance put the new expression to work consistently." },
    ],
    faq: [
      { q: "Is this just a new logo?", a: "No. A logo is one asset. We design the whole system: name, visual identity, verbal voice, and the distinctive assets that make you recognizable." },
      { q: "Can we keep parts of what we have?", a: "Yes. We first identify what is distinctive and worth keeping, then build around it." },
      { q: "Do you need our strategy done first?", a: "A clear strategy makes this work much stronger. If it is missing, we cover the essentials as part of the engagement." },
    ],
  },
  "structural-design": {
    process: [
      { phase: "Map", description: "We document every offer, brand, and name you have today and how customers actually move between them." },
      { phase: "Explore", description: "Architecture options are compared, showing the trade-offs of each in plain terms." },
      { phase: "Decide", description: "Naming and the pricing ladder are settled so each offer has a clear job." },
      { phase: "Document", description: "A portfolio map and naming system your teams can follow when launching anything new." },
    ],
    faq: [
      { q: "Will you rename our products?", a: "Only where names create confusion. We keep what works and change what doesn't." },
      { q: "Does this include pricing?", a: "Yes. We build a pricing ladder that connects value, tiers, and customer choice. Your finance team keeps the final numbers." },
      { q: "We've acquired other businesses. Can you help?", a: "Yes. This is one of the most common reasons to do this work, because the logic needs to be made explicit before decisions harden." },
    ],
  },
  "encounter-design": {
    process: [
      { phase: "Map", description: "We map the journey from first contact to long-term customer, across every channel and team." },
      { phase: "Find the gaps", description: "We locate where the promise breaks: handoffs, inconsistent answers, and moments where customers drop away." },
      { phase: "Design", description: "Service standards, channel roles, and retention moments are designed to match the brand promise." },
      { phase: "Equip", description: "Sales and service teams get the tools and training to deliver it consistently." },
    ],
    faq: [
      { q: "Which touchpoints are included?", a: "Any designed point of contact: advertising, sales conversations, digital products, onboarding, support, and billing." },
      { q: "Do you redesign our operations?", a: "We identify the operating changes the brand depends on and work with your delivery teams. We don't take over operations." },
      { q: "Who needs to be involved?", a: "Marketing, sales, and service leads at minimum. The work only holds if the teams who deliver it help shape it." },
    ],
  },
  "stewardship-program": {
    process: [
      { phase: "Set up", description: "We establish the governance model, decision rights, and brand standards." },
      { phase: "Equip", description: "Your team is trained and given the tools to apply the standards in daily work." },
      { phase: "Support", description: "Monthly senior support handles real decisions, reviews, and questions as they arise." },
      { phase: "Review", description: "We check what is working, adjust the model, and plan for when your team can run it alone." },
    ],
    faq: [
      { q: "How is this different from an agency retainer?", a: "An agency retainer produces assets. Stewardship protects decisions: who decides, which standard applies, and when something needs escalating." },
      { q: "How long is the commitment?", a: "It is ongoing by design, with regular reviews. The aim is a model your team can eventually own." },
      { q: "What does a typical month look like?", a: "Decision support, review of key brand work, team enablement, and a short summary of what to watch next." },
    ],
  },
  "full-spectrum-engagement": {
    process: [
      { phase: "Diagnose", description: "A cross-layer diagnosis shows how the layers depend on each other in your organization." },
      { phase: "Sequence", description: "We agree the order of work, so early decisions guide later ones instead of being redone." },
      { phase: "Deliver", description: "Each layer is delivered in sequence, with executive alignment at the key decision points." },
      { phase: "Embed", description: "Governance and measurement are put in place so the system keeps working after we leave." },
    ],
    faq: [
      { q: "Do all eight layers get equal attention?", a: "No. We scope around the decisions that matter most to your situation. Some layers need a lot of work and others very little." },
      { q: "How do you decide the order?", a: "Strategy and structure decisions usually come first because they guide everything else, but the diagnosis sets the final sequence." },
      { q: "Who should sponsor this?", a: "A senior leader with authority across brand, marketing, and the business. Cross-layer work stalls without one." },
    ],
  },
  "refresh-or-rebrand": {
    process: [
      { phase: "Diagnose change", description: "We assess your lifecycle stage, what customers recognize, and what is holding the brand back." },
      { phase: "Decide", description: "A clear recommendation: refresh, rebrand, or something in between, with the reasoning shown." },
      { phase: "Plan", description: "A transition plan protects the equity you have and sequences the change realistically." },
      { phase: "Deliver", description: "Work is carried out in only the layers that need to change." },
    ],
    faq: [
      { q: "How do you decide between a refresh and a rebrand?", a: "We compare the problem you have, the recognition you would lose, and the cost of change. Refresh when the core idea still works; rebrand when it no longer fits the business." },
      { q: "Can you help with a merger?", a: "Yes. We set the architecture and transition rules first, so the identity decision follows the business logic." },
      { q: "Will we lose the recognition we've built?", a: "Our aim is the opposite: to keep what customers already remember and remove what causes friction." },
    ],
  },
};

const SERVICE_FIT: Record<string, Pick<ServiceEngagement, "rightFor" | "notRightFor">> = {
  "brand-diagnostic": {
    rightFor: [
      "You sense something is wrong with the brand but can't say what.",
      "You're deciding where to invest and want evidence first.",
      "You're new to branding and want a clear, plain-language picture before committing.",
    ],
    notRightFor: [
      "You already know exactly what needs to change and need delivery, not diagnosis.",
      "You can't give us time with the people who run, sell, and serve the brand.",
    ],
  },
  "strategy-sprint": {
    rightFor: [
      "Your teams describe the business in different ways.",
      "Growth has outpaced your original positioning.",
      "You need agreement among leaders before spending on design.",
    ],
    notRightFor: [
      "Your strategy is clear and the problem is how it looks or how it's delivered.",
      "No one with authority can commit to decisions during the sprint.",
    ],
  },
  "expression-system": {
    rightFor: [
      "Your strategy is settled but your look and voice don't show it.",
      "Different teams create materials in different styles.",
      "You need a system people can really use, not just a logo.",
    ],
    notRightFor: [
      "Your core strategy is still unclear (start with a Strategy Sprint).",
      "You only want a logo file, with no system or guidance.",
    ],
  },
  "structural-design": {
    rightFor: [
      "Customers struggle to choose between your offers.",
      "Your product, brand, or service names keep multiplying.",
      "You've acquired, or expect to acquire, other businesses.",
    ],
    notRightFor: [
      "You have one simple offer and no plans to add more.",
      "Your problem is how customers experience the offer, not how it's organized.",
    ],
  },
  "encounter-design": {
    rightFor: [
      "Marketing promises more than sales or service delivers.",
      "Customers get different answers from different teams.",
      "You lose customers at a handoff you can't pin down.",
    ],
    notRightFor: [
      "You haven't yet decided what your brand promises.",
      "You can't involve your sales and service teams.",
    ],
  },
  "stewardship-program": {
    rightFor: [
      "Your brand is in good shape, but you worry it will drift as you grow.",
      "No senior person owns brand decisions day to day.",
      "You want expert help without hiring a full-time role.",
    ],
    notRightFor: [
      "The brand still needs major work in its core layers.",
      "You want a one-off project with a clear end date.",
    ],
  },
  "full-spectrum-engagement": {
    rightFor: [
      "A major change, such as a merger, new market, or leadership change, touches most of the brand.",
      "You've outgrown the brand across several layers.",
      "You have a senior sponsor with authority across the business.",
    ],
    notRightFor: [
      "Only one or two layers need attention.",
      "You need a quick fix in the next few weeks.",
    ],
  },
  "refresh-or-rebrand": {
    rightFor: [
      "You're unsure whether to refresh or start over.",
      "A merger, new market, or new direction is forcing a decision.",
      "You want to protect the recognition you've built while changing what isn't working.",
    ],
    notRightFor: [
      "The brand is fine and you want a new look for its own sake.",
      "The real problem is the product or service itself.",
    ],
  },
};

export const SERVICES: ServiceEngagement[] = BASE_SERVICES.map((service) => ({
  ...service,
  ...DETAIL[service.slug],
  ...SERVICE_FIT[service.slug],
}));

export const SERVICE_PICKER = {
  intro: "Not sure which engagement is right? Find the sentence that sounds most like your situation.",
  rows: [
    { situation: "I know something is wrong with our brand, but I can't say what.", slug: "brand-diagnostic" },
    { situation: "My team can't agree on what we stand for.", slug: "strategy-sprint" },
    { situation: "Our look and voice don't match who we have become.", slug: "expression-system" },
    { situation: "Customers are confused by our range, or we keep adding names.", slug: "structural-design" },
    { situation: "What we promise isn't what customers get.", slug: "encounter-design" },
    { situation: "We need the brand to stay consistent as we grow.", slug: "stewardship-program" },
    { situation: "We're merging, entering a new market, or changing direction.", slug: "refresh-or-rebrand" },
    { situation: "Most of the brand needs rethinking.", slug: "full-spectrum-engagement" },
  ],
} as const;

export const TIER_LABEL: Record<ServiceEngagement["priceTier"], string> = {
  sprint: "Short sprint",
  project: "Fixed project",
  retainer: "Ongoing support",
  custom: "Custom scope",
};
