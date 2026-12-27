export const personalInfo = {
  name: "Anahita Aria",
  title: "Senior Product Designer | Fintech & Crypto · Design Systems | Shipping designs to production with AI",
  tagline:
    "I design fintech and crypto products that ship, scale, and move metrics.",
  bio: "Senior Product Designer with 8+ years of experience designing fintech, DeFi, insurance and enterprise products for institutional and retail users. With a Master's in Artificial Intelligence and a Bachelor's in Software Engineering, I design with a clear picture of what engineering can build, and I ship my own UI to production with Claude Code and the Figma MCP. Track record of building design systems from scratch, writing the AI workflows that keep coding agents on-system, and leading a team of 4 designers.",
  specialization:
    "Making complex, technical, highly-regulated products feel intuitive — crypto wallets, banking flows, B2B cockpits.",
  lookingFor: [
    "Hiring a Senior/Lead Product Designer in Germany or the Netherlands (fintech, crypto, AI-first products)",
    "Building something complex that needs to feel simple",
    "Curious about AI-powered design workflows",
  ],
  contact: {
    email: "aanahita.aaria@gmail.com",
    phone: "+39 351 345 6916",
    linkedin: "anahita-aria",
    location: "Milan, Italy",
    relocation: "Open to relocation: Germany, Netherlands",
    portfolio: "https://www.behance.net/anahitaaria2",
  },
  stats: [
    { value: "80%", label: "Faster design-to-dev handoff", sub: "via Figma MCP + Claude" },
    { value: "3×", label: "Insurance sales conversion", sub: "Azki B2B2C platform" },
    { value: "40+", label: "Production components shipped", sub: "Figma-to-code with AI" },
  ],
  education: [
    {
      degree: "Master's Degree in Artificial Intelligence",
      school: "Kharazmi University",
      years: "2020 – 2022",
    },
    {
      degree: "Bachelor's Degree in Software Engineering",
      school: "Shahid Chamran University of Ahvaz",
      years: "2014 – 2018",
    },
  ],
  publications: [
    {
      label: "IEEE Publication",
      title: "ResViT: A Hybrid Model for Robust Deepfake Video Detection",
      venue: "IEEE International Conference CSR 2025",
      status: "Published",
      link: "https://ieeexplore.ieee.org/document/11130110",
    },
  ],
  languages: [
    { name: "Persian / Farsi", level: "Native" },
    { name: "English", level: "Fluent (professional working proficiency)" },
    { name: "Italian", level: "A1" },
    { name: "German", level: "A1, actively learning" },
  ],
  skills: {
    design: [
      "Product Design",
      "UX/UI Design",
      "Design Systems",
      "Interaction Design",
      "Information Architecture",
      "Wireframing",
      "Prototyping",
      "Responsive Design",
    ],
    research: [
      "Competitive Audits",
      "Usability Testing",
      "User Interviews",
      "User Research",
      "User Flows",
      "Journey Mapping",
    ],
    technical: [
      "Claude Code",
      "Figma MCP Server",
      "AI Agent Skills",
      "Design-to-Code",
      "Storybook",
      "Git & GitHub",
      "Tokens Studio",
      "Figma, FigJam, Miro",
    ],
  },
  // Legacy fields kept for backward compatibility with existing components
  softSkills: [
    "Problem Solving",
    "Empathy",
    "Adaptability",
    "Team Working",
    "Collaboration",
    "Communication",
  ],
  hardSkills: [
    "Product Design",
    "UX/UI Design",
    "Design Systems",
    "Interaction Design",
    "Information Architecture",
    "Wireframing",
    "Prototyping",
    "Responsive Design",
    "User Research",
    "Competitive Audits",
    "Usability Testing",
    "User Flows",
    "Journey Mapping",
    "Design Thinking",
  ],
  tools: {
    "AI & Design-to-Code": ["Claude", "Figma MCP Server", "KlingAI"],
    "UI Design": ["Figma", "Sketch", "Adobe XD", "Adobe Illustrator"],
    "Design System": ["Tokens Studio", "Storybook", "Git"],
    "Research & Collaboration": ["Miro", "FigJam", "Maze", "Lookback"],
  },
};

export interface Experience {
  role: string;
  location: string;
  company: string;
  companyUrl?: string;
  duration: string;
  description: string;
  skills: string[];
  products?: string[];
}

export const experiences: Experience[] = [
  {
    role: "Senior Product Designer",
    location: "Milan, Italy (Remote)",
    company: "MORS",
    companyUrl: "https://www.linkedin.com/company/mors-llc/",
    duration: "January 2024 – Present",
    description:
      "Specialized technology firm at the intersection of high-frequency trading and blockchain infrastructure, building institutional entry into DeFi. I lead end-to-end product design for two DeFi trading products used by institutional traders and advanced retail users, in a 3-person design team. I built the design system from scratch (Tokens Studio foundations, components mapped 1:1 to shadcn, Radix, HeroUI and Chart.js) and ship 40+ components to production myself with Claude Code and the Figma MCP: handoff went from ~2 weeks to 1–2 days. I wrote a UI-implementation skill and guardrails that keep AI coding agents on the design system, built an AI-assisted release pipeline in which an agent drafts feature cards from shipped PRs with animated, recorded media and a designer approves each one, so plain-text release notes became visual, interactive feature cards, designed 10+ core flows for complex DeFi mechanics, and mentor a designer on the team.",
    skills: ["Design Systems", "Tokens Studio", "Claude Code", "Figma MCP", "AI Agent Skills", "DeFi UX", "Institutional UX", "Design-to-Code"],
    products: ["Backed"],
  },
  {
    role: "Product Designer (Freelance)",
    location: "Remote",
    company: "Gold Trading Platform (Confidential)",
    duration: "June 2026 – November 2026",
    description:
      "Precious-metals trading and investment platform: iOS/Android app, a web app mirroring the mobile experience, and the marketing website. I designed the core product end to end (gold, silver and copper trading, wallet and portfolio, AI-assisted KYC with progressive verification, junior accounts and a multi-seller marketplace), ran competitive UX research across 20+ products, and built the design system, icon library and chart library as connected Figma libraries.",
    skills: ["Fintech", "Mobile", "Marketplace", "KYC", "Competitive Research", "Design System"],
  },
  {
    role: "Product Designer (Freelance)",
    location: "Italy (On-site)",
    company: "Neperia Group",
    companyUrl: "https://www.linkedin.com/company/neperia-group-srl/",
    duration: "September 2023 – February 2024",
    description:
      "Italian IT company specializing in software intelligence and digital transformation. Sole designer modernizing three enterprise SaaS products in 6 months: TradeUp (agro-trading), Managy (business operations) and KPS (software intelligence). Redesigned 60–100 data-heavy screens from discovery to engineering handoff, and built TradeUp's design system with 20–40 Radix-based components.",
    skills: ["Design System", "Radix UI", "Enterprise UX", "Data-Heavy Interfaces", "Figma", "Engineering Handoff"],
    products: ["TradeUp", "Managy", "KPS"],
  },
  {
    role: "Senior Product Designer → UI/UX Team Lead",
    location: "Dubai, UAE (Hybrid), then Remote",
    company: "Max Holding",
    companyUrl: "https://www.linkedin.com/company/maxholding/",
    duration: "November 2022 – January 2024",
    description:
      "Holding company with products in insurance, crypto, automotive, food delivery and media asset management. As Senior Product Designer (Nov 2022 – Sep 2023) I led design for Azki, a B2B2C insurance platform: sales conversion rose from 20% to 60%, user errors fell from 40% to 10%, and 70% of back-office teams moved off legacy workflows. I designed a dealership platform and contributed to 5 product launches across 5 industries. As UI/UX Team Lead (Oct 2023 – Jan 2024, freelance) I led a team of 4 designers after relocating to Italy.",
    skills: ["Team Leadership", "B2B2C Design", "Design System", "Usability Testing", "User Flows", "Prototyping"],
    products: ["Azki", "CarBazaar"],
  },
  {
    role: "UX/UI Designer",
    location: "Remote (Lausanne, Switzerland)",
    company: "Arsh",
    duration: "October 2021 – November 2022",
    description:
      "Sole designer for three products: Jammin (music collaboration and social platform), Bamano (parenting social app) and a civic services app. Led end-to-end redesigns from discovery to high-fidelity UI, built the main product's design system from scratch, and ran user interviews, usability tests and competitive audits.",
    skills: ["End-to-End Design", "User Research", "Usability Testing", "Design System", "Competitive Audits", "Prototyping"],
    products: ["Jammin", "Bamano", "Civic services app"],
  },
];

export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  color: string;
  image?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "backed",
    title: "Backed",
    subtitle: "DeFi Governance & Vault Platform",
    category: "Web App",
    description:
      "A DeFi platform where I redesigned vault automation, governance, and rebasing yield mechanics. The interface now serves first-time DeFi users and experts on the same screen: simple defaults visible first, advanced controls one click away.",
    color: "#53B9AB",
    image: "/projects/backed/card-cover.png",
  },
  {
    slug: "carbazaar",
    title: "CarBazaar",
    subtitle: "B2B Luxury Car Auction Platform",
    category: "Web App",
    description:
      "A B2B platform I designed for European luxury car dealers. The old workflow meant juggling 3 to 5 separate auction sites with inconsistent data. This consolidates them into one place where dealers can source, bid, and track requests from a single dashboard.",
    color: "#1E3A5F",
    image: "/projects/carbazaar.png",
  },
];
