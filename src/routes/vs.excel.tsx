import { createFileRoute } from "@tanstack/react-router";
import { Band } from "@/components/home/band";
import { Page, PageHero } from "@/components/page/page";
import { CtaStrip, Head } from "@/components/page/blocks";
import { WhatChanges } from "@/components/page/compare/excel";
import { TwoEnds, VerdictTable, type VerdictRow } from "@/components/page/compare/parts";
import { ExcelFigure } from "@/components/page/figures/vs-excel";
import { StickyCta } from "@/components/sticky-cta";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [
  { name: "Compare", path: "/products" },
  { name: "vs Excel", path: "/vs/excel" },
];

export const Route = createFileRoute("/vs/excel")({
  head: () =>
    seo({
      title: "Excel Alternatives for FP&A | AI Finance Software – NashOS",
      description:
        "Explore Excel alternatives for FP&A teams. Compare NashOS with Excel for financial planning, forecasting, automation, collaboration and smarter decisions.",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/vs/excel",
    }),
  component: VsExcelPage,
});

const ROWS: VerdictRow[] = [
  {
    label: "Setup time",
    nashos: "Guided set-up from your own file",
    rival: "0 (already there)",
    winner: "rival",
  },
  {
    label: "Commercial model",
    nashos: "Quoted to your entity count and volume",
    rival: "$0–$22 (M365)",
    winner: "rival",
  },
  {
    label: "AI agent",
    nashos: "45 tools · plain-English reads, drafted writes",
    rival: "Copilot bolt-on (read-only on data)",
    winner: "nashos",
  },
  {
    label: "Forecast algorithms",
    nashos: "15 · one-click compare",
    rival: "Manual / add-in",
    winner: "nashos",
  },
  {
    label: "Audit trail",
    nashos: "Per-save log · before/after on most draft edits",
    rival: "OneDrive version history",
    winner: "draw",
  },
  {
    label: "Multi-entity consolidation",
    nashos: "Automated (10-dim cube)",
    rival: "Manual cross-sheet rebuilds",
    winner: "nashos",
  },
  {
    label: "Variance investigation",
    nashos: "Ask in chat, ranked by impact",
    rival: "Manual drill-down",
    winner: "nashos",
  },
  {
    label: "What-if scenarios",
    nashos: "Live slider · saves stack",
    rival: "Copy sheet, change inputs, hope",
    winner: "nashos",
  },
  {
    label: "Multi-user collaboration",
    nashos: "Concurrent · roles + dimension scopes",
    rival: "Sequential edits, conflict files",
    winner: "nashos",
  },
  {
    label: "Best fit",
    nashos: "FP&A teams · multi-entity",
    rival: "Solo bookkeeper · simple co",
    winner: "draw",
  },
];

function VsExcelPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="NashOS vs Excel"
        title={
          <>
            When the <span className="pg-nb">spreadsheet stack</span>{" "}
          </>
        }
        highlight="stops scaling."
        lede="70% of mid-market finance teams still run on Excel. It works, until headcount, entities, or board cadence breaks it. NashOS is the AI-native upgrade for teams that have outgrown the spreadsheet but can't justify Anaplan."
        primaryCta={{ label: "Try with your data", to: "/try" }}
        secondaryCta={{ label: "Book a walkthrough", to: "/demo" }}
        figure={<ExcelFigure />}
      />

      <Band tone="light">
        <Head title={<span id="sbs">Side-by-side</span>} />
        <VerdictTable rival="Excel" rows={ROWS} labelledBy="sbs" />
      </Band>

      <Band tone="navy">
        <WhatChanges />
      </Band>

      <Band tone="light">
        <TwoEnds
          ends={[
            {
              title: "NashOS is for you if",
              parts: [
                "Your close has slipped past 8 days,",
                "your variance pack takes longer than the meeting it serves,",
                "and one broken formula has cost you a board cycle.",
                "You want auditability, not version history.",
              ],
            },
            {
              title: "Stay in Excel if",
              parts: [
                "You're a solo bookkeeper or a sub-10-person company with one entity, no consolidation, no board pack,",
                "and no plans to grow into needing them.",
                "Excel is fine.",
              ],
            },
          ]}
        />
        <CtaStrip
          title="Stop fighting the"
          highlight="spreadsheet."
          primaryCta={{ label: "Try with your data", to: "/try" }}
          secondaryCta={{ label: "Book a demo", to: "/demo" }}
        />
      </Band>
      <StickyCta label="Book a demo" to="/demo" />
    </Page>
  );
}
