"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/* A magnifying glass that rests in the bottom-right corner. Click it to pick it up:
   it follows the cursor and the lens shows the page underneath, enlarged.
   "Put back" or Esc returns it to the corner. Pointer devices only. */

const ZOOM = 1.8;
const R = 96; // lens radius while carrying

function Glass({ r, tick = true }: { r: number; tick?: boolean }) {
  const handle = r * 1.15;
  const pad = 14;
  return (
    <svg
      className="absolute pointer-events-none"
      style={{ left: -pad, top: -pad, width: r * 2 + pad * 2 + handle, height: r * 2 + pad * 2 + handle, overflow: "visible" }}
      aria-hidden="true"
    >
      <g transform={`translate(${r + pad} ${r + pad})`}>
        <line x1={r * 0.72} y1={r * 0.72} x2={r * 0.72 + handle} y2={r * 0.72 + handle} stroke="#1B1C20" strokeWidth={r * 0.26} strokeLinecap="round" />
        <line x1={r * 0.72 + handle * 0.22} y1={r * 0.72 + handle * 0.22} x2={r * 0.72 + handle * 0.36} y2={r * 0.72 + handle * 0.36} stroke="var(--accent)" strokeWidth={r * 0.27} />
        <line x1={r * 0.72 + handle * 0.52} y1={r * 0.72 + handle * 0.52} x2={r * 0.72 + handle * 0.9} y2={r * 0.72 + handle * 0.9} stroke="#2E3036" strokeWidth={r * 0.2} strokeLinecap="round" strokeDasharray="2 6" />
        <circle r={r + 6} fill="none" stroke="#1B1C20" strokeWidth={r > 50 ? 12 : 7} />
        {tick && <circle r={r + 6} fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="1.5 7" />}
        <circle r={r} fill="none" stroke="var(--accent)" strokeWidth="1.5" />
        <circle cx={0} cy={-(r + 6)} r={r > 50 ? 3.5 : 2.5} fill="var(--accent)" />
      </g>
    </svg>
  );
}

export function PageMagnifier() {
  const pathname = usePathname();
  const [canUse, setCanUse] = useState(false);
  // the page it was picked up on: moving to another page puts it back
  const [carriedOn, setCarriedOn] = useState<string | null>(null);
  const carrying = carriedOn === pathname;
  // show "Pick me up" until the visitor has used it once
  const [hint, setHint] = useState(() => {
    try { return typeof window === "undefined" || localStorage.getItem("pf-mag-used") !== "1"; } catch { return true; }
  });
  const lensRef = useRef<HTMLDivElement>(null);
  const cloneHost = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const raf = useRef(0);

  // Only for a mouse or trackpad: on touch screens a finger would cover the lens
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const set = () => setCanUse(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  /* Copy the page into the lens: same width, so it lays out the same, minus fixed and hidden-from-lens parts */
  const snapshot = useCallback(() => {
    const main = document.querySelector("main");
    const host = cloneHost.current;
    if (!main || !host) return;
    const copy = main.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('[data-lens="hide"], video, iframe, script').forEach((n) => {
      if (n.tagName === "VIDEO") (n as HTMLElement).style.visibility = "hidden";
      else n.remove();
    });
    copy.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
    // carousels keep the slide they show
    const src = main.querySelectorAll<HTMLElement>(".fc");
    copy.querySelectorAll<HTMLElement>(".fc").forEach((c, i) => {
      c.style.transform = `translateX(${-(src[i]?.scrollLeft ?? 0)}px)`;
      c.style.overflow = "visible";
    });
    host.replaceChildren(copy);
    host.style.width = `${main.getBoundingClientRect().width}px`;
  }, []);

  /* Line the copy up with whatever is under the lens */
  const place = useCallback(() => {
    const lens = lensRef.current;
    const host = cloneHost.current;
    const main = document.querySelector("main");
    if (!lens || !host || !main) return;
    const { x, y } = pointer.current;
    const m = main.getBoundingClientRect();
    lens.style.transform = `translate(${x - R}px, ${y - R}px)`;
    host.style.transform = `translate(${R - (x - m.left) * ZOOM}px, ${R - (y - m.top) * ZOOM}px) scale(${ZOOM})`;
  }, []);

  const putBack = useCallback(() => {
    setCarriedOn(null);
    cloneHost.current?.replaceChildren();
  }, []);

  useEffect(() => {
    if (!carrying) return;
    snapshot();
    place();
    const schedule = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(place);
    };
    const onMove = (e: PointerEvent) => {
      pointer.current = { x: e.clientX, y: e.clientY };
      schedule();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && putBack();
    // refresh the copy now and then, so carousels and reveals stay current
    const refresh = window.setInterval(() => { snapshot(); place(); }, 1500);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", snapshot);
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf.current);
      window.clearInterval(refresh);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", snapshot);
      window.removeEventListener("keydown", onKey);
    };
  }, [carrying, snapshot, place, putBack]);

  if (!canUse) return null;

  return (
    <>
      {/* Resting in the corner */}
      {!carrying && (
        <button
          type="button"
          className={`pf-mag-dock${hint ? " hint" : ""}`}
          onClick={(e) => {
            pointer.current = { x: e.clientX, y: e.clientY };
            setCarriedOn(pathname);
            setHint(false);
            try { localStorage.setItem("pf-mag-used", "1"); } catch {}
          }}
          aria-label="Pick up the magnifying glass to look closer at the page"
        >
          <span className="pf-mag-bob relative block" style={{ width: 72, height: 72 }}>
            <span className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(circle at 30% 25%, rgba(255,255,255,.28), rgba(255,255,255,.05) 60%)" }} />
            <Glass r={36} />
          </span>
          <span className="pf-mag-tip">Pick me up</span>
        </button>
      )}

      {/* Carrying: the lens follows the cursor; clicks pass through to the page */}
      {carrying && (
        <>
          <div ref={lensRef} className="pf-mag-lens" style={{ width: R * 2, height: R * 2 }} aria-hidden="true">
            <div className="absolute inset-0 rounded-full overflow-hidden" style={{ background: "var(--bg)" }}>
              <div ref={cloneHost} className="pf" style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0" }} />
              <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 30% 25%, rgba(255,255,255,.18), transparent 45%)" }} />
            </div>
            <Glass r={R} />
          </div>
          <button type="button" className="pf-mag-putback" onClick={putBack}>
            Put back <span aria-hidden="true">· Esc</span>
          </button>
        </>
      )}
    </>
  );
}
