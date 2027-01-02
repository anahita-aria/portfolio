"use client";

import { useEffect, useRef } from "react";
import { BACKED_HTML, CARBAZAAR_HTML, GOLD_HTML } from "@/components/site/case-templates";
import { fillRich } from "@/components/site/rich";

const HTML: Record<string, string> = { backed: BACKED_HTML, carbazaar: CARBAZAAR_HTML, "gold-investment": GOLD_HTML };

/* A full case study from the prototype: static markup, then carousels, flows, persona stack and videos wired up */
export function RichCaseStudy({ slug }: { slug: "backed" | "carbazaar" | "gold-investment" }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) fillRich(ref.current);
  }, [slug]);

  return <div ref={ref} dangerouslySetInnerHTML={{ __html: HTML[slug] }} />;
}
