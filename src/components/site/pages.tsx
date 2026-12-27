"use client";

import { useState } from "react";
import { CASES, CONTACT, EXPERIENCE, MORE_WORK, type Filter } from "@/data/site";
import { CaseCard } from "@/components/site/home";

const FILTERS: [Filter | "all", string][] = [
  ["all", "All"],
  ["fintech", "Fintech and DeFi"],
  ["system", "Design systems"],
  ["enterprise", "Enterprise"],
  ["research", "Research"],
];

export function WorkPage() {
  const [f, setF] = useState<Filter | "all">("all");
  return (
    <>
      <section className="sec page-hero" data-spec="page.work · intro">
        <div className="w">
          <span className="tag">Work</span>
          <h1 className="h-lg" style={{ marginTop: 12 }}>Case studies, 2021–2026.</h1>
          <p className="lead">Fintech, DeFi, insurance and enterprise tools. Each case study shows the problem, the decisions I made and what changed.</p>
        </div>
      </section>
      <section className="sec" data-spec="grid · filterable" style={{ paddingBottom: 80 }}>
        <div className="w">
          <div className="case-filter" role="group" aria-label="Filter case studies">
            {FILTERS.map(([k, label]) => (
              <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}>
                {label}
              </button>
            ))}
          </div>
          <div className="case-grid">
            {CASES.filter((c) => f === "all" || c.filters.includes(f)).map((c) => (
              <CaseCard key={c.slug} c={c} vertical />
            ))}
          </div>
        </div>
      </section>
      <section className="sec" data-spec="list · 3 rows" style={{ paddingBottom: 112 }}>
        <div className="w">
          <h2 className="h-md" style={{ fontSize: 32, marginBottom: 24 }}>More work</h2>
          <div className="more-list">
            {MORE_WORK.map(([a, b, c]) => (
              <div key={a}>
                <b>{a}</b>
                <span>{b}</span>
                <span className="mono muted">{c}</span>
              </div>
            ))}
            <div>
              <b>On Behance</b>
              <span>
                <a href={CONTACT.behance} target="_blank" rel="noopener noreferrer">7 more case studies ↗</a>
              </span>
              <span className="mono muted">2019–2024</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <section className="sec page-hero" data-spec="page.about · portrait + bio">
        <div className="w">
          <div className="about-row">
            <div className="portrait" style={{ overflow: "hidden" }}>
              <img src="/hero/profile.png" alt="Anahita Aria" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
            </div>
            <div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: 20 }}>
              <span className="tag">About</span>
              <h1 className="h-lg" style={{ fontSize: "clamp(36px,4.6cqi,64px)" }}>Designer first. Ships like an engineer.</h1>
              <p className="lead">I studied software engineering, then took a Master&apos;s in Artificial Intelligence, and found my place in product design: making complex, regulated products feel simple.</p>
              <p className="lead">Today I&apos;m a Senior Product Designer at MORS. I design a DeFi trading platform, build its UI with Claude Code, and write the skills and guardrails that keep AI coding agents on the design system.</p>
              <div className="facts" style={{ marginTop: 8 }}>
                <div><span>Based in</span>Milan, Italy · open to relocating to Germany or the Netherlands</div>
                <div><span>Languages</span>English (fluent), Persian (native), Italian (basic), German (A1, learning)</div>
                <div><span>Works in</span>Figma, Claude Code, Figma MCP, Storybook, Tokens Studio</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec" data-spec="list · timeline" style={{ paddingBottom: 96 }}>
        <div className="w">
          <h2 className="h-md" style={{ fontSize: 32, marginBottom: 24 }}>Experience</h2>
          <div className="timeline">
            {EXPERIENCE.map((e) => (
              <div key={e.who}>
                <span>{e.when}</span>
                <div><b>{e.who}</b><p>{e.what}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec" data-spec="list · education" style={{ paddingBottom: 96 }}>
        <div className="w">
          <h2 className="h-md" style={{ fontSize: 32, marginBottom: 24 }}>Education and research</h2>
          <div className="timeline">
            <div><span>2020 – 2022</span><div><b>M.Sc. Artificial Intelligence</b><p>Kharazmi University</p></div></div>
            <div><span>2014 – 2018</span><div><b>B.Sc. Software Engineering</b><p>Shahid Chamran University of Ahvaz</p></div></div>
            <div><span>2025</span><div><b>ResViT: A Hybrid Model for Robust Deepfake Video Detection</b><p>IEEE International Conference CSR 2025, published</p></div></div>
          </div>
        </div>
      </section>
      <section className="sec" data-spec="grid · 4" style={{ paddingBottom: 112 }}>
        <div className="w">
          <h2 className="h-md" style={{ fontSize: 32, marginBottom: 24 }}>How I work</h2>
          <div className="principles" style={{ marginTop: 0 }}>
            <div><b>Start from the system.</b><p>Tokens and components first, so every new screen is faster and consistent.</p></div>
            <div><b>Prototype in code.</b><p>Real states, real data shapes, real screen widths, reviewed in the browser.</p></div>
            <div><b>Measure the drift.</b><p>Storybook, a UI catalog and checks tell us when code leaves the design.</p></div>
            <div><b>Keep people in the loop.</b><p>AI drafts and builds; a person approves anything that touches money or users.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  return (
    <section className="sec page-hero" data-spec="page.contact" style={{ paddingBottom: 112 }}>
      <div className="w">
        <span className="tag">Contact</span>
        <h1 className="h-xl" style={{ marginTop: 16, fontSize: "clamp(48px,8cqi,120px)" }}>Let&apos;s talk.</h1>
        <p className="lead">Open to Senior Product Designer roles in fintech, crypto and product teams that ship fast. Based in Milan, open to relocating to Germany or the Netherlands.</p>
        <div className="contact-grid">
          <a href={`mailto:${CONTACT.email}`}><span>Email</span><b>{CONTACT.email}</b></a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><b>Anahita Aria ↗</b></a>
          <a href={CONTACT.cv} download><span>CV</span><b>Download PDF ↓</b></a>
          <a href={CONTACT.behance} target="_blank" rel="noopener noreferrer"><span>Behance</span><b>anahitaaria2 ↗</b></a>
          <a href={CONTACT.dribbble} target="_blank" rel="noopener noreferrer"><span>Dribbble</span><b>aria_anahita ↗</b></a>
          <div><span>Phone</span><b>{CONTACT.phone}</b></div>
        </div>
      </div>
    </section>
  );
}
