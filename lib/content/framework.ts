import { Map, Palette, Building2, Users, Shield, BarChart3, RefreshCw, Compass } from "lucide-react";
import type { FrameworkLayer } from "@/types";

export const FRAMEWORK_LAYERS: FrameworkLayer[] = [
  {
    id: 1, slug: "strategy", title: "Strategy", subtitle: "The Blueprint", tagline: "The decisions every other layer depends on.",
    description: "Strategy is the set of decisions that tell everyone what the brand is for. It answers five questions: why you exist beyond making money, who you serve, what you promise them, what makes you the better choice, and what you value when choices get hard. Written down plainly, those answers guide every campaign, price, hire, and product decision that follows.",
    whatWeDo: ["Uncover customer, category, and competitor insight.", "Define purpose, positioning, and promise.", "Articulate values and audience.", "Build the strategic frame that governs voice, structure, and message."],
    deliverables: ["Brand Insight Report", "Purpose & Positioning Statement", "Promise & Values Framework", "Audience Segmentation", "Strategic Frame"],
    process: [
      { phase: "Diagnose", description: "We interview leaders, salespeople, and service teams, and review how the brand is described in decks, pitches, and ads. The gaps between those versions show where strategy is missing." },
      { phase: "Define", description: "We settle purpose, positioning, promise, values, and audience, and test each one against real customer decisions." },
      { phase: "Design", description: "We condense the answers into a one-page strategic frame in plain language, with examples of what it means for choices teams face every week." },
      { phase: "Deploy", description: "We brief the teams that depend on it, check the frame against live decisions, and name the person who owns it." },
    ],
    inDepth: {
      whatItIs: [
        "Strategy is not a slogan or a mission statement on a wall. It is a small set of decisions about the brand's foundation. We use five. Purpose is why the organization exists beyond making money. Positioning is the place you hold in a customer's mind compared with the alternatives. The promise is the one thing customers can count on every time. Values are the behaviors you protect even when it costs you. Audience is who you are for, described as real groups of people with real needs, not as \"everyone\".",
        "A good test: each answer should help someone make a choice. If it can't tell a team to say yes to one thing and no to another, it is too vague to be strategy.",
        "Strategy is built from evidence, not preference. We look at what customers say they need, how competitors present themselves, and what your organization can truly deliver. The answer sits where those three overlap.",
      ],
      whyItMatters: [
        "Every other layer depends on Strategy. Expression needs an idea to express. Structure needs priorities to organize around. Encounter needs a promise to keep. Without it, each team fills the gap with its own version, and the brand starts to fragment.",
        "A clear strategy also makes decisions faster. When a team knows who the brand is for and what it promises, it can say no to good ideas that don't fit, without calling a meeting.",
      ],
      howItConnects: "Strategy feeds Expression (what to say and show), Structure (what to offer and how to name it), and Encounter (what to deliver). Evidence tells you whether the strategy is working, and Governance makes sure it isn't quietly rewritten by whoever speaks loudest.",
    },
    commonMistakes: [
      "Writing a purpose that could belong to any company. If swapping in a competitor's name changes nothing, it isn't specific enough.",
      "Trying to appeal to everyone. A brand for everyone is a brand for no one in particular, and customers can't tell why to pick it.",
      "Treating strategy as a document instead of a decision tool. If teams can't use it on a Tuesday afternoon, it won't change anything.",
    ],
    questionsToAsk: [
      "Could three people on your team describe what you do, and for whom, in the same way?",
      "Who is your brand deliberately not for?",
      "What would you stop doing if your promise were really true?",
    ],
    glossaryTerms: ["positioning", "promise", "brand"],
    signals: ["The team tells a different story.", "Pricing and messaging contradict each other.", "Growth has outpaced identity.", "Campaigns win tactics but lose the plot."],
    outcomes: ["A shared answer to what the brand is for.", "Faster downstream decisions.", "Message discipline across channels.", "A clear north star for the next 3-5 years."],
    faq: [
      { q: "How long does a strategy engagement take?", a: "A focused strategy sprint typically takes three to four weeks." },
      { q: "Do we need a rebrand if our strategy changes?", a: "Not necessarily. We decide which layers genuinely need to change." },
      { q: "Who needs to be involved?", a: "The people who own decisions, customers, and organizational truth." },
      { q: "What happens after strategy?", a: "The strategic frame guides expression, structure, encounters, and stewardship." },
    ],
    plain: "What your brand stands for, who it is for, and why customers should choose you.", problem: ["When strategy is weak, everyone fills the gap with their own version of the story. Sales pitch one thing, marketing says another, and the product team builds a third.", "The cost shows up everywhere downstream: campaigns that win attention but not trust, prices nobody can justify, and endless debates about basics that should already be settled."], icon: Map, accentVar: "--layer-strategy",
  },
  {
    id: 2, slug: "expression", title: "Expression", subtitle: "The Voice", tagline: "Make the strategic idea unmistakable.",
    description: "Expression is how the strategy becomes something people can see, hear, and remember. It includes your name, your visual identity, your voice, and the distinctive assets, such as colors, shapes, phrases, or sounds, that make you recognizable at a glance. Good expression is not decoration. It is the strategic idea made unmistakable.",
    whatWeDo: ["Create the master name and naming frame.", "Build the visual identity and verbal voice.", "Define sensory and motion systems.", "Create distinctive brand assets."],
    deliverables: ["Name Architecture", "Identity System", "Verbal Identity", "Brand Guidelines", "Asset Library"],
    process: [
      { phase: "Diagnose", description: "We audit what you use today across your website, documents, packaging, and channels, and note what customers already recognize and what is inconsistent." },
      { phase: "Define", description: "We turn the strategy into a creative platform: the single idea that every visual and verbal choice will express." },
      { phase: "Design", description: "We develop and test name, identity, and voice options for recognition, clarity, distinction, and fit, then build the chosen direction into a complete system." },
      { phase: "Deploy", description: "We deliver guidelines, templates, and an asset library, and train the people who will use them, so the system survives real use." },
    ],
    inDepth: {
      whatItIs: [
        "Expression has three parts that must work together. The name is what you are called. The visual identity covers logo, color, type, imagery, and motion. The verbal identity is how you write and speak: your tone, key phrases, and the way you explain things.",
        "It also includes distinctive assets. These are the elements people recognize even without your name attached: a color, a shape, a character, a sound, a phrase. Strong brands deliberately build and protect a few of them rather than relying on a logo alone.",
        "Expression is judged by use, not by looks. A system that works in a presentation but breaks on an invoice, a social post, or a sign is unfinished.",
      ],
      whyItMatters: [
        "People decide quickly, and often without thinking. Expression is what they notice first, and it signals who you are for and how far to trust you before they read a word.",
        "It is also a cost issue. A clear system means teams spend less time redoing work, and new material looks like it belongs to the same brand from day one.",
      ],
      howItConnects: "Expression takes its idea from Strategy and takes its rules from Stewardship and Governance, which decide how strictly the system is kept. Structure decides how offers are named, and Encounter is where the expression meets customers in real life.",
    },
    commonMistakes: [
      "Starting with the logo. Choosing a look before the strategic idea is settled produces something attractive that says nothing in particular.",
      "Treating guidelines as the finish line. Guidelines nobody uses don't create consistency. Templates, training, and ownership do.",
      "Changing everything at once. Dropping every existing asset can throw away recognition you have already earned.",
    ],
    questionsToAsk: [
      "If you covered the logo, would customers still recognize your materials?",
      "Does your voice sound the same on your website, in sales emails, and in support replies?",
      "Which two or three assets are truly distinctive to you, and are they used every time?",
    ],
    glossaryTerms: ["verbal-identity", "distinctive-assets", "brand-guidelines"],
    signals: ["Your identity looks interchangeable.", "Teams edit brand assets without a system.", "Your voice changes by channel.", "Distinctive assets are hard to find."],
    outcomes: ["A recognizable expression at every scale.", "Consistent name and visual language.", "Faster creative decisions.", "A distinctive asset system."],
    faq: [{ q: "Is expression a new logo?", a: "A logo is only one asset; expression connects the whole sensory system to strategy." }, { q: "Can we reuse existing assets?", a: "Yes. We first identify what is distinctive, useful, and worth preserving." }, { q: "How do you test expression?", a: "We test recognition, comprehension, distinction, and fit." }, { q: "What happens after launch?", a: "We provide ownership guidance and stewardship tools." }],
    plain: "How your brand looks, sounds, and is named, so people recognize you instantly.", problem: ["When expression is weak, a good idea looks and sounds like everyone else's. Customers can't tell you apart from competitors, and your own teams improvise their own versions.", "Over time the brand becomes a patchwork of logos, tones, and templates that never quite match, and every new piece of work costs more to get right."], icon: Palette, accentVar: "--layer-expression",
  },
  {
    id: 3, slug: "structure", title: "Structure", subtitle: "The Architecture", tagline: "Make the offer easy to understand and choose.",
    description: "Structure is the logic behind your offers. It decides what you sell, how your products, services, and brands relate to each other, what they are called, and how pricing guides customers to the right choice. Good structure makes a growing portfolio easy to understand, easy to buy, and easy to manage.",
    whatWeDo: ["Map the offer portfolio.", "Design brand architecture.", "Create naming and hierarchy.", "Build pricing and partnership ladders."],
    deliverables: ["Portfolio Map", "Brand Architecture", "Naming System", "Offer Ladder", "Pricing Framework"],
    process: [
      { phase: "Diagnose", description: "We list every offer, name, and brand you have today, and watch how real customers move between them. We note overlaps, gaps, and confusing names." },
      { phase: "Define", description: "We decide the role of each offer, and the rules for when something should be a new product, a sub-brand, or a variation." },
      { phase: "Design", description: "We compare architecture options and show the trade-offs plainly, then design the naming system and pricing ladder for the option you choose." },
      { phase: "Deploy", description: "We document the portfolio map and naming rules, so any team launching something new can follow them without starting a debate." },
    ],
    inDepth: {
      whatItIs: [
        "Structure answers a simple question: when a customer looks at everything you offer, can they tell which option is for them? Brand architecture is the way your brands, products, and services are organized and named so people can see how they relate.",
        "There are a few common patterns. Some organizations use one master brand for everything. Some give each business its own brand. Many mix the two. No pattern is right for every company. The right one depends on how different your customers and offers really are.",
        "Structure also covers naming rules and pricing. An offer ladder, a set of options at different levels and prices, helps customers see what they would gain by choosing more, and helps you avoid pricing every deal from scratch.",
      ],
      whyItMatters: [
        "Confusion is expensive. When customers can't tell offers apart, they hesitate, ask for discounts, or choose the cheapest one. Your own teams also spend time explaining the range instead of selling it.",
        "Structure matters most when you grow or merge. Each new product or acquisition either fits a clear logic or adds one more exception. Without rules, the exceptions pile up.",
      ],
      howItConnects: "Structure organizes the priorities set in Strategy, and gets its master name from Expression. Encounter delivers prices and offers to customers, Evidence tells you which parts of the range earn their place, and Governance decides who may create a new name or brand.",
    },
    commonMistakes: [
      "Adding a new name for every new product. Names multiply until nobody, including your team, can explain how they relate.",
      "Setting prices deal by deal. Without a ladder, price stops signaling value and starts signaling who negotiated hardest.",
      "Copying a larger company's architecture. A structure built for a global group may be wrong for your size and customers.",
    ],
    questionsToAsk: [
      "Could a new customer tell, in under a minute, which of your offers is right for them?",
      "Do you have written rules for when something becomes a new product, a sub-brand, or a variation?",
      "If you acquired a company tomorrow, would you know how to name and position it?",
    ],
    glossaryTerms: ["brand-architecture", "naming-system", "offer-ladder"],
    signals: ["Customers cannot explain your portfolio.", "Products overlap and compete.", "Pricing is improvised.", "Teams create workarounds for a complicated structure."],
    outcomes: ["A clear customer journey.", "Less internal overlap.", "Simpler price choices.", "A scalable offer portfolio."],
    faq: [{ q: "What is brand architecture?", a: "It is the system that organizes master brands, sub-brands, services, and offers." }, { q: "Do you replace all names?", a: "No. We preserve what works and change what creates confusion." }, { q: "How do you address pricing?", a: "We connect value, tier, margin, and customer choice." }, { q: "What if acquisitions complicate the model?", a: "We make the logic explicit before decisions harden." }],
    plain: "How your products, services, sub-brands, and prices fit together.", problem: ["When structure is weak, customers can't tell which offer is meant for them. Products overlap, names multiply, and prices get set one deal at a time.", "Buyers hesitate or choose the cheapest option because the logic of your range is hard to see, and your own team spends its energy explaining it."], icon: Building2, accentVar: "--layer-structure",
  },
  {
    id: 4, slug: "encounter", title: "Encounter", subtitle: "The Experience", tagline: "Ensure the promise holds in every real moment.",
    description: "Encounter is what customers actually experience. It covers every point of contact, from the first ad or conversation to onboarding, service, billing, and renewal. This is where the brand promise is either kept or broken, so Encounter turns what you say into what you do.",
    whatWeDo: ["Map the end-to-end customer journey.", "Optimize channels and sales moments.", "Design service and communication behaviors.", "Build retention and community programs."],
    deliverables: ["Journey Map", "Channel Plan", "Sales Enablement", "Service Standards", "Retention Program"],
    process: [
      { phase: "Diagnose", description: "We map the customer journey from first contact to long-term relationship, across every channel and team, and find where the promise breaks: handoffs, mixed messages, and moments where customers drop away." },
      { phase: "Define", description: "We set the standards for what customers should be able to count on at each key moment, tied directly to the brand promise." },
      { phase: "Design", description: "We design the channel roles, sales and service standards, and retention moments that deliver those standards consistently." },
      { phase: "Deploy", description: "We equip the people who deliver them with practical tools and training, and agree the few measures that show whether the experience is holding." },
    ],
    inDepth: {
      whatItIs: [
        "A touchpoint is any moment a customer meets your brand: an ad, a website visit, a sales call, a contract, an invoice, a support chat. The customer journey is the path through all of them. Encounter is the work of making that whole path match your promise.",
        "Encounter includes obvious moments like sales and service, and quiet ones that matter just as much: how quickly you reply, how clearly you bill, what happens when something goes wrong. Customers remember how they were treated, not what your guidelines say.",
        "It also depends on people. A strong encounter needs clear standards, the right tools, and teams who understand why the standards matter.",
      ],
      whyItMatters: [
        "This is where many brands are won or lost. A promise made in marketing and broken in service doesn't just fail once. It teaches customers not to believe you next time.",
        "Encounter is also where brand and revenue meet. Consistent, clear experiences make it easier to win customers and keep them, and inconsistent ones make every sale harder.",
      ],
      howItConnects: "Encounter delivers the promise from Strategy, uses the identity from Expression, and presents the offers organized by Structure. Stewardship builds the culture that makes good behavior normal, and Evidence measures whether experiences are working.",
    },
    commonMistakes: [
      "Fixing the marketing but not the handoff. Customers still hit the same broken moment, now with higher expectations.",
      "Designing channels one at a time. Sales, service, and digital teams each improve their own part, and the customer still feels the seams between them.",
      "Treating complaints as isolated incidents instead of signals of where the journey breaks.",
    ],
    questionsToAsk: [
      "Where does your promise first stop being true: in the sales call, in onboarding, or in support?",
      "Would a customer get the same answer from sales, support, and your website?",
      "Do your frontline teams know what the brand promises, and what to do when they can't deliver it?",
    ],
    glossaryTerms: ["touchpoint", "customer-journey", "promise"],
    signals: ["Customers get inconsistent answers.", "Marketing promises more than service delivers.", "Leads drop between channels.", "Retention depends on heroes rather than systems."],
    outcomes: ["A consistent experience.", "Higher conversion and retention.", "Clear channel roles.", "Service behavior customers can feel."],
    faq: [{ q: "Does encounter include digital products?", a: "Yes. Any designed touchpoint is in scope." }, { q: "Do you redesign operations?", a: "We identify brand-critical operating changes and work with delivery teams." }, { q: "How do you measure improvement?", a: "We select leading and lagging signals before design." }, { q: "When should we begin?", a: "Begin before a campaign or launch, when promises are still adjustable." }],
    plain: "What customers experience each time they meet you: ads, sales, service, and support.", problem: ["When encounter is weak, the promise made in marketing isn't kept in the sales call, the onboarding, or the support inbox. Customers notice the gap before you do.", "The result is leads that drop between channels, customers who leave quietly, and a brand that depends on a few heroic individuals to hold it together."], icon: Users, accentVar: "--layer-encounter",
  },
  {
    id: 5, slug: "stewardship", title: "Stewardship", subtitle: "The Guardian", tagline: "Protect the brand while the organization grows.",
    description: "Stewardship is how the people inside your organization look after the brand over time. It covers culture, standards, legal protection, risk, and the time and resources to keep the brand healthy. A brand without stewardship depends on whoever happens to care the most.",
    whatWeDo: ["Build brand-led culture.", "Establish governance and standards.", "Protect legal and reputational interests.", "Design ongoing resources and training."],
    deliverables: ["Governance Model", "Brand Charter", "Training Program", "Legal Playbook", "Stewardship Calendar"],
    process: [
      { phase: "Diagnose", description: "We find out who actually looks after the brand today, what gets ignored, and where risks such as legal gaps or inconsistent use are building." },
      { phase: "Define", description: "We set the standards, responsibilities, and escalation paths that protect the brand, and agree what is protected strictly and what can stay flexible." },
      { phase: "Design", description: "We build the training, onboarding, toolkits, and review routines that make the standards easy to follow." },
      { phase: "Deploy", description: "We start the routines, support your team through the first cycles, and plan for the point where your team can run them alone." },
    ],
    inDepth: {
      whatItIs: [
        "Stewardship is the day-to-day care of the brand. It includes protecting what is legally yours, such as names, marks, and key assets, and managing risks such as misuse, misleading claims, or a crisis.",
        "It also covers culture. How people inside the organization behave, hire, and make trade-offs shows up in the customer's experience sooner or later. Stewardship sets those behaviors on purpose rather than by accident.",
        "Stewardship and Governance are close neighbors. A simple way to tell them apart: Stewardship is about care, meaning protection, training, and resources. Governance is about authority, meaning who decides.",
      ],
      whyItMatters: [
        "Brands are rarely damaged by one dramatic event. They erode through small lapses: an outdated template, a new hire who was never briefed, a partner using the logo wrongly. Stewardship catches those early.",
        "It also reduces the load on a few people. When standards, training, and routines exist, the brand no longer depends on one passionate person to keep it consistent.",
      ],
      howItConnects: "Stewardship protects what Expression creates and what Strategy decides, and it makes Encounter reliable by shaping behavior. Governance gives stewards the authority to act, and Evidence shows whether the care is working.",
    },
    commonMistakes: [
      "Writing guidelines and assuming the job is done. Without training and routines, guidelines are ignored.",
      "Giving someone responsibility without authority. Stewards who can't say no to a brand violation can't protect anything.",
      "Waiting for a crisis to decide who is in charge. By then, the decision path needs to exist already.",
    ],
    questionsToAsk: [
      "Who, by name, is responsible for protecting the brand day to day?",
      "What happens when a new team member or partner needs to use the brand?",
      "If something went wrong publicly tomorrow, who would decide what to say?",
    ],
    glossaryTerms: ["stewardship", "brand-guidelines"],
    signals: ["Nobody owns brand decisions.", "Guidelines live outside daily work.", "Legal and marketing decisions conflict.", "New teams invent local standards."],
    outcomes: ["Clear decision ownership.", "A durable internal brand culture.", "Lower brand risk.", "A faster approval system."],
    faq: [{ q: "Is stewardship only compliance?", a: "No. It includes culture, capability, governance, and accountability." }, { q: "Do you run the brand ongoing?", a: "We can provide fractional stewardship or establish the internal model." }, { q: "How do you reduce approval friction?", a: "By putting decisions close to accountable owners." }, { q: "What about ethics?", a: "Ethical constraints are built into the brand system." }],
    plain: "How your people protect and look after the brand every day: culture, rules, legal, and risk.", problem: ["When stewardship is weak, the brand depends on whoever happens to care most. Guidelines sit in a folder nobody opens, and new teams invent their own standards.", "A single mistake, from a legal gap to a badly handled crisis, can then do outsized damage because nobody was clearly responsible for preventing it."], icon: Shield, accentVar: "--layer-stewardship",
  },
  {
    id: 6, slug: "evidence", title: "Evidence", subtitle: "The Proof", tagline: "Measure what matters and learn faster.",
    description: "Evidence is how you know whether the brand is working. It sets up a small number of meaningful measures, gathers real feedback from customers and teams, and builds a habit of learning from the results. Without it, brand decisions rest on opinion, and the loudest voice wins.",
    whatWeDo: ["Define leading indicators.", "Track lagging outcomes.", "Build brand measurement systems.", "Conduct audits and equity reviews."],
    deliverables: ["Measurement Map", "Brand Dashboard", "Equity Study", "Audit Program", "Learning Loop"],
    process: [
      { phase: "Diagnose", description: "We review what you measure today and what you ignore, and check whether any of the numbers connect to a brand decision." },
      { phase: "Define", description: "We choose a short list of measures that reflect the promise, such as how customers describe you, whether they choose you, and whether your teams are aligned." },
      { phase: "Design", description: "We set up simple ways to collect them, using your existing data where possible, and a regular review so results lead to action." },
      { phase: "Deploy", description: "We run the first review with your team, show how to read the results, and agree what changes when a measure moves." },
    ],
    inDepth: {
      whatItIs: [
        "Evidence is the learning system of the brand. It combines numbers, such as sales, retention, and price achieved, with what people say, such as customer interviews, survey comments, and the reasons deals are won or lost.",
        "It also looks inward. A brand can only be delivered consistently if teams understand it, so alignment inside the organization is worth measuring too.",
        "The goal isn't more dashboards. It is a few measures that someone owns and uses to decide what to do next. Brand equity, the value a brand has built in people's minds, can't be seen directly, so we use several signals together rather than a single score.",
      ],
      whyItMatters: [
        "Brand work competes for budget with everything else. Showing what it changes makes it easier to defend and to improve.",
        "Evidence also protects you from comfortable stories. It shows which parts of the brand customers actually value, and which parts only the team believes in.",
      ],
      howItConnects: "Evidence tests whether Strategy's promise holds, whether Expression is recognized, whether Structure is understood, and whether Encounter delivers. What it learns flows to Season, which decides when to change, and to Governance, which decides who acts.",
    },
    commonMistakes: [
      "Measuring only what is easy to count, such as clicks, and ignoring what matters, such as why customers choose you.",
      "Collecting data nobody reviews. A measure with no owner and no decision attached is noise.",
      "Judging a brand on short-term results alone. Some brand effects take time to appear.",
    ],
    questionsToAsk: [
      "Which two or three numbers would tell you your brand is getting stronger or weaker?",
      "When did customer feedback last change a decision?",
      "Do you know why customers choose you over the alternatives, in their own words?",
    ],
    glossaryTerms: ["brand-equity"],
    signals: ["Teams rely on anecdotes.", "Activity is measured without impact.", "Success means different things.", "Brand investment is hard to defend."],
    outcomes: ["Clearer investment choices.", "A brand dashboard leaders use.", "Reliable learning loops.", "Better evidence for change."],
    faq: [{ q: "Do you run tracking studies?", a: "Yes, when they answer a decision that matters." }, { q: "Can evidence quantify brand value?", a: "We use appropriate commercial and equity measures." }, { q: "How much data is enough?", a: "Enough to make a decision and improve the next one." }, { q: "Do you replace analytics teams?", a: "No. We connect brand and commercial measures." }],
    plain: "How you measure whether the brand is working, and what you learn from it.", problem: ["When evidence is weak, brand decisions are made on opinion, and the loudest voice wins. Activity gets counted, but nobody can say what it achieved.", "Brand investment becomes hard to defend in budget conversations, and the same mistakes get repeated because nothing is learned between projects."], icon: BarChart3, accentVar: "--layer-evidence",
  },
  {
    id: 7, slug: "season", title: "Season", subtitle: "The Evolution", tagline: "Change without losing the core.",
    description: "Season is how a brand changes over time without losing what works. It guides decisions about when to refresh, rebrand, reorganize, or prepare for a merger or new market, so change is deliberate rather than accidental or panicked.",
    whatWeDo: ["Diagnose lifecycle stage.", "Choose refresh or rebrand.", "Plan mergers and acquisitions.", "Build transformation roadmaps."],
    deliverables: ["Change Diagnosis", "Refresh / Rebrand Decision", "Transition Plan", "Integration Framework", "Future Roadmap"],
    process: [
      { phase: "Diagnose", description: "We assess where your brand is in its life: what customers still value, what has stopped fitting the business, and what is driving the pressure to change." },
      { phase: "Define", description: "We decide the level of change that fits, whether that is leaving it alone, refreshing it, rebranding it, or restructuring it, and we show the reasoning." },
      { phase: "Design", description: "We plan the transition: what to keep, what to retire, in what order, and how to tell customers and teams." },
      { phase: "Deploy", description: "We guide delivery in the layers that need to change and hold the rest steady, so the change doesn't spread further than it needs to." },
    ],
    inDepth: {
      whatItIs: [
        "Every brand moves through seasons: launch, growth, maturity, and sometimes a turning point caused by a new market, a merger, a change in customers, or a shift in the business itself.",
        "Season is about choosing the right level of change. A refresh updates how the brand looks and sounds while keeping its core idea. A rebrand changes the core idea, and usually the name or identity as well. Reorganizing the structure, for example after a merger, changes how brands and offers relate.",
        "We use a simple test. Ask what problem you are trying to solve, how much recognition you would give up, and what the change would cost. If the core idea still works, a refresh is usually enough.",
      ],
      whyItMatters: [
        "Change done badly is expensive. A rebrand that isn't needed throws away recognition. A refresh that is too timid leaves the real problem in place.",
        "Mergers and growth make this more urgent. Two identities sitting side by side, with no plan for how they become one, confuse customers and staff.",
      ],
      howItConnects: "Season decides how much change is needed. The work then lands in whichever layer is responsible: Strategy for a new direction, Expression for a new look, Structure for a new portfolio. Evidence tells you when it is time to look again, and Governance keeps the change under control.",
    },
    commonMistakes: [
      "Rebranding to solve a problem that isn't about the brand, such as a weak product or poor service.",
      "Waiting until the brand is badly out of date. Small, regular adjustments are cheaper than a rescue.",
      "Announcing change to customers before your own people understand it.",
    ],
    questionsToAsk: [
      "What is the actual problem you want change to fix?",
      "What do customers recognize and value about you that you would hate to lose?",
      "Is there a merger, new market, or product line coming that your current brand can't handle?",
    ],
    glossaryTerms: ["rebrand-vs-refresh", "brand-equity"],
    signals: ["The brand feels old but has equity.", "A merger has created confusion.", "A category shift is underway.", "Teams disagree about whether to refresh or rebrand."],
    outcomes: ["A clear change decision.", "Preserved hard-won equity.", "A realistic transition plan.", "A bridge to the next stage."],
    faq: [{ q: "Should we refresh or rebrand?", a: "We compare the problem, the equity, and the cost of change." }, { q: "How do you handle mergers?", a: "We establish architecture and transition rules before expression changes." }, { q: "Can we evolve gradually?", a: "Yes. Season makes the sequence explicit." }, { q: "Does change require all eight layers?", a: "Only the layers actually affected receive work." }],
    plain: "How the brand changes over time, through a refresh, rebrand, or merger, without losing what works.", problem: ["When season is weak, change happens by accident or by panic. A brand is left to look dated, or it is thrown away in a rebrand that discards years of recognition.", "Mergers and growth make this worse: two identities sit side by side with no plan for how they become one."], icon: RefreshCw, accentVar: "--layer-season",
  },
  {
    id: 8, slug: "governance", title: "Governance", subtitle: "The Operating System", tagline: "Turn the framework into accountable practice.",
    description: "Governance decides who has the authority to make each brand decision, how decisions are reviewed, and how disagreements are settled. It turns the framework into accountable practice, so the system stays coherent as teams, agencies, and partners change.",
    whatWeDo: ["Map decision rights.", "Create review and escalation models.", "Connect governance to delivery.", "Establish partner and team standards."],
    deliverables: ["Decision Rights Map", "RACI for Brand", "Review Cadence", "Escalation Paths", "Governance Toolkit"],
    process: [
      { phase: "Diagnose", description: "We find where brand decisions get stuck, reversed, or made by default, and who actually has the final say today." },
      { phase: "Define", description: "We set decision rights: who decides, who must be consulted, and who is informed for each kind of brand decision." },
      { phase: "Design", description: "We build simple review routines, escalation paths, and tie-break rules for decisions that cross several layers." },
      { phase: "Deploy", description: "We introduce the model, run it on live decisions, and adjust it so that it speeds work up instead of slowing it down." },
    ],
    inDepth: {
      whatItIs: [
        "Governance is the answer to \"who decides?\" It covers decision rights, meaning who can make, approve, or overrule a given kind of decision, and the routines that keep decisions consistent over time.",
        "It also settles disagreements before they happen. Our Tie-Break Rules show how: when a topic touches several layers, such as price or naming, one layer is named as the place where the decision lives.",
        "Good governance is light. It adds clarity, not paperwork. People should be able to get a quick answer to routine questions, and know when a decision needs to go up.",
      ],
      whyItMatters: [
        "Without clear decision rights, the same decision is reopened in every meeting, work waits in approval queues, and agencies and regional teams pull in different directions.",
        "Governance is also what makes the other seven layers last. Strategy, expression, and structure can all be done well and still drift apart within a year if nobody owns them.",
      ],
      howItConnects: "Governance sits across all the layers. It gives Stewardship the authority to act, settles which layer owns a decision that crosses several, and acts on what Evidence and Season reveal.",
    },
    commonMistakes: [
      "Making approvals heavy for everything. When every decision needs sign-off, people work around the process.",
      "Leaving decision rights unwritten. If they live in people's heads, they disappear when those people leave.",
      "Having no way to resolve disputes. Without a tie-break, the most senior or loudest person decides, and results become inconsistent.",
    ],
    questionsToAsk: [
      "For a brand decision that crosses teams, can you say who has the final say?",
      "How often does a decision get reopened after it was made?",
      "Where is it written down who can approve a new name, a new template, or an exception?",
    ],
    glossaryTerms: ["governance", "decision-rights"],
    signals: ["Decisions get revisited repeatedly.", "Agencies and teams work at cross-purposes.", "Accountability is unclear.", "Brand work waits for approval."],
    outcomes: ["Fewer stalled decisions.", "Clear accountability.", "A repeatable operating rhythm.", "Consistent partner delivery."],
    faq: [{ q: "How is governance different from stewardship?", a: "Stewardship protects the brand; governance defines how decisions are made." }, { q: "Do you create rigid committees?", a: "No. We design the lightest system that creates accountability." }, { q: "Who should own governance?", a: "The senior role with authority over brand outcomes." }, { q: "Can governance be implemented gradually?", a: "Yes. We prioritize the decisions that create the most friction." }],
    plain: "Who gets to decide what, so brand decisions don't stall or get reversed.", problem: ["When governance is weak, nobody knows who has the final say. The same decision is reopened in every meeting, and work waits in approval queues.", "Agencies, regional teams, and partners then pull in different directions, and the people who care most about the brand burn out refereeing."], icon: Compass, accentVar: "--layer-governance",
  },
];

export const getLayer = (slug: string): FrameworkLayer | undefined =>
  FRAMEWORK_LAYERS.find((layer) => layer.slug === slug);
