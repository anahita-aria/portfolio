/* Content for the redesigned site. Case studies come from the existing case-study pages
   (src/data/backed.ts, src/data/carbazaar.ts and their components). */

export const CONTACT = {
  email: "aanahita.aaria@gmail.com",
  linkedin: "https://www.linkedin.com/in/anahita-aria/",
  behance: "https://www.behance.net/anahitaaria2",
  dribbble: "https://dribbble.com/aria_anahita",
  cv: "/AnahitaAria_ProductDesigner_CV.pdf",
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
  imageBg: string;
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
    imageBg: "var(--slot-b)",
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
    title: "CarBazaar: one place to source, bid and track luxury cars",
    description:
      "Dealers juggled 3 to 5 auction sites. This consolidates them into one dashboard for sourcing, bidding and requests.",
    metrics: [
      ["10", "interviews"],
      ["3–5 → 1", "auction tools"],
      ["6 weeks", "to prototype"],
    ],
    tags: ["B2B", "Research", "Marketplace"],
    image: "/media/cb-cover.webp",
    imageBg: "var(--slot-d)",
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
];

export const STATS: [string, string][] = [
  ["6+ yrs", "fintech, crypto, enterprise"],
  ["10+", "products across 7+ industries"],
  ["1–2 days", "handoff, down from ~2 weeks"],
  ["20→60%", "conversion, insurance panels"],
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
  { f: "whats-new/media", t: "Release cards drafted from PRs", p: "AI reads each shipped PR and proposes the card, copy and media. Every field stays editable until someone approves it.", s: "media layer and AI review · co-built" },
];

export const EXPERIENCE: { when: string; who: string; what: string }[] = [
  { when: "2024 – now", who: "MORS", what: "Senior Product Designer. Institutional DeFi and HFT infrastructure: design system, UI in production, AI agent skills." },
  { when: "2023 – 2024", who: "Neperia Group", what: "Product Designer. Sole designer on 3 enterprise products in 6 months; built the TradeUp design system on Radix." },
  { when: "2022 – 2024", who: "Max Holding", what: "Senior Product Designer, then UI/UX Team Lead of 4. Azki insurance: conversion 20% → 60%, errors 40% → 10%." },
  { when: "2021 – 2022", who: "Arsh", what: "Mid-Level Product Designer. Music, parenting and civic-tech products." },
];
