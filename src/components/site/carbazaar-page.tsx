"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CarbazaarProcess } from "@/components/site/carbazaar-process";

/* The design half of the case study: animated IA, visual system, wireframes, screens, gallery, prototype */
const CarbazaarCaseStudy = dynamic(
  () => import("@/components/case-studies/carbazaar").then((m) => m.CarbazaarCaseStudy),
  { loading: () => <div className="py-20 text-center text-text-muted">Loading...</div> }
);

/* CarBazaar's own yellow replaces the site accent everywhere inside the case study */
const BRAND = {
  "--accent": "#F5F590",
  "--accent-ink": "#0B0B0D",
  "--accent-soft": "rgba(245,245,144,.14)",
} as React.CSSProperties;

const FACTS: [string, string][] = [
  ["My role", "Sole product designer, research to handoff"],
  ["Team", "1 product manager, 3 developers"],
  ["Timeline", "6 weeks of design, June – August 2023"],
  ["Users", "Luxury car dealers and platform admins"],
];

const TLDR: [string, string][] = [
  ["Problem", "Dealers lost hours a week checking several auction sites with inconsistent data. They had no way to ask for the cars their clients wanted, and no view of where a request stood."],
  ["What I did", "Interviewed 10 dealers and admins and audited Auto1 and Copart. Then I designed the dealer platform and the admin tools end to end: structure, flows, wireframes, UI and a clickable prototype."],
  ["Outcome", "Shipped and used by dealers. Auctions from many sources, car requests and request tracking now live in one product, and admins set rules instead of updating every request by hand."],
];


const OBS: [number, string, string][] = [
  [90, "of participants search several auction sites by hand", "4/5 dealers · 5/5 admins"],
  [80, "of dealers can only reach a limited pool of cars", "4/5 dealers"],
  [60, "of dealers have no way to ask for a specific car", "3/5 dealers"],
  [50, "of participants can’t fully trust vehicle history and pricing data", "3/5 dealers · 2/5 admins"],
  [30, "of participants struggle to keep up with inventory and market changes", "1/5 dealers · 2/5 admins"],
];

const COMP = {
  cols: ["CarBazaar24", "Auto1", "Copart"],
  rows: [
    ["Request a car", [1, 0, 0]],
    ["Crawling auctions", [1, 0, 0]],
    ["Detailed vehicle history reports", [1, 1, 0]],
    ["AI-powered auction recommendations", [1, 0, 0]],
    ["Integrated auction management tools", [1, 0, 1]],
  ] as [string, number[]][],
};

const PERSONAS = [
  {
    name: "Alexander Hoffman", age: 42, type: "Dealer",
    role: "Senior Manager · Luxury Car Dealership",
    quote: "I need one place to find the best deals, not ten.",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    tags: ["Detail-oriented", "Data-driven", "15+ yrs experience"],
    pains: ["Fragmented auction platforms", "No granular search filters", "Delayed auction notifications", "No market trend insights"],
    goals: ["One platform for all auctions", "Real-time alerts on matching cars", "Analytics for purchase decisions", "Expand inventory with rare finds"],
  },
  {
    name: "Markus Engel", age: 38, type: "Dealer",
    role: "Independent Luxury Car Dealer · Munich, Germany",
    quote: "Every hour I spend searching across platforms is an hour I could spend closing deals.",
    img: "https://randomuser.me/api/portraits/men/75.jpg",
    tags: ["Analytical", "Results-driven", "12 yrs experience"],
    pains: ["3–5 auction platforms with different interfaces", "Requests tracked in spreadsheets and email", "Misses time-sensitive auctions", "Can't verify vehicle history"],
    goals: ["Sourcing from 8+ hours a week to under 3", "Real-time request and auction status", "Broader European inventory", "Bid with confidence on high-value cars"],
  },
  {
    name: "Marcus Weber", age: 48, type: "Admin",
    role: "Platform Admin · Auto Auction Group",
    quote: "Keeping inventory accurate across crawled sources is a nightmare.",
    img: "https://randomuser.me/api/portraits/men/52.jpg",
    tags: ["Systematic", "Process-focused", "Tech-savvy"],
    pains: ["Inconsistent crawled data formats", "Manual auction inventory management", "Hard to validate dealer credentials", "No automated request handling"],
    goals: ["Automate auction creation from crawls", "Rule-based request management", "Streamlined dealer verification", "Consistent data across all sources"],
  },
  {
    name: "Elena Petrov", age: 31, type: "Admin",
    role: "Operations Lead · EU Auto Exchange",
    quote: "Every unverified purchase is a liability for us.",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
    tags: ["Risk-aware", "Compliance-focused", "Analytical"],
    pains: ["Purchase validation is manual", "Dealer fraud risk", "No real-time inventory sync", "Reporting is time-consuming"],
    goals: ["Automated purchase verification", "Trusted dealer scoring system", "Live inventory dashboard", "One-click compliance reports"],
  },
];

/* The original persona cards, in a carousel: two at a time on desktop, one on phones */
function PersonaCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [last, setLast] = useState(false);
  const n = PERSONAS.length;
  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const k = Math.max(0, Math.min(n - 1, i));
    const card = el.children[k] as HTMLElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: card.offsetLeft - (el.children[0] as HTMLElement).offsetLeft, behavior: reduce ? "auto" : "smooth" });
  };
  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement;
    const step = first.offsetWidth + 20;
    const max = el.scrollWidth - el.clientWidth;
    const end = el.scrollLeft >= max - 4;
    setAt(end ? n - Math.round(el.clientWidth / step) : Math.round(el.scrollLeft / step));
    setLast(end);
  };
  return (
    <>
      <div className="fc-nav" style={{ justifyContent: "flex-end", marginTop: 20 }}>
        <span className="mono" aria-live="polite">{at + 1} / {n}</span>
        <button type="button" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous persona">←</button>
        <button type="button" onClick={() => go(at + 1)} disabled={last} aria-label="Next persona">→</button>
      </div>
      <div
        ref={ref}
        onScroll={onScroll}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label="Personas"
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget || !/^Arrow(Left|Right)$/.test(e.key)) return;
          e.preventDefault();
          go(at + (e.key === "ArrowRight" ? 1 : -1));
        }}
        className="mt-4 flex gap-5 overflow-x-auto snap-x snap-mandatory rounded-[32px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PERSONAS.map((p, i) => (
          <article
            key={p.name}
            aria-label={`${i + 1} of ${n}: ${p.name}`}
            className="snap-start shrink-0 basis-[88%] md:basis-[calc(50%-10px)] bg-[var(--surface)] border border-[var(--line)] rounded-[32px] p-5 md:p-6"
          >
            <div className="flex gap-4 mb-4">
              <div className="w-[90px] h-[90px] rounded-full bg-[var(--line)] overflow-hidden shrink-0">
                <img src={p.img} alt={p.name} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-0.5">
                  <span className="text-base md:text-lg text-white">{p.name}, {p.age}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#F5F590]/10 text-[#F5F590] font-semibold">{p.type}</span>
                </div>
                <p className="!m-0 !mb-2 text-xs md:text-sm !text-[var(--text-3)]">{p.role}</p>
                <p className="!m-0 text-xs md:text-sm !text-white/60 italic">&ldquo;{p.quote}&rdquo;</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {p.tags.map((t) => (
                <span key={t} className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-[var(--text-3)]">{t}</span>
              ))}
            </div>
            <div className="flex gap-4">
              {([["Pain points", p.pains], ["Goals", p.goals]] as const).map(([h, list], k) => (
                <div key={h} className="flex-1 flex gap-4">
                  {k === 1 && <div className="w-px bg-white/10 shrink-0" />}
                  <div className="flex-1">
                    <h4 className="!m-0 !mb-2 !text-xs md:!text-sm !font-bold text-white">{h}</h4>
                    <ul className="space-y-1.5 list-none p-0 m-0">
                      {list.map((x) => (
                        <li key={x} className="flex items-start gap-2 text-xs leading-snug text-white/70">
                          <span className="text-[#F5F590] mt-0.5 shrink-0" aria-hidden="true">&#9679;</span>
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

const GOALS = [
  "Cut vehicle sourcing from 8+ hours a week to under 3 with one platform.",
  "Real-time visibility into request status and auction timelines.",
  "Broader European inventory for rare and premium models.",
];

const PAINS = [
  "Spends 40% of work time across 3–5 auction platforms with different interfaces.",
  "Tracks requests in spreadsheets and email threads.",
  "Misses time-sensitive auctions without real-time notifications.",
  "Can’t verify vehicle history, so hesitates on high-value bids.",
];

const EMPATHY: [string, string[]][] = [
  ["Thinks", ["There has to be a way to bring all these auction sources into one workflow.", "Every hour searching is an hour not closing deals.", "With verified histories upfront, I’d bid with far more confidence."]],
  ["Feels", ["Overwhelmed by constant switching between platforms.", "Anxious about missing time-sensitive auctions.", "Skeptical of data accuracy after past inconsistent listings."]],
  ["Does", ["Checks 3–5 platforms every morning, 1–2 hours of manual search.", "Keeps a spreadsheet of requests and their status.", "Calls platform support to verify listings."]],
  ["Says", ["“I spend half my morning checking three sites for new listings.”", "“Last month I missed a rare Porsche auction because the email came 4 hours late.”", "“If one platform did what I need five for, I’d switch immediately.”"]],
];

const DECISIONS: { n: string; t: string; why: string; what: string; trade: string; img: string; cap: string }[] = [
  {
    n: "01",
    t: "Bring every auction into one feed",
    why: "9 of the 10 people I interviewed searched several auction sites by hand.",
    what: "A crawler pulls listings from external auction sites and creates auctions automatically. Dealers browse them all in one list, with one set of filters for model, fuel, body, gearbox, doors and mileage.",
    trade: "Crawled data comes in different shapes, so the admin side has tools to catch duplicates and stale listings before dealers see them.",
    img: "/media/cb-auctions.webp",
    cap: "Auctions list with unified search and filters",
  },
  {
    n: "02",
    t: "Let dealers ask for the car they need",
    why: "3 of 5 dealers had no way to ask for a specific car.",
    what: "Dealers submit a request for a specific car. Requests feed future auctions, and each one has a status the dealer can check at any time, so there are no more phone calls or spreadsheets.",
    trade: "A request doesn’t guarantee a car, so the statuses had to set honest expectations at each stage.",
    img: "/media/cb-g-new-car.webp",
    cap: "Requesting a new car",
  },
  {
    n: "03",
    t: "Turn admin busywork into rules",
    why: "Admins updated every request status by hand, which slowed answers to dealers.",
    what: "Admins set rules that move requests through their statuses automatically, and handle only the exceptions themselves.",
    trade: "Rules have to stay readable, so admins can see why a request moved and can still change it by hand.",
    img: "/media/cb-g-dashboard.webp",
    cap: "Admin dashboard",
  },
];

/* Content rises into place as it scrolls in, and sits still under reduced motion */
function Reveal({ children, delay = 0, className, style }: { children: React.ReactNode; delay?: number; className?: string; style?: React.CSSProperties }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={style}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}


export function CarbazaarPage() {
  const reduce = useReducedMotion();
  return (
    <div style={BRAND}>
      {/* ── Hero ── */}
      <section className="sec page-hero" data-spec="case.hero">
        <div className="w">
          <Link className="link-ar" href="/work" style={{ fontSize: 14, color: "var(--text-3)" }}>← All work</Link>
          <div className="hero-split">
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", margin: "16px 0 12px" }}>
                <p className="mono muted" style={{ fontSize: 12, margin: 0 }}>Case study · B2B marketplace · Max Holding · 2023</p>
                <span className="live-pill"><i />Shipped · used by dealers</span>
              </div>
              <h1 className="h-lg" style={{ maxWidth: 980 }}>
                CarBazaar: I replaced five auction sites with one platform for luxury car dealers
              </h1>
              <p className="lead">
                European dealers sourced cars across 3 to 5 auction platforms, tracked requests in spreadsheets and missed time-sensitive auctions. As the only designer, I took CarBazaar from research to a shipped product in which dealers find, bid on and request cars in one place.
              </p>
            </div>
            <figure className="shot"><img src="/media/cb-cover.webp" alt="CarBazaar24 landing page" /></figure>
          </div>
          <div className="facts-row">
            {FACTS.map(([a, b]) => (
              <div key={a}><span>{a}</span>{b}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ── The short version ── */}
      <section id="summary" className="sec cs-sec" data-spec="case.tldr · 3 col">
        <div className="w">
          <p className="tag" style={{ margin: "0 0 16px" }}>The short version</p>
          <Reveal className="tldr">
            {TLDR.map(([k, v]) => (
              <div key={k}><small>{k}</small><p>{v}</p></div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── Process: the original phase cards, the flowing pattern and a magnifying glass ── */}
      <CarbazaarProcess />

      {/* ── Research ── */}
      <section id="research" className="sec cs-sec" data-spec="case.research · bars + audit">
        <div className="w">
          <h2 style={{ marginBottom: 16 }}>What research told me</h2>
          <div>
            <p style={{ maxWidth: "none" }}>I ran 10 interviews, 45 minutes each: 5 active dealers and 5 platform admins. Each person walked me through how they find and buy cars today, which tools they use and where they get stuck.</p>
            <p style={{ maxWidth: "none" }}>The same five problems came up again and again. They decided what we built first:</p>
            <div className="obs">
              {OBS.map(([p, t, g], i) => (
                <div key={t}>
                  <b>{p}%</b>
                  <div>
                    <span>{t}</span>
                    <div className="bar-o">
                      <motion.i
                        initial={reduce ? false : { width: 0 }}
                        whileInView={{ width: `${p}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
                        style={reduce ? { width: `${p}%` } : undefined}
                      />
                    </div>
                    <small>{g}</small>
                  </div>
                </div>
              ))}
            </div>
            <h3 style={{ marginTop: 56 }}>Competitor audit</h3>
            <p style={{ maxWidth: "none" }}>
              A competitor audit showed the gap. <b>Auto1</b> offers vehicle history and <b>Copart</b> offers auction management, but neither lets dealers request a car or pulls auctions in from other sources.
            </p>
            <div className="tbl-wrap" style={{ marginTop: 12 }}>
              <table className="ba">
                <thead>
                  <tr><th>Feature</th>{COMP.cols.map((c) => <th key={c}>{c}</th>)}</tr>
                </thead>
                <tbody>
                  {COMP.rows.map(([f, v]) => (
                    <tr key={f}>
                      <td>{f}</td>
                      {v.map((x, i) => (
                        <td key={i}>{x ? <span style={{ color: "var(--accent)", fontWeight: 600 }}>Yes</span> : <span className="no">No</span>}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── Who I designed for ── */}
      <section id="who" className="sec cs-sec" data-spec="case.personas · quotes + primary + empathy">
        <div className="w">
          <h2 style={{ marginBottom: 12 }}>Who I designed for</h2>
          <p>Dealers want speed and choice. Admins want data they can trust. Four proto-personas from the interviews, with Markus as the primary one:</p>
          <PersonaCarousel />

          <Reveal className="primary-persona">
            <div className="pp-head">
              <span className="tag">Primary persona</span>
              <h3>Markus Engel, 38 · independent dealer, Munich</h3>
              <p>MBA in Automotive Management and 12 years in the trade. He buys 20–30 premium cars a month at European auctions, and loses too much of his week moving between platforms.</p>
            </div>
            <div className="pair">
              <div><h4>What he wants</h4><ul className="ticks">{GOALS.map((g) => <li key={g}>{g}</li>)}</ul></div>
              <div><h4>What gets in his way</h4><ul className="ticks warn">{PAINS.map((p) => <li key={p}>{p}</li>)}</ul></div>
            </div>
          </Reveal>
          <h3 style={{ marginTop: 48 }}>Empathy map</h3>
          <p>What Markus thinks, feels, does and says on a normal working week.</p>
          <div className="empathy">
            {EMPATHY.map(([h, list], i) => (
              <Reveal key={h} delay={i * 0.06}>
                <h4>{h}</h4>
                <ul>{list.map((x) => <li key={x}>{x}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Three design decisions ── */}
      <section id="decisions" className="sec cs-sec" data-spec="case.decisions · 4 with screens">
        <div className="w">
          <h2 style={{ marginBottom: 8 }}>Three design decisions</h2>
          <p>Each one answers a finding from research.</p>
          <div>
            {DECISIONS.map((d) => (
              <article key={d.n} className="dec2">
                <Reveal className="dec2-txt">
                  <small>{d.n}</small>
                  <h3>{d.t}</h3>
                  <p className="why"><b>Why:</b> {d.why}</p>
                  <p>{d.what}</p>
                  <p className="to"><b>Trade-off:</b> {d.trade}</p>
                </Reveal>
                <Reveal delay={0.1}>
                  <figure className="shot"><img src={d.img} alt={d.cap} loading="lazy" /><figcaption>{d.cap}</figcaption></figure>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Design: structure, visual system, wireframes, screens, gallery, prototype ── */}
      <CarbazaarCaseStudy />

      {/* ── Outcome ── */}
      <section id="outcome" className="sec cs-sec" data-spec="case.outcome · 2 col">
        <div className="w" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 48 }}>
          <Reveal>
            <h2 style={{ marginBottom: 16 }}>Outcome</h2>
            <p>CarBazaar shipped and dealers use it. I worked with the PM and three developers from research to handoff, so the developers built what dealers had asked for in the interviews.</p>
            <p><b>What I&apos;d measure next:</b> hours a week dealers spend sourcing (Markus spends 8+), auctions missed per month, and the time from a car request to a matching auction.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ marginBottom: 16 }}>What I learned</h2>
            <p><b>In B2B, trust is a feature.</b> Dealers spend real money on cars they can&apos;t see, so history, documents and verified sellers mattered as much as speed.</p>
            <p><b>Design for the admin too.</b> The dealer experience only stays fast if the people keeping the data clean have good tools.</p>
            <p><b>Six weeks is enough when research picks the scope.</b> The findings told us what to build first and what could wait.</p>
          </Reveal>
        </div>
      </section>

      <section className="sec" data-spec="case.next" style={{ paddingTop: 64 }}>
        <div className="w">
          <Link className="next-cs" href="/case-study/gold-investment">
            <span className="mono muted" style={{ fontSize: 12 }}>Next case study</span>
            <b>A gold investment app where verification grows with the user →</b>
          </Link>
        </div>
      </section>
    </div>
  );
}
