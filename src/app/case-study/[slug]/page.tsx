"use client";

import { use } from "react";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { RichCaseStudy } from "@/components/site/rich-case-study";

const RoomieMatchCaseStudy = dynamic(
  () => import("@/components/case-studies/roomie-match").then((m) => m.RoomieMatchCaseStudy),
  { loading: () => <div className="py-20 text-center text-text-muted">Loading...</div> }
);

export default function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);

  // Unlisted draft, kept reachable by its link
  if (slug === "roomie-match") return <RoomieMatchCaseStudy />;

  if (slug !== "backed" && slug !== "carbazaar") notFound();
  return <RichCaseStudy key={slug} slug={slug} />;
}
