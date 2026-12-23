import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Sparkles, ShieldCheck, FileSpreadsheet } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import {
  PageHero,
  Section,
  SectionHeader,
  StatGrid,
  CardGrid,
  FaqList,
  CtaBand,
} from "@/components/page-sections";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "Financial close software", path: "/financial-close-software" }];

export const Route = createFileRoute("/financial-close-software")({
  head: () =>
    seo({
      title: "Financial Close Automation | AI Financial Close Software – NashOS",
      description:
        "Financial Close Automation with NashOS. Speed up reconciliation, consolidation, reporting and variance analysis with AI-powered financial close automation.",
      breadcrumbs: CRUMBS,
      path: "/financial-close-software",
    }),
  component: FinancialCloseSoftwarePage,
});

const STAT = [
  { num: "One run", label: "Collect, reconcile, calculate, review and report in a single close run" },
  { num: "One cube", label: "The variance pack is assembled from it, not rebuilt in slides" },
  { num: "45", label: "AI agent tools covering the day-to-day work" },
  { num: "15", label: "Forecast algorithms compared side-by-side" },
];

const PILLARS = [
  {
    Icon: Clock,
    title: "Reconciliation on every load, not a month-end sprint",
    body:
      "Connectors run on schedule, not on a deadline, and a schedule set to run the full close reconciles every new load. Trial balance is already in the cube when close starts. Reconciliation lives in queryable tables, not a Slack thread.",
  },
  {
    Icon: Sparkles,
    title: "The variance pack, assembled from the cube",
    body:
      "Top movers ranked by financial impact, not raw %. The pack is assembled from the cube instead of rebuilt in slides each period. Auto-drafted, board-ready paragraph commentary is on the near-term roadmap.",
  },
  {
    Icon: ShieldCheck,
    title: "An audit trail, not version control",
    body:
      "Every edit committed from a Nash draft card has a who and a when, most with before-after JSON, and every grid save and bulk load is recorded with who saved it, when and how many rows it inserted or updated.",
  },
  {
    Icon: FileSpreadsheet,
    title: "P&L · Balance Sheet · Cash Flow with full hierarchy",
    body:
      "Drill from rollups to leaves. Multi-currency, multi-entity. CSV / Excel / PDF export from any view. Variance vs budget on every line.",
  },
];

const COMPARISON = [
  { tool: "NashOS", close: "Runs as one close run", live: "A pilot on your own numbers", price: "On request", highlight: true },
  { tool: "Excel + BI stack", close: "11–14 days", live: "Already running", price: "$0 + soul" },
  { tool: "Anaplan", close: "5–7 days", live: "6–9 months", price: "$150k+ / yr" },
  { tool: "Workday Adaptive", close: "5–8 days", live: "3–6 months", price: "$50k+ / yr" },
  { tool: "Oracle EPM", close: "7–9 days", live: "9–12 months", price: "$200k+ / yr" },
  { tool: "Vena", close: "6–9 days", live: "3–5 months", price: "$25k+ / yr" },
];

const FAQ = [
  {
    question: "What is financial close software?",
    answer:
      "Financial close software automates the month-end and quarter-end close. Financial close automation covers pulling trial balance from your ERP, reconciling across entities, generating P&L / Balance Sheet / Cash Flow, and assembling the variance pack for the board. NashOS adds an agentic AI layer that ranks the top movers, runs forecasts, and answers plain-English questions about the cube.",
  },
  {
    question: "How can I close my books faster?",
    answer:
      "CFO AI tools only help if they attack the right bottleneck. A slow close has three: (1) waiting for trial balance and reconciliation, (2) building the variance pack from scratch every period, (3) hand-writing commentary on the top movers. NashOS collapses each: scheduled connectors land trial balance before close starts, the agent ranks top movers by financial impact so commentary starts from a ranked list rather than a blank page (auto-drafted paragraphs are on the near-term roadmap), and the audit trail replaces the 'who changed what' Slack thread.",
  },
  {
    question: "Is NashOS an alternative to Anaplan, Adaptive, or Oracle EPM?",
    answer:
      "Yes. NashOS is built for finance teams that want the planning + close + reporting capability of Anaplan or Workday Adaptive Planning without the $150k+ ACV and 6-month rollout. Pricing is quoted against your entity count, data volume and rollout pace. Side-by-side comparisons available at /vs/anaplan, /vs/adaptive, and /vs/excel.",
  },
  {
    question: "Does it integrate with NetSuite or QuickBooks?",
    answer:
      "Yes. The NetSuite (SuiteQL) and QuickBooks Online engines are built and covered by automated tests as inbound (pull) sources, alongside SAP S/4HANA and Stripe, and we set those up with you. REST API, SFTP, Excel and CSV connectors are self-serve today, with connection testing and run history, and REST API and SFTP sources can be pulled on a schedule you set (hourly, daily, weekly or a custom cron).",
  },
  {
    question: "How long does finance automation software take to set up?",
    answer:
      "It depends on your data and systems. Connect your trial balance (REST, SFTP, Excel, or CSV), and the 10-dimension cube absorbs it. A guided set-up takes your file, maps your accounts and builds your workspace, and a full driver-based plan with custom formulas is built with our team during onboarding.",
  },
  {
    question: "Are CFO AI tools safe? Can the agent auto-write to my financial data?",
    answer:
      "No auto-writes from chat. Every chat-driven mutation produces a draft that the user must Post to commit. The backend re-validates the draft on commit. Audit trail captures actor and timestamp for every edit committed from a draft, and before/after JSON for most; grid saves and bulk loads are logged per save. The LLM never writes to the database directly — every tool call is server-side authenticated.",
  },
];

function FinancialCloseSoftwarePage() {
  return (
    <PageShell crumbs={CRUMBS}>
      <PageHero
        tight
        eyebrow="Month-end close"
        title="Financial Close Automation"
        subtitle="The month-end close, run as a system."
        lede={
          <>
            Multi-entity, multi-currency consolidation with an audit trail by construction, not
            a monthly fire drill. Financial close automation means the close runs as a system
            rather than a deadline.
          </>
        }
        primaryCta={{ label: "Try with your data", to: "/try" }}
        secondaryCta={{ label: "See ROI", to: "/calculator" }}
      />

      <Section>
        <StatGrid items={STAT} cols={4} />
      </Section>

      <Section className="pt-0">
        <SectionHeader
          title="What financial close automation changes, week by week"
          caption="It is not one feature. It is the removal of the wait states that make a close slow."
        />
        <div className="max-w-3xl space-y-5 text-foreground/85 leading-relaxed">
          <p>
            The first wait is for data. Connectors pull the trial balance on a schedule (hourly,
            nightly or weekly), so it is already in the cube when close starts. The second
            is reconciliation across entities and currencies, which runs as computation
            (intercompany matching, non-controlling interests, period-average FX under IAS 21)
            instead of as a spreadsheet exercise. The third is the variance pack, assembled from
            the cube with movers ranked by financial impact rather than rebuilt in slides.
          </p>
          <p>
            Because each of those steps leaves a record — every connector run and grid save logged
            with who and when, and most edits committed from a Nash draft card with their
            before-and-after values — sign-off
            changes too: the reviewer opens a query, not a Slack thread. That is the operating
            model we call{" "}
            <Link to="/continuous-finance" className="text-gold hover:underline">
              continuous finance
            </Link>{" "}
            — a close that is always current, verified at month-end rather than assembled there.
          </p>
        </div>
      </Section>

      <Section>
        <SectionHeader
          title="Where financial close automation actually removes the work"
          caption="Most close-cycle pain isn't the journal entries. It's the days of human reconciliation either side. Finance automation software earns its place by removing that work, not by adding dashboards."
        />
        <CardGrid items={PILLARS} cols={2} />
      </Section>

      <Section>
        <SectionHeader title="Versus the alternatives" />
        <div className="surface-card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-[0.14em] text-muted-foreground">
                <th className="text-left font-semibold px-5 py-4">Tool</th>
                <th className="text-left font-semibold px-5 py-4">Typical close</th>
                <th className="text-left font-semibold px-5 py-4">Time-to-live</th>
                <th className="text-left font-semibold px-5 py-4">Starting price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {COMPARISON.map((row) => (
                <tr
                  key={row.tool}
                  className={row.highlight ? "bg-gold/5" : undefined}
                >
                  <td className="px-5 py-4 font-semibold">{row.tool}</td>
                  <td
                    className={`px-5 py-4 ${row.highlight ? "text-gold font-semibold" : "text-foreground/85"}`}
                  >
                    {row.close}
                  </td>
                  <td
                    className={`px-5 py-4 ${row.highlight ? "text-gold font-semibold" : "text-foreground/85"}`}
                  >
                    {row.live}
                  </td>
                  <td className="px-5 py-4 text-foreground/85">{row.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground italic">
          Approximate ranges for the other tools, from public reviews + sales data. Your mileage will vary.
        </p>
      </Section>

      <Section>
        <SectionHeader title="Common questions" />
        <div className="max-w-3xl">
          <FaqList items={FAQ} />
        </div>
      </Section>

      <CtaBand
        title="See it on your"
        highlight="real numbers."
        lede="15-minute walkthrough on your trial balance. No slides, no sales script."
        primaryCta={{ label: "Try with your data", to: "/try" }}
        secondaryCta={{ label: "Book a demo", to: "/demo" }}
      />
    </PageShell>
  );
}
