export const SITE = {
  name: "Summus Brand Practice",
  tagline: "Full-Spectrum Branding, From Strategy to Season",
  /** Canonical origin. Set NEXT_PUBLIC_SITE_URL in your host to override. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://summus.co.ke").replace(/\/$/, ""),
  email: "talk-us@summus.co.ke",
  copyrightYear: 2026, // only the server-rendered fallback; browsers show the current year
  nav: [
    { label:"Framework", href:"/framework" },
    { label:"Services", href:"/services" },
    { label:"Approach", href:"/approach" },
    { label:"Work", href:"/work" },
    { label:"Insights", href:"/insights" },
    { label:"About", href:"/about" },
    { label:"Contact", href:"/contact" },
  ],
} as const;

export const HOME_CONTENT = {
  hero: {
    eyebrow: "Brand strategy, design & stewardship",
    title: "Make every part of your brand pull in the same direction.",
    body: "We connect strategy, identity, offers, and customer experience, so customers know why you matter and your team knows what to do next.",
    primaryCta: "See how it works",
    secondaryCta: "Talk through your challenge",
    diagnosticNudge: "Not sure where to start?",
    diagnosticLink: "Take the free 2-minute check",
    stackLabel: "The eight layers of a whole brand",
    stackHint: "Hover or focus a layer to see the question it answers.",
    stackHintTouch: "Tap a layer to explore it.",
  },
  manifesto: { eyebrow: "What we believe", text: "A brand is not a logo. It is every decision your organization makes about who it is, what it offers, and how it treats people, made the same way, by everyone, every time." },
  plainSummary: [
    { label: "What we do", body: "We help organizations make their brand work as one system: what you stand for, how you look and sound, how your offers fit together, and how customers experience you." },
    { label: "Who it's for", body: "Founders, marketing leads, and executives whose brand feels inconsistent, outgrown, or hard to explain." },
    { label: "What you get", body: "Clear decisions, practical tools your team can use, and a plan for what to fix first." },
  ],
  proofPoints: [
    { value: "8", label: "connected layers, from strategy to governance" },
    { value: "2 weeks", label: "to your first full brand diagnostic" },
    { value: "2 min", label: "for the free self-check you can take now" },
    { value: "Senior-led", label: "no junior handoffs" },
  ],
  signsTitle: "Does any of this sound familiar?",
  signsIntro: "These are the everyday signs that a brand has stopped working as one system.",
  signs: [
    { text: "Your team explains the business differently depending on who is in the room.", layer: "strategy" },
    { text: "Customers can't tell which of your offers is right for them.", layer: "structure" },
    { text: "Marketing promises more than sales or service delivers.", layer: "encounter" },
    { text: "You've grown or merged, and the brand hasn't kept up.", layer: "season" },
    { text: "Brand decisions get debated, reversed, or stuck waiting for approval.", layer: "governance" },
  ],
  signsNote: "Two or more of these? The diagnostic will show which layers are involved and what to look at first.",
  signsLayerLabel: "Usually points to",
  signsCta: "Check your brand in 2 minutes",
  howTitle: "How we work with you",
  howIntro: "No long proposals before you know what you need. We start with a short diagnostic, agree where to focus, and then do the work in only the layers that need it.",
  how: [
    { title: "Diagnose", body: "A two-week review across all eight layers. We talk to the people who run, sell, and serve the brand, look at what customers actually see, and score each layer. You see where the brand is strong and where it is pulling apart." },
    { title: "Prioritize", body: "Not every layer needs work at once. We agree which ones matter most for your goals right now, and in what order, so effort goes where it changes the result." },
    { title: "Fix and hold", body: "We do the work in the layers you chose. Then we set up clear ownership and simple measures, so the brand doesn't drift apart again after we leave." },
  ],
  howCta: "See engagement options",
  faqTitle: "Questions people ask first",
  faq: [
    { q: "What is a brand, really?", a: "A brand is everything people believe about you. It comes from what you promise, how you look and sound, what you sell and how it's priced, and how it feels to deal with you. A logo is only one small part of it. You can read more on our [Brand Basics](/brand-basics) page." },
    { q: "Is this just a logo or website redesign?", a: "No. We turn down logo-only projects. A new look can't fix a muddled offer or an inconsistent customer experience, so we start with the decisions underneath, then design what those decisions need." },
    { q: "What is \"the Full-Spectrum Framework\"?", a: "It is our way of looking at a brand as eight connected layers: Strategy, Expression, Structure, Encounter, Stewardship, Evidence, Season, and Governance. Each layer answers one question about your brand, and the layers depend on each other." },
    { q: "Do I need all eight layers?", a: "Not usually. Often only some layers need real work. The diagnostic shows which ones, so you invest only where it changes the result." },
    { q: "I'm new to branding. Will I be able to follow along?", a: "Yes. We explain every term in plain language, and every engagement ends with tools your own team can use. If you want to learn first, start with Brand Basics or the free 2-minute check." },
    { q: "How long does it take?", a: "The shortest engagement, the Brand Diagnostic, takes two weeks. Larger projects run from a few weeks to several months, depending on how many layers are involved." },
    { q: "What does it cost?", a: "It depends on scope, so we price after a conversation about what is changing. Start with a call or the free 2-minute check, and we'll point you to the right engagement." },
    { q: "Who will I work with?", a: "A senior practitioner leads your engagement from the first question to the final handoff. You won't be passed to a junior team after the sales conversation." },
  ],
  basicsTeaser: {
    eyebrow: "New to branding?",
    title: "Start with the basics. No jargon.",
    body: "Not sure what \"positioning\" or \"brand architecture\" mean? You're not alone. Our Brand Basics guide explains what a brand is, why brands come apart as organizations grow, and what each of the eight layers does, in plain language.",
    bullets: [
      "What a brand is (and isn't)",
      "Why good brands fragment as they grow",
      "Five myths that cost organizations money",
      "A glossary of 16 common terms",
    ],
    cta: "Read Brand Basics",
  },
  problem: {
    eyebrow: "The challenge",
    title: "A new logo can't fix disconnected decisions.",
    body: "Most brand problems don't start where they show up. A weak campaign, a confusing price list, or an inconsistent customer experience is usually the visible end of a decision that was never made, or was made in one team and never shared. We find that decision, settle it, and bring the rest of the brand into line with it.",
  },
  solution: {
    eyebrow: "The Summus approach",
    title: "One brand. Working as a system.",
    body: "We treat a brand as eight connected layers, from what you stand for to who has the final say on brand decisions. Each layer has a clear owner and a clear job. When they work together, customers recognize you, your team knows what to do, and growth doesn't add confusion.",
  },
  framework: {
    title: "Eight layers. One connected brand.",
    intro: "A brand is more than a logo. It is everything people believe about you, shaped by what you promise, how you look and sound, what you sell, and how it feels to deal with you. The Full-Spectrum Framework breaks that into eight layers, so you can see where your brand is strong and where it is pulling apart.",
  },
  valueTitle: "What changes when the layers connect",
  values: [
    { title: "Clearer choices", body: "When everyone shares the same answers to \"what do we stand for?\" and \"who decides?\", decisions stop being re-argued. Work moves forward with less rework, and fewer meetings are spent on basics." },
    { title: "A consistent experience", body: "Customers judge you by what they experience, not by what you say. We make sure the promise in your strategy still holds in the offer, the sales conversation, the service, and the follow-up." },
    { title: "Room to grow", body: "A connected brand can take on a new product, market, or team without starting over. New things slot into a structure that people already understand." },
  ],
  differenceRows: [
    { topic: "Your story", before: "Everyone tells their own version of what you do.", after: "One shared story the whole team can repeat." },
    { topic: "Customer experience", before: "The promise in marketing is not the reality in sales or service.", after: "The promise holds at every point of contact." },
    { topic: "Decisions", before: "Brand choices get debated, reversed, or stuck.", after: "Clear owners and rules settle decisions quickly." },
    { topic: "Growth", before: "Every new offer or market adds confusion.", after: "New offers slot into a structure customers already understand." },
  ],
  differenceBeforeLabel: "When the layers are disconnected",
  differenceAfterLabel: "When the layers connect",
  howOutcomeTitle: "After the two-week diagnostic you'll have",
  howSecondaryCta: "Take the free 2-minute check",
  closing: {
    title: "Find the decision holding your brand back.",
    body: "Tell us what is changing. We’ll help you see where the brand is getting in its own way, and what to do next.",
  },
} as const;

export const FRAMEWORK_INTRO = {
  newToBranding: {
    title: "New to branding?",
    body: "A brand is everything people believe about you: what you promise, how you look and sound, what you sell, and how it feels to deal with you. A logo is just one small piece. The eight layers below cover all of it, in the order decisions usually need to be made.",
  },
  howToRead: "Each layer starts with one plain sentence about what it covers. Open any layer to see what we do, what you'd receive, and the signs that it needs attention.",
  intro: "Most agencies work inside one or two layers: a naming project, an identity project, a campaign. Summus works across the whole system. The Full-Spectrum Framework keeps a brand coherent as people, channels, offers, and markets change, because it shows how the layers depend on each other and who decides what.",
  howTheyConnect: {
    title: "How the layers connect",
    body: "The layers aren't a checklist. They work in a loop. Decisions made early guide the layers after them, and what you learn later sends you back to improve the earlier ones.",
    groups: [
      { title: "Decide", layers: "Strategy, Expression, Structure", body: "Settle what the brand stands for, how it presents itself, and how your offers fit together." },
      { title: "Deliver", layers: "Encounter", body: "Make sure customers experience the promise at every point of contact." },
      { title: "Sustain", layers: "Stewardship, Evidence, Season, Governance", body: "Protect the brand, measure it, change it on purpose, and keep decisions accountable." },
    ],
  },
} as const;

export const CONTACT_COPY = {
  title: "Tell us what is changing.",
  intro: "You don't need a formal brief. A short note about what is happening in your business, and what feels wrong with the brand, is enough. A senior member of the practice reads every message.",
  helpfulTitle: "It helps if you can mention",
  helpful: [
    "What is changing in your business: growth, a merger, a new market, a new team.",
    "Where you see the brand breaking down.",
    "Who else would be involved in a decision.",
    "Any timing you're working to.",
  ],
  notSure: "Not sure what to write? Take the [2-minute check](/diagnostic) first, then mention the layer you scored lowest on.",
} as const;
