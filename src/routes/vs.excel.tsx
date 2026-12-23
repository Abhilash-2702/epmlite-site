import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import {
  PageHero,
  Section,
  SectionHeader,
  CardGrid,
  ComparisonTable,
  CtaBand,
  type ComparisonRow,
} from "@/components/page-sections";
import { StickyCta } from "@/components/sticky-cta";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "Compare", path: "/products" }, { name: "vs Excel", path: "/vs/excel" }];

export const Route = createFileRoute("/vs/excel")({
  head: () =>
    seo({
      title: "Excel Alternatives for FP&A | AI Finance Software – NashOS",
      description:
        "Explore Excel alternatives for FP&A teams. Compare NashOS with Excel for financial planning, forecasting, automation, collaboration and smarter decisions.",
      breadcrumbs: CRUMBS,
      path: "/vs/excel",
    }),
  component: VsExcelPage,
});

const ROWS: ComparisonRow[] = [
  { label: "Setup time", nashos: "Guided set-up from your own file", rival: "0 (already there)", winner: "rival" },
  { label: "Commercial model", nashos: "Quoted to your entity count and volume", rival: "$0–$22 (M365)", winner: "rival" },
  { label: "AI agent", nashos: "45 tools · plain-English reads, drafted writes", rival: "Copilot bolt-on (read-only on data)", winner: "nashos" },
  { label: "Forecast algorithms", nashos: "15 · one-click compare", rival: "Manual / add-in", winner: "nashos" },
  { label: "Audit trail", nashos: "Per-save log · before/after on most draft edits", rival: "OneDrive version history", winner: "draw" },
  { label: "Multi-entity consolidation", nashos: "Automated (10-dim cube)", rival: "Manual cross-sheet rebuilds", winner: "nashos" },
  { label: "Variance investigation", nashos: "Ask in chat, ranked by impact", rival: "Manual drill-down", winner: "nashos" },
  { label: "What-if scenarios", nashos: "Live slider · saves stack", rival: "Copy sheet, change inputs, hope", winner: "nashos" },
  { label: "Multi-user collaboration", nashos: "Concurrent · roles + dimension scopes", rival: "Sequential edits, conflict files", winner: "nashos" },
  { label: "Best fit", nashos: "FP&A teams · multi-entity", rival: "Solo bookkeeper · simple co", winner: "draw" },
];

const CARDS = [
  {
    title: "Excel doesn't break. Until it does.",
    body:
      "Three months of growth, one acquisition, or one new entity later — and the workbook starts crashing, the consolidation breaks, and one bad =SUM() ruins the variance pack. We've all lived this. NashOS is what you migrate to when the spreadsheet stops scaling.",
  },
  {
    title: "An audit log, not file versions",
    body:
      "OneDrive version history keeps earlier copies of the whole workbook. NashOS keeps a log instead: edits committed from a Nash draft card record their actor and timestamp, most with before/after values — filterable, exportable, and never removed by retention — and every grid save and bulk load is recorded with who saved it, when and how many rows it inserted or updated.",
  },
  {
    title: "Copilot reads. NashOS writes (safely).",
    body:
      'Excel Copilot can summarize a range. The NashOS agent reads the plan and drafts changes to it — "hire 3 engineers and show the impact" previews the change on the plan, and saving it is a draft you confirm before commit. No silent edits. Every committed draft is recorded with who posted it and when, and an administrator can revert a figure edit posted from a Nash fact draft card.',
  },
  {
    title: "Variance investigation from one question",
    body:
      "EBITDA off this month? Ask the chat. It pulls the top contributors ranked by financial impact, drills down, and gives you the answer with one click to drill further. The hours-of-VLOOKUPs ritual is over.",
  },
];

function VsExcelPage() {
  return (
    <PageShell crumbs={CRUMBS}>
      <PageHero
        tight
        eyebrow="NashOS vs Excel"
        title="When the spreadsheet stack"
        highlight="stops scaling."
        lede="70% of mid-market finance teams still run on Excel. It works — until headcount, entities, or board cadence breaks it. NashOS is the AI-native upgrade for teams that have outgrown the spreadsheet but can't justify Anaplan."
        primaryCta={{ label: "Try with your data", to: "/try" }}
        secondaryCta={{ label: "Book a walkthrough", to: "/demo" }}
      />

      <Section>
        <SectionHeader title="Side-by-side" />
        <ComparisonTable rivalName="Excel" rows={ROWS} />
      </Section>

      <Section>
        <SectionHeader title="What changes when you leave Excel" />
        <CardGrid items={CARDS} cols={2} />
      </Section>

      <Section>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="surface-card p-7">
            <p className="text-xs uppercase tracking-[0.2em] text-gold mb-3 font-semibold">
              NashOS is for you if
            </p>
            <p className="text-foreground/90 leading-relaxed">
              Your close has slipped past 8 days, your variance pack takes longer than the
              meeting it serves, and one broken formula has cost you a board cycle. You want
              auditability, not version history.
            </p>
          </div>
          <div className="surface-card p-7">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3 font-semibold">
              Stay in Excel if
            </p>
            <p className="text-foreground/90 leading-relaxed">
              You're a solo bookkeeper or a sub-10-person company with one entity, no
              consolidation, no board pack, and no plans to grow into needing them. Excel is
              fine.
            </p>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Stop fighting the"
        highlight="spreadsheet."
        primaryCta={{ label: "Try with your data", to: "/try" }}
        secondaryCta={{ label: "Book a demo", to: "/demo" }}
      />
      <StickyCta label="Book a demo" to="/demo" />
    </PageShell>
  );
}
