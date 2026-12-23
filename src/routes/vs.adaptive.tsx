import { createFileRoute } from "@tanstack/react-router";
import { Band } from "@/components/home/band";
import { Page, PageHero } from "@/components/page/page";
import { CtaStrip, Head } from "@/components/page/blocks";
import { WhatYouGet } from "@/components/page/compare/adaptive";
import { TwoEnds, VerdictTable, type VerdictRow } from "@/components/page/compare/parts";
import { AdaptiveFigure } from "@/components/page/figures/vs-adaptive";
import { StickyCta } from "@/components/sticky-cta";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [
  { name: "Compare", path: "/products" },
  { name: "vs Adaptive", path: "/vs/adaptive" },
];

export const Route = createFileRoute("/vs/adaptive")({
  head: () =>
    seo({
      title: "Adaptive Planning Alternatives | AI FP&A Software – NashOS",
      description:
        "Explore Adaptive Planning alternatives for modern FP&A teams. Compare NashOS for AI-powered planning, forecasting, automation and faster financial decisions.",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/vs/adaptive",
    }),
  component: VsAdaptivePage,
});

const ROWS: VerdictRow[] = [
  {
    label: "Setup time",
    nashos: "Guided set-up from your own file",
    rival: "3–6 months",
    winner: "draw",
  },
  {
    label: "Commercial model",
    nashos: "Quoted to your entity count and volume",
    rival: "Six-figure annual contract",
    winner: "nashos",
  },
  {
    label: "AI architecture",
    nashos: "Native · 45 tools",
    rival: "Bolt-on assistant",
    winner: "nashos",
  },
  {
    label: "Forecast algorithms",
    nashos: "15 · side-by-side compare",
    rival: "2–3 traditional",
    winner: "nashos",
  },
  { label: "What-if scenarios", nashos: "Live slider · sub-second", rival: "Yes", winner: "draw" },
  {
    label: "Excel-like grids",
    nashos: "Yes (chat-first, grid fallback)",
    rival: "Yes (grid-first)",
    winner: "draw",
  },
  { label: "Workday HRIS integration", nashos: "Roadmap", rival: "Native", winner: "rival" },
  {
    label: "Audit trail",
    nashos: "Per-save log · before/after on most draft edits",
    rival: "Yes",
    winner: "draw",
  },
  { label: "Multi-entity / currency", nashos: "10-dim cube", rival: "Yes", winner: "draw" },
  { label: "Plain-English query", nashos: "Native chat agent", rival: "Limited", winner: "nashos" },
];

function VsAdaptivePage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="NashOS vs Adaptive"
        title={
          <>
            <span className="pg-nb">AI-native planning,</span>
            {" without the "}
          </>
        }
        highlight="Workday tax."
        lede="Workday Adaptive Planning is a great fit if you're already a Workday HCM customer. If you're not, you're paying an enterprise tax for a tool that wasn't designed around modern AI. NashOS is the alternative: AI-first, mid-market price."
        primaryCta={{ label: "Try with your data", to: "/try" }}
        secondaryCta={{ label: "Book a walkthrough", to: "/demo" }}
        figure={<AdaptiveFigure />}
      />

      <Band tone="light">
        <Head title={<span id="sbs">Side-by-side</span>} />
        <VerdictTable rival="Adaptive" rows={ROWS} labelledBy="sbs" />
      </Band>

      <Band tone="navy">
        <WhatYouGet />
      </Band>

      <Band tone="light">
        <TwoEnds
          ends={[
            {
              title: "NashOS is for you if",
              parts: [
                "You want a planning tool that's AI-native, not retrofitted.",
                "You're not on Workday HCM (or don't care about that integration).",
                "You want to start with a free pilot on your own numbers, with no commitment.",
              ],
            },
            {
              title: "Adaptive is for you if",
              parts: [
                "You're a Workday HCM customer wanting tight HR + finance integration,",
                "you have an enterprise FP&A team,",
                "and your IT can manage a 3–6 month rollout.",
              ],
            },
          ]}
        />
        <CtaStrip
          title="Stop paying for an"
          highlight="AI bolt-on."
          primaryCta={{ label: "Try with your data", to: "/try" }}
          secondaryCta={{ label: "Book a demo", to: "/demo" }}
        />
      </Band>
      <StickyCta label="Book a demo" to="/demo" />
    </Page>
  );
}
