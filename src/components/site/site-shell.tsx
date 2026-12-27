"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT } from "@/data/site";
import { PageMagnifier } from "@/components/site/page-magnifier";

/* ── Shared site state: X-ray mode and the hidden details people can find ── */
const TOTAL_FINDS = 5;

interface SiteState {
  found: Set<string>;
  find: (id: string, msg: string) => void;
}

const SiteContext = createContext<SiteState>({ found: new Set(), find: () => {} });
export const useSite = () => useContext(SiteContext);

/* A small dot hiding a detail about how the site is built */
export function Find({ id, msg, label, style }: { id: string; msg: string; label: string; style?: React.CSSProperties }) {
  const { found, find } = useSite();
  return (
    <button
      type="button"
      className={`find${found.has(id) ? " got" : ""}`}
      aria-label={label}
      style={style}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        find(id, msg);
      }}
    >
      <span />
    </button>
  );
}

function SiteNav({ xray, onXray, foundCount }: { xray: boolean; onXray: () => void; foundCount: number }) {
  const pathname = usePathname();
  const current = (key: string) =>
    (key === "work" && (pathname.startsWith("/work") || pathname.startsWith("/case-study"))) || pathname === `/${key}`
      ? "page"
      : undefined;

  return (
    <div className="w">
      <div className="s-nav">
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Link className="logo" href="/">
            anahita<b>.</b>
          </Link>
          <span className="mono muted hide-sm" style={{ fontSize: 11 }}>
            Milan · product designer who ships
          </span>
        </div>
        <div className="s-links">
          <span className={`found${foundCount === TOTAL_FINDS ? " all" : ""}`} data-counter="">
            <i />
            <span>
              {foundCount}/{TOTAL_FINDS} found
            </span>
          </span>
          <button type="button" className="xray-btn" aria-pressed={xray} onClick={onXray} aria-label="X-ray: show the layout specs">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span className="xl">X-ray</span>
          </button>
          <Link href="/work" className="hide-sm" aria-current={current("work")}>
            Work
          </Link>
          <Link href="/about" className="hide-sm" aria-current={current("about")}>
            About
          </Link>
          <Link className="btn btn-solid btn-sm" href="/contact" style={{ color: "var(--invert-ink)" }}>
            Get in touch <span className="ar">↗</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

function SiteFooter() {
  return (
    <footer className="foot sec" data-spec="footer · dark in both themes">
      <div className="w">
        <div className="foot-top">
          <h2>
            Let&apos;s build
            <br />
            the next one<b>.</b>
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <a className="mail" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email} <i>↗</i>
            </a>
            <div className="pills">
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={CONTACT.behance} target="_blank" rel="noopener noreferrer">Behance</a>
              <a href={CONTACT.dribbble} target="_blank" rel="noopener noreferrer">Dribbble</a>
              <a href={CONTACT.cv} download>CV (PDF)</a>
            </div>
          </div>
        </div>
        <div className="foot-bot">
          <span>{CONTACT.location} · 2026</span>
          <span>Designed in Figma, built with Claude Code</span>
          <Find id="e" msg="Built by a designer, in code." label="Hidden detail in the footer" style={{ left: "50%", top: 6 }} />
        </div>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [xray, setXray] = useState(false);
  const [found, setFound] = useState<Set<string>>(() => new Set());
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const find = useCallback((id: string, msg: string) => {
    setFound((prev) => new Set(prev).add(id));
    setToast(`Found: ${msg}`);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  return (
    <SiteContext.Provider value={{ found, find }}>
      <div className={`pf${xray ? " xray" : ""}`}>
        <SiteNav xray={xray} onXray={() => setXray((v) => !v)} foundCount={found.size} />
        <main>{children}</main>
        <SiteFooter />
      </div>
      {/* Outside .pf: its container query would trap a fixed element */}
      <PageMagnifier />
      <div className="pf-toast" role="status" aria-live="polite" hidden={!toast}>
        {toast}
      </div>
    </SiteContext.Provider>
  );
}
