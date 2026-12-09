export const BRAND_BASICS = {
  metaTitle: "Brand Basics: What a Brand Is and How It Works",
  metaDescription: "A plain-language guide to what a brand is, why brands come apart as organizations grow, and how eight connected layers keep one together.",
  heroEyebrow: "Brand Basics",
  heroTitle: "What a brand is, and why it comes apart",
  heroIntro: "You don't need a marketing background to run a strong brand. You need a clear picture of what a brand is made of and where it tends to break. This guide gives you that picture in about ten minutes.",
  sections: [
    {
      id: "what-is-a-brand",
      eyebrow: "The basics",
      title: "What a brand actually is",
      paragraphs: [
        "A brand is everything people believe about you. It's what a customer thinks, feels, and expects when they hear your name, and it's built from what you promise, how you look and sound, what you offer and charge, and what it's like to deal with you.",
        "That is why a brand is not a logo. A logo is a label. It helps people recognize you, but it can't make a confusing offer clear or a poor service experience good. If the promise and the reality don't match, customers believe the reality.",
        "It's also why a brand isn't only the marketing team's job. Salespeople, support staff, finance, and product teams all create the brand every day through what they say and do.",
      ],
    },
    {
      id: "why-brands-fragment",
      eyebrow: "The problem",
      title: "Why brands come apart as organizations grow",
      paragraphs: [
        "A new organization has one brand, because a few people make every decision. As it grows, more people make more decisions in more places: a new product, a new market, a regional team, an agency, an acquisition.",
        "Each decision may be sensible on its own. But if there's no shared answer to \"what do we stand for?\" and no clear owner for brand decisions, the pieces start to disagree. Sales tells one story and marketing tells another. Two products look unrelated. The website promises something support can't deliver.",
        "This is called fragmentation. It rarely happens through one big mistake. It happens through many small contradictions, and each one makes the next decision harder.",
        "The cost is real, even when it's hard to measure: customers hesitate, teams repeat the same debates, work gets redone, and new offers confuse more than they help.",
      ],
    },
    {
      id: "a-system",
      eyebrow: "The idea",
      title: "Treat the brand as a system, not a project",
      paragraphs: [
        "Most advice treats branding as a project with a start and an end: choose a name, design a logo, launch. But brand decisions never stop, because the organization never stops changing.",
        "A system is different. It has parts that depend on each other, clear owners for each part, and a way to keep working as things change. When you improve one part, you can see what else it affects.",
        "The Full-Spectrum Framework is a way to see your brand as a system. It names the eight parts every brand has, shows how they connect, and makes it clear who decides what.",
      ],
    },
    {
      id: "eight-layers",
      eyebrow: "The framework",
      title: "The eight layers in one minute",
      paragraphs: [
        "Each layer answers one question. Read them in order and you'll see how the answer to one becomes the starting point for the next.",
        "You rarely need to work on all eight at once. The skill is knowing which layers are holding you back right now.",
      ],
    },
    {
      id: "myths",
      eyebrow: "Common myths",
      title: "Five myths that cost organizations money",
      paragraphs: [],
    },
    {
      id: "where-to-start",
      eyebrow: "Next steps",
      title: "Where to start",
      paragraphs: [
        "Start by noticing the signs: teams describing the business differently, customers confused about which offer to choose, marketing promising more than service delivers, a brand that hasn't kept up with growth, or decisions that keep getting reopened.",
        "Then find out which layers are involved. Our free 2-minute check scores each of the eight layers and shows the ones to look at first. For a deeper look, the two-week Brand Diagnostic reviews all eight layers with the people who run, sell, and serve the brand.",
      ],
    },
  ],
  layers: [
    { slug: "strategy", title: "Strategy", question: "What does the brand stand for, who is it for, and why should customers choose it?" },
    { slug: "expression", title: "Expression", question: "How does the brand look, sound, and get named, so people recognize it?" },
    { slug: "structure", title: "Structure", question: "How do your products, services, brands, and prices fit together?" },
    { slug: "encounter", title: "Encounter", question: "What does a customer actually experience when they meet the brand?" },
    { slug: "stewardship", title: "Stewardship", question: "How do your people protect and look after the brand every day?" },
    { slug: "evidence", title: "Evidence", question: "How do you know whether the brand is working?" },
    { slug: "season", title: "Season", question: "How does the brand change over time without losing what works?" },
    { slug: "governance", title: "Governance", question: "Who has the authority to decide what, and how are disagreements settled?" },
  ],
  myths: [
    { myth: "We need a new logo.", truth: "A new logo only fixes the problem if the problem is the logo. Usually the problem is an unclear strategy or a disconnected experience, and a new logo paints over it." },
    { myth: "Branding is a marketing task.", truth: "Marketing shapes how a brand is presented. Every team shapes how it is experienced. Strategy and decision-making belong to leadership." },
    { myth: "Brand guidelines will keep us consistent.", truth: "Guidelines describe what assets should look like. They don't settle who decides when something is unclear. That takes ownership and decision rules." },
    { myth: "A rebrand will reset everything.", truth: "A rebrand can throw away recognition you've spent years building. Sometimes a refresh or a fix in one layer is enough." },
    { myth: "Brand results can't be measured.", truth: "Not every effect is easy to count, but you can track meaningful signals: how customers describe you, whether they choose you, and whether your teams are aligned. The Evidence layer exists for this." },
  ],
  cta: {
    diagnostic: "Take the free 2-minute check",
    framework: "Explore the framework",
  },
} as const;
