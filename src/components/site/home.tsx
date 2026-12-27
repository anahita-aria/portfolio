"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { CASES, PRINCIPLES, STATS, STEPS, TOOLS, type SiteCase } from "@/data/site";
import { Find } from "@/components/site/site-shell";

/* ── Hero object: three slabs (live, code, design), tilts with the pointer, spreads on hover or click ── */
function LayeredObject() {
  const ref = useRef<HTMLDivElement>(null);
  const [spread, setSpread] = useState(false);
  const [tilt, setTilt] = useState<{ rx: number; rz: number } | null>(null);

  const onMove = (e: React.PointerEvent) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: 56 - y * 24, rz: -40 + x * 40 });
  };

  const style = tilt ? ({ "--rx": `${tilt.rx}deg`, "--rz": `${tilt.rz}deg` } as React.CSSProperties) : undefined;

  return (
    <div
      ref={ref}
      className={`obj${spread ? " spread" : ""}`}
      onPointerMove={onMove}
      onPointerLeave={() => setTilt(null)}
      onClick={() => setSpread((s) => !s)}
    >
      <div className="obj-3d" style={style}>
        <div className="obj-shadow" />
        <div className="slab s-live" style={{ "--z": "0px" } as React.CSSProperties}>
          <div className="float" style={{ "--d": ".8s" } as React.CSSProperties}>
            <div className="edge" />
            <div className="face">
              <div className="bar" style={{ width: "40%", background: "#F2F2EF" }} />
              <div className="bar" style={{ width: "70%", background: "#55555C", height: "4%" }} />
              <div className="bar" style={{ width: "60%", background: "#55555C", height: "4%" }} />
              <div style={{ flex: 1, border: "1px solid #5B84FF", borderRadius: 10, background: "#1D1D21", position: "relative" }}>
                <div style={{ position: "absolute", left: "10%", bottom: "14%", width: "32%", height: "20%", borderRadius: 5, background: "#5B84FF" }} />
              </div>
              <div style={{ position: "absolute", right: "9%", top: "9%", width: 8, height: 8, borderRadius: 9, background: "#3DDC84" }} />
            </div>
          </div>
        </div>
        <div className="slab s-code" style={{ "--z": "70px" } as React.CSSProperties}>
          <div className="float" style={{ "--d": ".4s" } as React.CSSProperties}>
            <div className="edge" />
            <div className="face" style={{ gap: "5%" }}>
              <div style={{ display: "flex", gap: "4%" }}><div className="bar" style={{ width: "18%", background: "#2457F5" }} /><div className="bar" style={{ width: "40%", background: "#111" }} /></div>
              <div style={{ display: "flex", gap: "4%", paddingLeft: "8%" }}><div className="bar" style={{ width: "28%", background: "#C2410C" }} /><div className="bar" style={{ width: "34%", background: "#9A9993" }} /></div>
              <div style={{ display: "flex", gap: "4%", paddingLeft: "8%" }}><div className="bar" style={{ width: "20%", background: "#C2410C" }} /><div className="bar" style={{ width: "44%", background: "#9A9993" }} /></div>
              <div style={{ display: "flex", gap: "4%", paddingLeft: "8%" }}><div className="bar" style={{ width: "34%", background: "#C2410C" }} /><div className="bar" style={{ width: "22%", background: "#9A9993" }} /></div>
              <div className="bar" style={{ width: "14%", background: "#2457F5" }} />
              <div className="bar" style={{ width: "56%", background: "#CFCEC8" }} />
              <div className="bar" style={{ width: "72%", background: "#CFCEC8" }} />
            </div>
          </div>
        </div>
        <div className="slab s-design" style={{ "--z": "140px" } as React.CSSProperties}>
          <div className="float" style={{ "--d": "0s" } as React.CSSProperties}>
            <div className="edge" />
            <div className="face">
              <div style={{ flex: 1, position: "relative", border: "1.5px solid #fff", borderRadius: 6, background: "rgba(255,255,255,.88)", padding: "10%", display: "flex", flexDirection: "column", gap: "9%" }}>
                <div className="bar" style={{ width: "22%", height: "9%", background: "#2457F5", borderRadius: 99 }} />
                <div className="bar" style={{ width: "70%", height: "10%", background: "#111" }} />
                <div className="bar" style={{ width: "84%", height: "6%", background: "#9A9993" }} />
                <div className="bar" style={{ width: "30%", height: "14%", background: "#111", marginTop: "auto" }} />
                {[{ left: -5, top: -5 }, { right: -5, top: -5 }, { left: -5, bottom: -5 }, { right: -5, bottom: -5 }].map((p, i) => (
                  <i key={i} style={{ position: "absolute", width: 8, height: 8, background: "#fff", border: "1.5px solid #2457F5", ...p }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="orb" aria-hidden="true" />
      <span className="obj-label" style={{ top: "24%", color: "var(--accent)" }}><i />design</span>
      <span className="obj-label" style={{ top: "44%" }}><i />code</span>
      <span className="obj-label" style={{ top: "64%", color: "var(--text)" }}><i />live</span>
      <Find id="a" msg="The three layers spread apart when you hover the object." label="Hidden detail on the layered object" style={{ left: "46%", top: "46%" }} />
    </div>
  );
}

function Hero() {
  return (
    <section className="sec hero" data-spec="section.hero · 3D object + display 132">
      <div className="side-tag"><span>Intro</span><i /></div>
      <div className="w">
        <div className="hero-top">
          <LayeredObject />
          <div className="hero-copy">
            <p className="lead">
              Senior Product Designer in Milan. I design fintech and crypto products, then take them to production with AI. One person, both sides: the design and the code it becomes.
            </p>
            <div className="row">
              <Link className="btn btn-solid" href="/work">See the work <span className="ar">↗</span></Link>
              <a className="btn btn-line" href="#build">Watch a build <span className="ar">↓</span></a>
            </div>
          </div>
        </div>
        <div className="h1-wrap">
          <h1 className="h-xl">Designed,<br />then shipped.</h1>
          <div className="lens" aria-hidden="true">
            <div className="disc" /><div className="grid" />
            <svg className="ring" viewBox="0 0 258 258">
              <circle cx="129" cy="129" r="122" fill="none" stroke="var(--accent)" strokeWidth="10" strokeDasharray="1.2 5.2" />
              <circle cx="129" cy="129" r="116" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
            </svg>
            <div className="hl" /><div className="vl" />
            <span className="lab">Display / 132 / -5%</span><span className="xy">x 340  y 604</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="sec stats" data-spec="section.numbers · 4 × auto-fit">
      <div className="w">
        {STATS.map(([v, k]) => (
          <div className="stat" key={k}><b>{v}</b><span>{k}</span></div>
        ))}
      </div>
    </section>
  );
}

/* ── The build: one card, token to production, in five states ── */
const CARD = (
  <>
    <span className="new">New</span>
    <b>Transfer crypto from any exchange</b>
    <p>Send USDC from an exchange or another wallet, straight to your account.</p>
  </>
);

function Stage({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="step-view">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <div className="swatch" /><span className="mono" style={{ fontSize: 12 }}>color.accent</span>
        </div>
        <div className="spec">
          <b>space scale</b>
          {([["xs", 4], ["sm", 8], ["md", 12], ["lg", 16], ["xl", 24], ["2xl", 32]] as const).map(([n, p]) => (
            <div className="sp-row" key={n}><span>{n}</span><i style={{ width: p * 2 }} /><span>{p}</span></div>
          ))}
        </div>
        <div className="spec">
          <b>type</b>
          <span style={{ font: "600 40px var(--font-display)", color: "var(--text)" }}>Aa</span>
          <span>heading · 20 / 700</span><span>body · 14 / 400</span><span>radius · 16 · 10</span>
        </div>
      </div>
    );
  if (i === 1)
    return (
      <div className="step-view">
        <div style={{ position: "relative", padding: "56px 120px" }}>
          <span className="btn btn-solid" style={{ padding: "0 20px", minHeight: 44, borderRadius: 10 }}>Try it</span>
          <div aria-hidden="true" style={{ position: "absolute", left: 114, top: 50, width: 84, height: 56, border: "1.5px solid var(--accent)" }} />
          <span className="ann" style={{ left: 46, top: 68 }}>pad 20</span>
          <span className="ann" style={{ left: 212, top: 68 }}>h 44</span>
          <span className="ann ann-blue" style={{ left: 112, top: 20 }}>Button / primary</span>
          <span className="ann" style={{ left: 116, top: 118, color: "var(--text-3)" }}>radius 10</span>
        </div>
      </div>
    );
  if (i === 2)
    return (
      <div className="step-view mini-browser">
        <div className="top"><i /><i /><i /><span>768 × 400 · 12 col</span></div>
        <div className="cols12">
          <div style={{ position: "absolute", left: 0, top: 22, width: 120, height: 10, borderRadius: 3, background: "var(--text)" }} />
          <div className="wn-card" style={{ position: "absolute", left: 0, top: 60, width: "46%", border: "1.5px solid var(--accent)" }}>{CARD}</div>
          <div style={{ position: "absolute", right: 0, top: 60, width: "46%", height: 200, borderRadius: 12, background: "var(--surface-2)" }} />
        </div>
      </div>
    );
  if (i === 3)
    return (
      <div className="step-view">
        <div className="code">
          <div><span className="k">&lt;WhatsNewCard</span></div>
          <div style={{ paddingLeft: 18 }}><span className="a">badge</span>=<span className="v">&quot;New&quot;</span></div>
          <div style={{ paddingLeft: 18 }}><span className="a">title</span>=<span className="v">&#123;t(&quot;transfer.title&quot;)&#125;</span></div>
          <div style={{ paddingLeft: 18 }}><span className="a">action</span>=<span className="v">&lt;Button size=&quot;md&quot;&gt;</span></div>
          <div><span className="k">/&gt;</span> <span className="c">{"// primitives only"}</span></div>
        </div>
        <div className="checks">
          {["Story in Storybook", "ui-catalog guardrail passes", "number formatting rule passes", "reviewed and merged"].map((c) => (
            <div key={c}>
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="8" fill="var(--accent)" /><path d="M5.5 9.2l2.2 2.2 4.6-4.8" fill="none" stroke="var(--accent-ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {c}
            </div>
          ))}
        </div>
      </div>
    );
  return (
    <div className="step-view mini-browser" style={{ background: "#0E0E10", borderColor: "#26262B" }}>
      <div className="top" style={{ borderColor: "#232327" }}>
        <i /><i /><i />
        <span style={{ margin: "0 auto", color: "#8C8B85", display: "flex", alignItems: "center", gap: 6 }}>
          <b style={{ width: 6, height: 6, borderRadius: 9, background: "#3DDC84" }} />live in production
        </span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 20, padding: 28 }}>
        <div className="wn-card" style={{ flex: "1 1 240px", background: "#18181B", borderColor: "#2A2A2E", color: "#F2F2EF" }}>
          {CARD}<span className="try" style={{ background: "#F2F2EF", color: "#111" }}>Try it</span>
        </div>
        <div className="spec" style={{ flex: "1 1 200px", color: "#A9A7A0" }}>
          <b style={{ color: "#F2F2EF" }}>release card</b>
          <span>AI drafted it from the merged PR</span>
          <span>media: video, recorded from Storybook</span>
          <span>every field editable</span>
          <span style={{ color: "#3DDC84" }}>approved by a person</span>
        </div>
      </div>
    </div>
  );
}

function Build() {
  const [i, setI] = useState(0);
  return (
    <section id="build" className="sec build paper" data-spec="section.build · 5 states">
      <div className="side-tag"><span>The build</span><i /></div>
      <div className="w">
        <div className="build-head">
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span className="tag">The build</span>
            <h2 className="h-lg">One card, token to production.</h2>
          </div>
          <div className="progress">
            <small>Build progress</small>
            <b>{String(i * 25).padStart(3, "0")}<span style={{ fontSize: 32 }}>%</span></b>
          </div>
        </div>
        <div className="bench">
          <div className="bench-stage">
            <Stage key={i} i={i} />
            <Find id="b" msg="This whole build runs on five states." label="Hidden detail in the build" style={{ right: 16, bottom: 12 }} />
          </div>
          <div className="bench-foot">
            <div>
              <span className="mono muted" style={{ fontSize: 12 }}><span style={{ color: "var(--accent)" }}>0{i + 1}</span> — 05</span>
              <h3>{STEPS[i].t}</h3>
              <p>{STEPS[i].l}</p>
            </div>
            <div className="steps">
              {STEPS.map((s, k) => (
                <button key={s.t} type="button" className={`n${k < i ? " done" : ""}`} aria-current={k === i ? "step" : undefined} aria-label={`Step ${k + 1}: ${s.t}`} onClick={() => setI(k)}>
                  0{k + 1}
                </button>
              ))}
              <button type="button" className="btn btn-solid btn-sm" style={{ border: 0 }} onClick={() => setI((i + 1) % 5)}>
                {i === 4 ? "Start again" : "Next step"} <span className="ar">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stance() {
  return (
    <section className="sec stance" data-spec="section.stance · 4 principles">
      <div className="side-tag"><span>Stance</span><i /></div>
      <div className="w">
        <h2 className="h-md" style={{ maxWidth: 980 }}>
          I design products people trust with their money, and I build them in code.{" "}
          <span>A clear interface on the outside, a real system underneath.</span>
        </h2>
        <div className="principles">
          {PRINCIPLES.map(([b, p], k) => (
            <div key={b}>
              <span className="mono" style={{ fontSize: 12, color: "var(--accent)" }}>0{k + 1}</span>
              <b>{b}</b>
              <p>{p}</p>
            </div>
          ))}
          <Find id="c" msg="Four principles, one grid." label="Hidden detail in the principles" style={{ right: -8, top: -34 }} />
        </div>
      </div>
    </section>
  );
}

/* ── Case card: horizontal on home, vertical on the work index ── */
export function CaseCard({ c, vertical = false, children }: { c: SiteCase; vertical?: boolean; children?: React.ReactNode }) {
  const metrics = (
    <div className="metrics">
      {c.metrics.map(([v, k]) => (
        <div key={k}><b>{v}</b><span>{k}</span></div>
      ))}
    </div>
  );
  const pic = (
    <div className="pic" style={{ background: c.imageBg, position: "relative", overflow: "hidden" }}>
      <img src={c.image} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
    </div>
  );
  return (
    <Link className={`case${vertical ? " v" : ""}`} href={`/case-study/${c.slug}`}>
      {vertical && pic}
      <div className="txt">
        <span className="meta">{c.meta}</span>
        <span className="t">{c.title}</span>
        {!vertical && <p className="d">{c.description}</p>}
        {metrics}
        <div className="tags">{c.tags.map((t) => <span key={t}>{t}</span>)}</div>
        <span className="go">Case study <i>↗</i></span>
      </div>
      {!vertical && pic}
      {children}
    </Link>
  );
}

function SelectedWork() {
  return (
    <section className="sec work" data-spec="section.work · case cards, radius 24">
      <div className="side-tag"><span>Work</span><i /></div>
      <div className="w">
        <div className="sec-head">
          <h2 className="h-lg">Selected work.</h2>
          <Link className="link-ar" href="/work">All work ↗</Link>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {CASES.map((c, k) => (
            <CaseCard key={c.slug} c={c}>
              {k === CASES.length - 1 && (
                <Find id="d" msg="Cards lift 4px on hover." label="Hidden detail in the work" style={{ right: 12, bottom: 12 }} />
              )}
            </CaseCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tools() {
  return (
    <section className="sec tools" data-spec="section.tools · 3 cards">
      <div className="w">
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 40 }}>
          <span className="tag">Under the hood</span>
          <h2 className="h-md">What I built so AI follows the design.</h2>
        </div>
        <div className="tool-grid">
          {TOOLS.map((t) => (
            <div className="tool" key={t.f}>
              <span className="f">{t.f}</span><b>{t.t}</b><p>{t.p}</p><small>{t.s}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutTeaser() {
  return (
    <section className="sec about" data-spec="section.about · portrait 4:5">
      <div className="side-tag"><span>About</span><i /></div>
      <div className="w">
        <div className="about-row">
          <div className="portrait" style={{ overflow: "hidden" }}>
            <img src="/hero/profile.png" alt="Anahita Aria" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
          </div>
          <div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: 20 }}>
            <span className="tag">About</span>
            <h2 className="h-md" style={{ fontSize: "clamp(28px,3.4cqi,48px)" }}>6+ years designing fintech, crypto and enterprise products.</h2>
            <p className="lead" style={{ fontSize: 18 }}>
              I&apos;m a Senior Product Designer at MORS, where I design and ship the UI of a DeFi trading platform. I started in user flows and Figma prototypes; now I also build the frontend with Claude Code, so the design system in Figma and the one in code are the same thing.
            </p>
            <Link className="link-ar" href="/about">More about me ↗</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <div className="paper with-ruler" style={{ position: "relative" }}>
        <div className="ruler" aria-hidden="true" />
        <Hero />
      </div>
      <Stats />
      <Build />
      <Stance />
      <SelectedWork />
      <Tools />
      <AboutTeaser />
    </>
  );
}
