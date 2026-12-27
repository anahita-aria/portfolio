"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Heart, Layers, Lightbulb, Users } from "lucide-react";

const ACCENT = "#F5F590";

const PHASES = [
  { week: "Weeks 1–2", phase: "Empathy", text: "User research, interviews, competitive analysis", Icon: Heart },
  { week: "Weeks 2–3", phase: "Define", text: "Personas, empathy map, user journey", Icon: Users },
  { week: "Weeks 3–4", phase: "Ideate", text: "User flow, card sorting, information architecture", Icon: Lightbulb },
  { week: "Weeks 4–6", phase: "Design", text: "Wireframes, high-fidelity design, prototype", Icon: Layers },
  { week: "Weeks 5–6", phase: "Test", text: "Feedback, conclusions, future concepts", Icon: CheckCircle2 },
];

const HEX =
  "M33.7805 1.18837C37.0707 -0.396125 40.9035 -0.396124 44.1937 1.18837L65.8356 11.6106C69.1258 13.1951 71.5155 16.1916 72.3281 19.7519L77.6732 43.1704C78.4858 46.7307 77.633 50.4673 75.3561 53.3225L60.3794 72.1026C58.1025 74.9578 54.6493 76.6207 50.9974 76.6207H26.9768C23.3249 76.6207 19.8717 74.9578 17.5948 72.1026L2.61813 53.3225C0.34121 50.4673 -0.51165 46.7307 0.300974 43.1704L5.64608 19.7519C6.4587 16.1916 8.84836 13.1951 12.1386 11.6106L33.7805 1.18837Z";

/* The five phase cards from the original CarBazaar page */
function Cards({ animate }: { animate: boolean }) {
  return (
    <div className="flex flex-wrap justify-center gap-5">
      {PHASES.map(({ week, phase, text, Icon }, i) => {
        const lit = phase === "Define";
        const card = (
          <>
            <div className="flex items-start gap-4 flex-1">
              <div className="relative shrink-0 w-[64px] h-[64px]">
                <svg viewBox="0 0 77.9742 76.6207" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
                  <path d={HEX} fill={lit ? "var(--surface)" : ACCENT} />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Icon size={28} className={lit ? "text-white" : "text-[var(--surface)]"} aria-hidden="true" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className={`!m-0 !mb-2 !text-xl md:!text-2xl !font-normal ${lit ? "!text-[#3D3D3D]" : "!text-white"}`}>{phase}</h3>
                <p className={`!m-0 text-sm leading-relaxed tracking-[-0.3px] ${lit ? "!text-[#3D3D3D]/80" : "!text-white/80"}`}>{text}</p>
              </div>
            </div>
            <p className={`!m-0 text-xl md:text-2xl whitespace-nowrap text-center mt-4 ${lit ? "!text-[#3D3D3D]/50" : "!text-[var(--text-3)]"}`}>{week}</p>
          </>
        );
        const cls = `relative rounded-[24px] md:rounded-[40px] p-5 md:p-6 pb-4 md:pb-5 w-full sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)] min-h-[180px] md:min-h-[220px] flex flex-col shadow-[0_-28px_108px_0_rgba(11,11,13,0.74)] ${lit ? "bg-[#F5F590]" : "bg-[var(--surface)]"}`;
        return animate ? (
          <motion.div key={phase} className={cls} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            {card}
          </motion.div>
        ) : (
          <div key={phase} className={cls}>{card}</div>
        );
      })}
    </div>
  );
}

/* The patterned illustration with a band of light flowing through it, from the original page */
function FlowingPattern() {
  const band = {
    maskImage: "linear-gradient(var(--elec-angle), transparent 0%, transparent var(--elec-start), #fff var(--elec-mid1), #fff var(--elec-mid2), transparent var(--elec-end), transparent 100%)",
    WebkitMaskImage: "linear-gradient(var(--elec-angle), transparent 0%, transparent var(--elec-start), #fff var(--elec-mid1), #fff var(--elec-mid2), transparent var(--elec-end), transparent 100%)",
  } as React.CSSProperties;
  const masked = {
    maskImage: "url('/projects/pattern-union.svg')",
    WebkitMaskImage: "url('/projects/pattern-union.svg')",
    maskSize: "100% 100%",
    WebkitMaskSize: "100% 100%",
  } as React.CSSProperties;
  return (
    <div className="absolute right-0 top-[10%] pointer-events-none opacity-50" aria-hidden="true">
      <div className="relative w-[650px] h-[650px]">
        <img src="/projects/pattern-union.svg" alt="" className="w-full h-full rotate-180 opacity-30" />
        <div className="absolute inset-0 rotate-180" style={masked}>
          <div className="w-full h-full cb-electricity" style={{ ...band, background: ACCENT, filter: `drop-shadow(0 0 8px ${ACCENT}) drop-shadow(0 0 20px rgba(245,245,144,0.6))` }} />
        </div>
        <div className="absolute inset-0 rotate-180" style={masked}>
          <div className="w-full h-full cb-electricity" style={{ ...band, background: ACCENT, filter: "blur(6px) brightness(2)", opacity: 0.7 }} />
        </div>
      </div>
      <style>{`
        @property --elec-angle { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
        @property --elec-start { syntax: '<percentage>'; inherits: false; initial-value: 0%; }
        @property --elec-mid1 { syntax: '<percentage>'; inherits: false; initial-value: 0%; }
        @property --elec-mid2 { syntax: '<percentage>'; inherits: false; initial-value: 0%; }
        @property --elec-end { syntax: '<percentage>'; inherits: false; initial-value: 0%; }
        .cb-electricity { animation: cbElectricity 5s ease-in-out infinite; }
        @keyframes cbElectricity {
          0%   { --elec-angle: 0deg;  --elec-start: 70%; --elec-mid1: 80%; --elec-mid2: 95%; --elec-end: 100%; }
          30%  { --elec-angle: 0deg;  --elec-start: 15%; --elec-mid1: 25%; --elec-mid2: 45%; --elec-end: 55%; }
          50%  { --elec-angle: 45deg; --elec-start: 5%;  --elec-mid1: 15%; --elec-mid2: 35%; --elec-end: 50%; }
          75%  { --elec-angle: 90deg; --elec-start: 30%; --elec-mid1: 45%; --elec-mid2: 65%; --elec-end: 75%; }
          100% { --elec-angle: 90deg; --elec-start: 75%; --elec-mid1: 85%; --elec-mid2: 98%; --elec-end: 100%; }
        }
        @media (prefers-reduced-motion: reduce) { .cb-electricity { animation: none; } }
      `}</style>
    </div>
  );
}

export function CarbazaarProcess() {
  return (
    <section id="process" className="sec cs-sec relative overflow-hidden" data-spec="case.process · cards + flowing pattern">
      <FlowingPattern />
      <div className="w relative z-10">
        <h2 style={{ marginBottom: 8 }}>Six weeks, start to prototype</h2>
        <p>Research and design overlapped, so testing started while the final screens were still in progress.</p>
        <div className="relative mt-10 max-w-4xl mx-auto">
          <Cards animate />
        </div>
      </div>
    </section>
  );
}
