"use client";

import Link from "next/link";
import dynamic from "next/dynamic";

const CarbazaarCaseStudy = dynamic(
  () => import("@/components/case-studies/carbazaar").then((m) => m.CarbazaarCaseStudy),
  { loading: () => <div className="py-20 text-center text-text-muted">Loading...</div> }
);

const FACTS: [string, string][] = [
  ["Role", "Senior Product Designer, Max Holding"],
  ["Users", "Luxury car dealers and platform admins"],
  ["Timeline", "6 weeks, June – August 2023"],
  ["Platform", "Web app, B2B"],
];

const RESULTS: [string, string][] = [
  ["10", "interviews: 5 dealers and 5 platform admins"],
  ["90%", "struggled with manual searches across fragmented platforms"],
  ["3–5 → 1", "auction tools consolidated into one dashboard"],
];

/* CarBazaar: the shared case-study header, then the original case study with its own brand */
export function CarbazaarPage() {
  return (
    <>
      <section className="sec page-hero" data-spec="case.hero">
        <div className="w">
          <Link className="link-ar" href="/work" style={{ fontSize: 14, color: "var(--text-3)" }}>← All work</Link>
          <div className="hero-split">
            <div>
              <p className="mono muted" style={{ fontSize: 12, margin: "16px 0 12px" }}>Case study · B2B luxury car auctions · June – August 2023</p>
              <h1 className="h-lg" style={{ maxWidth: 940 }}>
                CarBazaar: one place for European dealers to source, bid and track luxury cars
              </h1>
              <p className="lead">
                Dealers were juggling 3 to 5 auction sites with inconsistent data, manual request tracking and no idea where a request stood. I designed one platform for discovering, bidding on and procuring premium vehicles.
              </p>
            </div>
            <figure className="shot"><img src="/media/cb-cover.webp" alt="CarBazaar24 landing page" /></figure>
          </div>
          <div className="facts-row">
            {FACTS.map(([a, b]) => (
              <div key={a}><span>{a}</span>{b}</div>
            ))}
          </div>
          <div className="results">
            {RESULTS.map(([a, b]) => (
              <div key={b}>
                <b>{a}</b>
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CarbazaarCaseStudy />

      <section className="sec" data-spec="case.next" style={{ paddingTop: 64 }}>
        <div className="w">
          <Link className="next-cs" href="/case-study/backed">
            <span className="mono muted" style={{ fontSize: 12 }}>Next case study</span>
            <b>Backed: a DeFi protocol experts respect and first-timers can use →</b>
          </Link>
        </div>
      </section>
    </>
  );
}
