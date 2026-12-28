import { createFileRoute, Link } from "@tanstack/react-router";
import { Band } from "@/components/base/band";
import { Page, PageHero } from "@/components/page/page";
import { CtaStrip, Head, Note, Questions, Tallies, type Tally } from "@/components/page/blocks";
import type { ScaleRow } from "@/components/page/tables";
import {
  CloseTable,
  CloseWaits,
  CubeMark,
  Record,
  RunMark,
  Savings,
  type Saving,
  type Wait,
} from "@/components/page/automation/close";
import { CloseFigure } from "@/components/page/figures/close";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "Financial close software", path: "/financial-close-software" }];

export const Route = createFileRoute("/financial-close-software")({
  head: () =>
    seo({
      title: "Financial Close Automation | AI Financial Close Software – NashOS",
      description:
        "Financial Close Automation with NashOS. Speed up reconciliation, consolidation, reporting and variance analysis with AI-powered financial close automation.",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/financial-close-software",
      faq: import.meta.env.SSR ? FAQ : undefined,
    }),
  component: FinancialCloseSoftwarePage,
});

const STAT: Tally[] = [
  {
    num: "One run",
    label: "Collect, reconcile, calculate, review and report in a single close run",
    mark: <RunMark />,
  },
  {
    num: "One cube",
    label: "The variance pack is assembled from it, not rebuilt in slides",
    mark: <CubeMark />,
  },
  { num: "45+", label: "AI agent tools covering the day-to-day work", of: 45 },
  { num: "15", label: "Forecast algorithms compared side-by-side", of: 15 },
];

// One paragraph in three parts. `from` and `to` are the text's own words again, for
// the small drawing at the end of each row.
const WAITS: Wait[] = [
  {
    lead: "The first wait is for data.",
    rest: "Connectors pull the trial balance on a schedule (hourly, nightly or weekly), so it is already in the cube when close starts.",
    from: "wait for data",
    to: "already in the cube",
  },
  {
    lead: "The second is reconciliation across entities and currencies,",
    rest: "which runs as computation (intercompany matching, non-controlling interests, period-average FX under IAS 21) instead of as a spreadsheet exercise.",
    from: "spreadsheet exercise",
    to: "computation",
  },
  {
    lead: "The third is the variance pack,",
    rest: "assembled from the cube with movers ranked by financial impact rather than rebuilt in slides.",
    from: "rebuilt in slides",
    to: "assembled from the cube",
  },
];

const PILLARS: [Saving, Saving, Saving, Saving] = [
  {
    title: "Reconciliation on every load, not a month-end sprint",
    body: "Connectors run on schedule, not on a deadline, and a schedule set to run the full close reconciles every new load. Trial balance is already in the cube when close starts. Reconciliation lives in queryable tables, not a Slack thread.",
  },
  {
    title: "The variance pack, assembled from the cube",
    body: "Top movers ranked by financial impact, not raw %. The pack is assembled from the cube instead of rebuilt in slides each period. Auto-drafted, board-ready paragraph commentary is on the near-term roadmap.",
  },
  {
    title: "An audit trail, not version control",
    body: "Every edit committed from a Nash draft card has a who and a when, most with before-after JSON, and every grid save and bulk load is recorded with who saved it, when and how many rows it inserted or updated.",
  },
  {
    title: "P&L · Balance Sheet · Cash\u00a0Flow with full hierarchy",
    body: "Drill from rollups to leaves. Multi-currency, multi-entity. CSV / Excel / PDF export from any view. Variance vs budget on every line.",
  },
];

// `from` and `to` draw the typical close on a scale of days, from day 0. We state no number of
// days for NashOS, so its row has no bar.
const COMPARISON: ScaleRow[] = [
  {
    name: "NashOS",
    from: 0,
    to: 0,
    cells: ["Runs as one close run", "A pilot on your own numbers", "On request"],
    highlight: true,
  },
  {
    name: "Excel + BI stack",
    from: 11,
    to: 14,
    cells: ["11–14 days", "Already running", "$0 + soul"],
  },
  { name: "Anaplan", from: 5, to: 7, cells: ["5–7 days", "6–9 months", "Quoted per customer"] },
  {
    name: "Workday Adaptive",
    from: 5,
    to: 8,
    cells: ["5–8 days", "3–6 months", "Quoted per customer"],
  },
  { name: "Oracle EPM", from: 7, to: 9, cells: ["7–9 days", "9–12 months", "List price per user"] },
  { name: "Vena", from: 6, to: 9, cells: ["6–9 days", "3–5 months", "Quoted per customer"] },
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
      "Yes. NashOS is built for finance teams that want the planning + close + reporting capability of Anaplan or Workday Adaptive Planning without the 6-month rollout. Pricing is quoted against your entity count, data volume and rollout pace. Side-by-side comparisons available at /vs/anaplan, /vs/adaptive, and /vs/excel.",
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
      "No auto-writes from chat. Every chat-driven mutation produces a draft that the user must Post to commit. The backend re-validates the draft on commit. Audit trail captures actor and timestamp for every edit committed from a draft, and before/after JSON for most; grid saves and bulk loads are logged per save. The LLM never writes to the database directly: every tool call is server-side authenticated.",
  },
];

function FinancialCloseSoftwarePage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Month-end close"
        title="Financial Close Automation"
        subtitle="The month-end close, run as a system."
        lede={
          <>
            Multi-entity, multi-currency consolidation with an audit trail by construction, not a
            monthly fire drill. Financial close automation means the close runs as a system rather
            than a deadline.
          </>
        }
        primaryCta={{ label: "Try with your data", to: "/try" }}
        secondaryCta={{ label: "See ROI", to: "/calculator" }}
        figure={<CloseFigure />}
      />

      <Band tone="light">
        <Tallies items={STAT} />
        <Head
          title="What financial close automation changes"
          caption="It is not one feature. It is the removal of the wait states that make a close slow."
        />
        <CloseWaits items={WAITS} />
        <Record>
          <>
            Because each of those steps leaves a record (every connector run and grid save logged
            with who and when, and most edits committed from a Nash draft card with their{" "}
            <span className="pg-nb">before-and-after</span> values),{" "}
            <span className="pg-nb">sign-off</span> changes too: the reviewer opens a query, not a
            Slack thread.{" "}
          </>
          <>
            That is the operating model we call{" "}
            <Link to="/continuous-finance">continuous finance</Link>: a close that is always
            current, verified at month-end rather than assembled there.
          </>
        </Record>
      </Band>

      <Band tone="navy">
        <Head
          title="Where financial close automation actually removes the work"
          caption="Most close-cycle pain isn't the journal entries. It's the days of human reconciliation either side. Finance automation software earns its place by removing that work, not by adding dashboards."
        />
        <Savings items={PILLARS} />
      </Band>

      <Band tone="light">
        <Head title="Versus the alternatives" />
        <CloseTable
          label="Versus the alternatives"
          heads={["Tool", "Typical close", "Time-to-live", "Starting price"]}
          rows={COMPARISON}
          max={14}
        />
        <Note>
          Approximate ranges for the other tools, from public reviews + sales data. Your mileage
          will vary.
        </Note>
      </Band>

      <Band tone="navy">
        <Questions title="Common questions" items={FAQ} />
        <CtaStrip
          title="See it on your"
          highlight="real numbers."
          lede="15-minute walkthrough on your trial balance. No slides, no sales script."
          primaryCta={{ label: "Try with your data", to: "/try" }}
          secondaryCta={{ label: "Book a demo", to: "/demo" }}
        />
      </Band>
    </Page>
  );
}
