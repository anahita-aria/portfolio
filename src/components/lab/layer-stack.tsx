"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

type Mode = "design" | "code";

const LAYER_W = 440;
const LAYER_H = 300;

/* ── Layer contents: design view ── */
function TokensDesign() {
  const swatches = ["var(--accent)", "var(--accent)", "var(--bg)", "var(--surface)", "var(--text-3)", "#ff7a7a"];
  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex gap-2">
        {swatches.map((c) => (
          <div key={c} className="h-10 w-10 rounded-lg border border-white/10" style={{ background: c }} />
        ))}
      </div>
      <div className="flex items-end gap-4 text-white">
        <span className="text-5xl font-semibold leading-none">Aa</span>
        <span className="text-3xl font-semibold leading-none">Aa</span>
        <span className="text-xl font-semibold leading-none">Aa</span>
        <span className="text-sm leading-none text-text-muted">Inter · 48 / 32 / 20 / 14</span>
      </div>
      <div className="flex items-end gap-1.5">
        {[4, 8, 12, 16, 24, 32, 48].map((s) => (
          <div key={s} className="flex flex-col items-center gap-1">
            <div className="w-3 rounded-sm bg-accent/70" style={{ height: s }} />
            <span className="font-mono text-[9px] text-text-muted">{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ComponentsDesign() {
  return (
    <div className="grid h-full grid-cols-2 content-center gap-4 p-6">
      <button className="rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-background">Primary</button>
      <button className="rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-white">Secondary</button>
      <div className="col-span-2 rounded-xl border border-border bg-background/60 px-4 py-2.5 text-sm text-text-muted">
        Amount in USDC
      </div>
      <div className="flex items-center gap-2">
        <div className="relative h-6 w-11 rounded-full bg-accent">
          <div className="absolute right-0.5 top-0.5 h-5 w-5 rounded-full bg-background" />
        </div>
        <span className="text-xs text-text-secondary">Toggle</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="rounded-full bg-accent/15 px-2.5 py-1 text-xs font-medium text-accent">+2.4%</span>
        <span className="rounded-full bg-[#ff7a7a]/15 px-2.5 py-1 text-xs font-medium text-[#ff7a7a]">−0.8%</span>
      </div>
    </div>
  );
}

function ProductDesign() {
  const bars = [38, 52, 44, 66, 58, 74, 62, 88, 80, 96];
  return (
    <div className="flex h-full flex-col gap-4 p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs text-text-muted">Portfolio value</div>
          <div className="text-2xl font-semibold text-white">$248,120.44</div>
        </div>
        <span className="rounded-full bg-accent/15 px-2.5 py-1 text-xs font-medium text-accent">+2.4%</span>
      </div>
      <div className="flex flex-1 items-end gap-1.5">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-accent/20 to-accent/80" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button className="rounded-xl bg-accent py-2 text-sm font-semibold text-background">Buy</button>
        <button className="rounded-xl border border-border py-2 text-sm font-semibold text-white">Sell</button>
      </div>
    </div>
  );
}

/* ── Layer contents: code view ── */
function Code({ lines }: { lines: [string, string][] }) {
  return (
    <pre className="h-full overflow-hidden p-6 font-mono text-[12px] leading-[1.7]">
      {lines.map(([cls, text], i) => (
        <div key={i} className={cls}>
          {text || " "}
        </div>
      ))}
    </pre>
  );
}

const k = "text-[#c792ea]"; // keyword
const s = "text-accent"; // string / value
const p = "text-text-secondary"; // plain
const c = "text-text-muted"; // comment

const TOKENS_CODE: [string, string][] = [
  [c, "/* tokens.css (synced from Tokens Studio) */"],
  [k, "@theme {"],
  [p, "  --color-accent:      var(--accent);"],
  [p, "  --color-surface:     var(--surface);"],
  [p, "  --color-danger:      #ff7a7a;"],
  [p, "  --font-sans:         \"Inter\";"],
  [p, "  --text-display:      3rem;"],
  [p, "  --space-4:           1rem;"],
  [p, "  --radius-xl:         0.75rem;"],
  [k, "}"],
];

const COMPONENTS_CODE: [string, string][] = [
  [c, "// button.tsx (shadcn + cva)"],
  [k, "const buttonVariants = cva("],
  [s, "  \"rounded-xl px-4 py-2.5 font-semibold\","],
  [p, "  { variants: { variant: {"],
  [p, "    primary:   \"bg-accent text-background\","],
  [p, "    secondary: \"border border-border\","],
  [p, "  } } }"],
  [k, ");"],
  [p, ""],
  [c, "// 40+ components, 1:1 with Figma"],
];

const PRODUCT_CODE: [string, string][] = [
  [c, "// portfolio-card.tsx"],
  [k, "export function PortfolioCard({ value, delta }) {"],
  [p, "  return ("],
  [p, "    <Card>"],
  [p, "      <Stat label=\"Portfolio value\" value={value} />"],
  [p, "      <Badge tone=\"positive\">{delta}</Badge>"],
  [p, "      <BarChart data={history} />"],
  [p, "      <Button>Buy</Button>"],
  [p, "    </Card>"],
  [p, "  );"],
  [k, "}"],
];

const LAYERS = [
  { id: "tokens", label: "Tokens", design: <TokensDesign />, code: <Code lines={TOKENS_CODE} /> },
  { id: "components", label: "Components", design: <ComponentsDesign />, code: <Code lines={COMPONENTS_CODE} /> },
  { id: "product", label: "Product", design: <ProductDesign />, code: <Code lines={PRODUCT_CODE} /> },
];

/* ── One floating layer ── */
function Layer({
  index,
  gap,
  mode,
  label,
  design,
  code,
  showLabel,
}: {
  index: number;
  gap: MotionValue<number>;
  mode: Mode;
  label: string;
  design: React.ReactNode;
  code: React.ReactNode;
  showLabel: MotionValue<number>;
}) {
  const z = useTransform(gap, (g) => index * g);
  return (
    <motion.div
      className="absolute inset-0 rounded-2xl border border-white/10 bg-surface shadow-[0_30px_60px_rgba(0,0,0,0.35)]"
      style={{ z, transformStyle: "preserve-3d" }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={mode}
          className="h-full"
          initial={{ opacity: 0, filter: "blur(4px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: 0.25, delay: mode === "code" ? index * 0.06 : 0 }}
        >
          {mode === "design" ? design : code}
        </motion.div>
      </AnimatePresence>
      <motion.div
        className="absolute -left-3 top-1/2 -translate-x-full -translate-y-1/2 whitespace-nowrap font-mono text-xs text-accent"
        style={{ opacity: showLabel }}
      >
        0{index + 1} — {label}
      </motion.div>
    </motion.div>
  );
}

/* ── The 3D object: flat product → tilted, separated layers as `progress` goes 0 → 1 ── */
export function LayerStackObject({
  progress,
  mode,
  className = "",
}: {
  progress: MotionValue<number>;
  mode: Mode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const gap = useTransform(progress, [0, 1], [0, reduce ? 60 : 130]);
  const baseRotX = useTransform(progress, [0, 1], [0, 58]);
  const baseRotZ = useTransform(progress, [0, 1], [0, -32]);
  const showLabel = useTransform(progress, [0.7, 1], [0, 1]);

  // Drag to rotate
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const springX = useSpring(dragX, { stiffness: 140, damping: 18 });
  const springY = useSpring(dragY, { stiffness: 140, damping: 18 });
  const rotateX = useTransform([baseRotX, springY], ([a, b]: number[]) => a - b);
  const rotateZ = useTransform([baseRotZ, springX], ([a, b]: number[]) => a + b);

  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    dragStart.current = { x: e.clientX, y: e.clientY };
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragStart.current) return;
    dragX.set((e.clientX - dragStart.current.x) * 0.25);
    dragY.set(Math.max(-30, Math.min(30, (e.clientY - dragStart.current.y) * 0.2)));
  };
  const onPointerUp = () => {
    dragStart.current = null;
    dragX.set(0);
    dragY.set(0);
  };

  return (
    <div
      className={`relative flex cursor-grab touch-pan-y select-none items-center justify-center active:cursor-grabbing ${className}`}
      style={{ perspective: 1600 }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <motion.div className="relative" style={{ width: LAYER_W, height: LAYER_H, rotateX, rotateZ, transformStyle: "preserve-3d" }}>
        {LAYERS.map((l, i) => (
          <Layer key={l.id} index={i} gap={gap} mode={mode} label={l.label} design={l.design} code={l.code} showLabel={showLabel} />
        ))}
      </motion.div>
    </div>
  );
}

/* ── Design / Code switch ── */
export function ModeSwitch({ mode, onChange }: { mode: Mode; onChange: (m: Mode) => void }) {
  return (
    <div className="inline-flex rounded-full border border-border bg-surface p-1" role="tablist" aria-label="View">
      {(["design", "code"] as const).map((m) => (
        <button
          key={m}
          role="tab"
          aria-selected={mode === m}
          onClick={() => onChange(m)}
          className="relative rounded-full px-5 py-2 text-sm font-semibold capitalize"
        >
          {mode === m && (
            <motion.span layoutId="mode-pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
          )}
          <span className={`relative ${mode === m ? "text-background" : "text-text-secondary"}`}>{m}</span>
        </button>
      ))}
    </div>
  );
}

export type { Mode };

export function LayerStack() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("design");

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const progress = useTransform(smooth, [0.05, 0.6], [0, 1]);

  const headlineOpacity = useTransform(smooth, [0, 0.15], [1, 0]);
  const storyOpacity = useTransform(smooth, [0.4, 0.6], [0, 1]);

  return (
    <section ref={sectionRef} className="relative h-[320vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 md:grid-cols-[1fr_1.2fr] md:px-8">
          {/* Copy */}
          <div className="relative z-10">
            <motion.div style={{ opacity: headlineOpacity }} className="md:absolute md:inset-x-0 md:top-1/2 md:-translate-y-1/2">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">Anahita Aria · Product Designer</p>
              <h1 className="text-4xl font-semibold leading-[1.05] text-white md:text-6xl">
                Every product
                <br />
                is a stack of
                <br />
                decisions.
              </h1>
              <p className="mt-6 max-w-sm text-text-secondary">Scroll to take it apart.</p>
            </motion.div>
            <motion.div style={{ opacity: storyOpacity }} className="hidden md:block">
              <h2 className="text-4xl font-semibold leading-[1.1] text-white md:text-5xl">
                I design the system,
                <br />
                <span className="gradient-text">then I ship it.</span>
              </h2>
              <p className="mt-6 max-w-sm text-text-secondary">
                Tokens, components and products: designed in Figma, built in code, kept 1:1. Six years across fintech, DeFi and
                enterprise.
              </p>
              <div className="mt-8">
                <ModeSwitch mode={mode} onChange={setMode} />
              </div>
            </motion.div>
          </div>

          {/* 3D stack */}
          <LayerStackObject progress={progress} mode={mode} className="h-[520px]" />
        </div>
      </div>
    </section>
  );
}
