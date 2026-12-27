/* Content for the redesigned site. Case studies come from the existing case-study pages
   (src/data/backed.ts, src/data/carbazaar.ts and their components). */

export const CONTACT = {
  email: "aanahita.aaria@gmail.com",
  linkedin: "https://www.linkedin.com/in/anahita-aria/",
  behance: "https://www.behance.net/anahitaaria2",
  dribbble: "https://dribbble.com/aria_anahita",
  cv: "/AnahitaAria_SeniorProductDesigner_CV_2026.pdf",
  phone: "+39 351 345 6916",
  location: "Milan, Italy",
};

export type Filter = "fintech" | "system" | "enterprise" | "research";

export interface SiteCase {
  slug: string;
  filters: Filter[];
  meta: string;
  title: string;
  description: string;
  metrics: [string, string][];
  tags: string[];
  image: string;
  /* Case-study page header */
  lead: string;
  facts: [string, string][];
  results: [string, string][];
  accent: string;
}

export const CASES: SiteCase[] = [
  {
    slug: "backed",
    filters: ["fintech", "system"],
    meta: "DeFi governance and vaults · 2024 – present",
    title: "Backed: a DeFi protocol experts respect and first-timers can use",
    description:
      "Vault automation, governance and rebasing yield, redesigned with simple defaults first and advanced controls one click away.",
    metrics: [
      ["7 → 3", "steps in core flows"],
      ["40%", "faster shipping"],
      ["5", "user segments"],
    ],
    tags: ["DeFi", "Governance", "Design system"],
    image: "/media/backed-cover.webp",
    lead:
      "Backed's protocol was powerful, but its interface confused people. Hidden rebasing mechanics, fragmented vault flows and no governance onboarding pushed users away.",
    facts: [
      ["Role", "Product designer, end to end: research, flows, design system, high fidelity"],
      ["Team", "Me and a four-person dev team"],
      ["Timeline", "2024 – present"],
      ["Tools", "Figma variables, HeroUI, Chart.js"],
    ],
    results: [
      ["7 → 3", "steps to deposit, claim rewards or open a vault"],
      ["40%", "faster feature shipping after the design system"],
      ["0 → 1", "governance and NFT rewards, designed from scratch"],
      ["7", "DeFi protocols benchmarked"],
    ],
    accent: "#53B9AB",
  },
  {
    slug: "carbazaar",
    filters: ["enterprise", "research"],
    meta: "B2B luxury car auctions · 2023",
    title: "CarBazaar: five auction sites replaced by one platform for luxury car dealers",
    description:
      "As the only designer, I took it from 10 interviews to a shipped product where dealers find, bid on and request cars in one place.",
    metrics: [
      ["Shipped", "used by dealers"],
      ["3–5 → 1", "auction sites replaced"],
      ["Solo", "designer, 6 weeks"],
    ],
    tags: ["B2B", "Marketplace", "Research"],
    image: "/media/cb-cover.webp",
    lead:
      "Dealers sourced inventory across a patchwork of auction platforms, tracked requests by hand and couldn't see where a request stood. I designed the platform that brings it into one place.",
    facts: [
      ["Role", "Product designer: research, IA, UI and prototype"],
      ["Research", "10 interviews: 5 dealers, 5 platform admins"],
      ["Timeline", "June – August 2023"],
      ["Surfaces", "Dealer dashboard, auctions, requests, admin"],
    ],
    results: [
      ["10", "45-minute interviews across two user groups"],
      ["90%", "of participants struggled with manual searches"],
      ["3–5 → 1", "auction tools consolidated into one hub"],
      ["5", "patterns that set the feature priorities"],
    ],
    accent: "#F5F590",
  },
];

export const MORE_WORK: [string, string, string][] = [
  ["Azki", "B2B2C insurance: 20% → 60% sales conversion", "2022–2023"],
  ["TradeUp, Managy, KPS", "Enterprise SaaS redesign at Neperia", "2023–2024"],
  ["Jammin and Bamano", "Music and parenting social apps", "2021–2022"],
  ["Nutrition app", "Redesign for 20,000+ active users: +60% engagement", "2018–2021"],
];

export const STATS: [string, string][] = [
  ["8+ yrs", "fintech, crypto, enterprise"],
  ["131", "frontend PRs merged"],
  ["≈80%", "faster handoff: ~2 weeks → 1–2 days"],
  ["40+", "components shipped, Figma to code"],
];

export const STEPS = [
  { t: "A token.", l: "Every screen starts with decisions that live in one place: color, spacing, type, radius. Named once, used everywhere." },
  { t: "A component.", l: "Tokens become a button with real states and measured spacing, the same in Figma and in code." },
  { t: "A layout.", l: "Components sit on a grid. The release card takes its place in the product, at every screen width." },
  { t: "Code.", l: "I build it in React with Claude Code. Agents use the system's primitives because a skill and guardrails tell them to." },
  { t: "Shipped.", l: "The card goes live. AI drafts it from the merged PR, a person reviews every field, then it's published." },
];

export const PRINCIPLES: [string, string][] = [
  ["Figma is the start, not the handoff.", "I map the Figma components and tokens to code myself, so nothing drifts between the file and the product."],
  ["Every screen is a component.", "Primitives first, then patterns, then pages. Storybook is where the system lives and gets checked."],
  ["AI follows the system.", "Skills and guardrails teach coding agents to build with our primitives instead of writing raw UI."],
  ["A person approves what ships.", "Wallets and money stay behind human review, feature flags and client approval. AI drafts, people decide."],
];

export const TOOLS: { f: string; t: string; p: string; s: string }[] = [
  { f: "skills/ui-implementation", t: "A skill that builds UI the system's way", p: "Coding agents kept writing raw markup. This skill makes them reach for existing primitives and patterns first.", s: "Claude skill · in daily use" },
  { f: "guardrails/ui-catalog", t: "Guardrails before review", p: "Checks for the UI catalog, primitives and number formatting catch off-system code before a person has to.", s: "ui-catalog · ui-primitives · number-format" },
  { f: "whats-new/media", t: "Feature cards drafted from PRs", p: "An agent drafts a feature card from each shipped PR, with animated, recorded media. A designer approves every card before release.", s: "media layer and AI review · co-built" },
];

export const EXPERIENCE: { when: string; who: string; what: string }[] = [
  { when: "2024 – now", who: "MORS", what: "Senior Product Designer. Two DeFi trading products for institutional traders and advanced retail users: design system 0→1, 40+ components shipped to production with Claude Code, AI agent skills and guardrails, and an AI-assisted release pipeline." },
  { when: "2026", who: "Gold trading platform (confidential)", what: "Product Designer, freelance. Trading, wallet, AI-assisted KYC, junior accounts and a multi-seller marketplace across an iOS/Android app, web app and marketing site." },
  { when: "2023 – 2024", who: "Neperia Group", what: "Product Designer, freelance. Sole designer on three enterprise SaaS products in 6 months; built TradeUp's design system on Radix." },
  { when: "2022 – 2024", who: "Max Holding", what: "Senior Product Designer, then UI/UX Team Lead of 4. Azki insurance: sales conversion 20% → 60%, user errors 40% → 10%." },
  { when: "2021 – 2022", who: "Arsh", what: "UX/UI Designer. Sole designer for Jammin, Bamano and a civic services app, with a design system built from scratch." },
  { when: "2018 – 2021", who: "Earlier", what: "A digital banking product, a nutrition app redesign (+60% engagement), education portals and a design internship." },
];
