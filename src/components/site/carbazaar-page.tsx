"use client";

import { useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";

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

const PHASES: [string, string, string][] = [
  ["Weeks 1–2", "Empathy", "User research, interviews, competitive analysis"],
  ["Weeks 2–3", "Define", "Personas, empathy map, user journey"],
  ["Weeks 3–4", "Ideate", "User flow, card sorting, information architecture"],
  ["Weeks 4–6", "Design", "Wireframes, high-fidelity design, prototype"],
  ["Weeks 5–6", "Test", "Feedback, conclusions, future concepts"],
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

const QUOTES: [string, string][] = [
  ["I need one place to find the best deals, not ten.", "Alexander Hoffman · senior manager, luxury dealership"],
  ["I can’t compete if I don’t see the inventory first.", "Sofia Marchetti · independent dealer, Milan"],
  ["Keeping inventory accurate across crawled sources is a nightmare.", "Marcus Weber · platform admin, auto auction group"],
  ["Every unverified purchase is a liability for us.", "Elena Petrov · operations lead, EU auto exchange"],
];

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
  {
    n: "04",
    t: "Make high-value purchases feel safe",
    why: "Half the people I interviewed couldn’t fully trust vehicle history and pricing data.",
    what: "Every car has a detail page with general info, equipment and documents, sellers are verified, and purchases go through a verification step before they complete.",
    trade: "More checks mean more steps, so verification happens in the background where it can, and the bid and Buy Now paths stay short.",
    img: "/media/cb-car-details.webp",
    cap: "Car details page: general info, equipment and documents (wireframe)",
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

/* Phase cards with drifting lights and a border light that follows the cursor */
function LitPhases() {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const box = ref.current;
    if (!box || e.pointerType === "touch") return;
    box.classList.add("on");
    for (const c of Array.from(box.children) as HTMLElement[]) {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    }
  };
  return (
    <div ref={ref} className="phases lit" onPointerMove={onMove} onPointerLeave={() => ref.current?.classList.remove("on")}>
      {PHASES.map(([n, t, d]) => (
        <div key={t}>
          <span className="lights" aria-hidden="true"><i /><i /></span>
          <span className="ring" aria-hidden="true" />
          <small>{n}</small>
          <b>{t}</b>
          <p>{d}</p>
        </div>
      ))}
    </div>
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

      {/* ── Process ── */}
      <section id="process" className="sec cs-sec" data-spec="case.process · 6 weeks · lights + cursor border">
        <div className="w">
          <h2 style={{ marginBottom: 8 }}>Six weeks, start to prototype</h2>
          <p>Research and design overlapped, so testing started while the final screens were still in progress.</p>
          <Reveal><LitPhases /></Reveal>
        </div>
      </section>

      {/* ── Research ── */}
      <section id="research" className="sec cs-sec" data-spec="case.research · bars + audit">
        <div className="w two">
          <h2>What research told me</h2>
          <div>
            <p>I ran 10 interviews, 45 minutes each: 5 active dealers and 5 platform admins. Each person walked me through how they find and buy cars today, which tools they use and where they get stuck.</p>
            <p>The same five problems came up again and again. They decided what we built first:</p>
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
            <p style={{ marginTop: 28 }}>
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
          <p>Dealers want speed and choice. Admins want data they can trust. Four people, in their own words:</p>
          <div className="quote-grid">
            {QUOTES.map(([q, w], i) => (
              <Reveal key={w} delay={i * 0.06}>
                <q>{q}</q>
                <span>{w}</span>
              </Reveal>
            ))}
          </div>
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

      {/* ── Four design decisions ── */}
      <section id="decisions" className="sec cs-sec" data-spec="case.decisions · 4 with screens">
        <div className="w">
          <h2 style={{ marginBottom: 8 }}>Four design decisions</h2>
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
          <Link className="next-cs" href="/case-study/backed">
            <span className="mono muted" style={{ fontSize: 12 }}>Next case study</span>
            <b>Backed: a DeFi protocol experts respect and first-timers can use →</b>
          </Link>
        </div>
      </section>
    </div>
  );
}
