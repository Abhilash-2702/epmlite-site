import { createFileRoute } from "@tanstack/react-router";
import { Band } from "@/components/home/band";
import { CtaStrip, Head, Questions } from "@/components/page/blocks";
import { RecordFigure } from "@/components/page/figures/cfo-ai-tools";
import { Checklist, Gains, Lens, type Gain } from "@/components/page/landing/cfo";
import { ConsolidationDrawing, RunwayDrawing } from "@/components/page/landing/drawings";
import { Cols, type Said } from "@/components/page/landing/parts";
import { Page, PageHero } from "@/components/page/page";
import { StickyCta } from "@/components/sticky-cta";
import { seo } from "@/lib/seo";

const CRUMBS = [{ name: "CFO AI tools", path: "/cfo-ai-tools" }];

// The explanation at the top of the page, each paragraph with its opening words apart.
const ANSWERS: Said[] = [
  {
    lead: "NashOS passes that inspection by construction.",
    rest: "Every write Nash proposes produces a draft card a human must Post, and the backend re-validates before commit: the model never auto-mutates the database. Tool calls run with the calling user's permissions; the LLM never holds a session token or a stored connector secret, and RBAC is enforced at the API layer. Edits committed from a draft card are logged with actor and timestamp, most with before/after JSON, and grid saves and bulk loads per save. Above all of that sit a per-agent kill switch and an audit mode, and every agent run streams live, step by step.",
  },
  {
    lead: "What that buys the CFO personally is speed without asterisks.",
    rest: "The close collapses from 11 days to 1 because trial balance lands on a schedule and, with the schedule set to run the full close, reconciliation runs on every new load instead of as a month-end sprint (the close story in full is at /financial-close-software). The variance pack drops from 40 hours to 90 minutes, with movers ranked by financial impact rather than raw percentages. The board pack and consolidation bridge come out of the same multi-entity, multi-currency system that ran the close: one set of numbers, no slide rebuild.",
  },
  {
    lead: "The same holds mid-meeting.",
    rest: "Ask the agent 'Hire 3 engineers and show the runway impact' and it finds the headcount driver and runs a what-if that recomputes salaries through the member formula and shows the statement and runway before and after, and saving it as a scenario is a card you confirm. Underneath is a 10-dimension cube and 15 forecast algorithms compared on R², RMSE, MAE, and MAPE, so you can save the winner's forecast instead of arguing about methods.",
  },
  {
    lead: "Start where the payback is measurable.",
    rest: "Put your close length and variance-pack hours into the ROI calculator at /calculator, read the leadership case at /for-leaders, and go deeper on the agent architecture at /inside-nash. Pricing is quoted to your entity count and volume (details at /pricing). A pilot takes days, not months, and a walkthrough on your own data happens within one business day.",
  },
];

const CHECKLIST = [
  {
    meta: "Actor · timestamp · every figure saved",
    title: "Is there an audit trail?",
    body: "Edits committed from a Nash draft card are logged with actor and timestamp, most with before/after JSON. Grid saves and bulk loads are logged per save, with who saved them, when and how many rows they inserted or updated.",
  },
  {
    meta: "Draft-before-commit",
    title: "Does a human approve the AI's writes?",
    body: "Every write Nash proposes produces a draft card a human must Post. The backend re-validates on commit. The model never auto-mutates the database.",
  },
  {
    meta: "Server-side auth",
    title: "Whose permissions does the AI run on?",
    body: "Tool calls run with the calling user's permissions, enforced at the API layer by RBAC. The LLM never holds a session token or a stored connector secret.",
  },
  {
    meta: "Kill switch + audit mode",
    title: "Can you stop it, and prove what happened?",
    body: "Agent runs stream live, step by step. A per-agent kill switch and an audit mode sit above that, and the audit trail records who saved each figure and when, with before/after values on most edits committed from a draft.",
  },
];

const GAINS: Gain[] = [
  {
    drawing: <ConsolidationDrawing />,
    meta: "Consolidation built in",
    title: "Board-ready numbers from one system",
    body: "Multi-entity, multi-currency consolidation with intercompany matching, NCI, and period-average FX translation (IAS 21). The consolidation bridge and board pack come from the same cube that ran the close.",
  },
  {
    change: { from: "11 days", to: "1", of: 11, on: 1 },
    title: "Close in 1 day, not 11",
    body: "Connectors for REST APIs and SFTP sync on schedule, so trial balance is already in the cube when close starts. Set the schedule to run the full close and reconciliation runs on every new load, not as a sprint.",
  },
  {
    drawing: <RunwayDrawing month={43} />,
    meta: "Ask mid-meeting",
    title: "Runway and burn on demand",
    body: "'Hire 3 engineers and show the runway impact' runs a what-if on the headcount driver that recomputes salaries and shows the runway before and after, and saving it as a scenario is a card you confirm. Answers come from the live cube, not last week's export.",
  },
  {
    // 90 minutes are 1.5 of 40 hours.
    change: { from: "40 hours", to: "90 min", of: 40, on: 1.5 },
    title: "Variance movers ranked by impact",
    body: "Top movers ranked by financial impact, not raw percentages, assembled from the cube instead of rebuilt in slides each period. Auto-drafted paragraph commentary is on the near-term roadmap.",
  },
];

// On the page and in the FAQPage schema.
const FAQ = [
  {
    question: "What AI tools should a CFO look at?",
    answer:
      "Look past categories and evaluate controls: whether writes require human approval, whether the tool runs under your permission model, and whether an audit trail can prove every change. Bolt-on chatbots summarize what already happened; agentic platforms like NashOS operate the planning, forecasting, and close system itself under those controls. Whatever you shortlist, ask the vendor to show the audit trail before the demo dashboard.",
  },
  {
    question: "How do you trust CFO AI tools with financial data?",
    answer:
      "Trust comes from controls you can inspect, not vendor assurances. In NashOS, every write Nash proposes produces a draft a human must Post and the backend re-validates on commit; tool calls run on the server with the calling user's permissions, so the LLM never holds a session token or a stored connector secret; and every edit committed from a draft is logged with actor and timestamp, most with before/after JSON. If a tool can't show you that trail, it can't prove its own numbers.",
  },
  {
    question: "Will AI replace finance teams?",
    answer:
      "No. AI removes the assembly work (the 40-hour variance pack drops to 90 minutes, the 11-day close to 1), but judgment, approvals, and accountability stay human. NashOS enforces that by design: the agent drafts, a person posts, and the audit trail records who decided what. The realistic outcome is a smaller share of the month spent building reports and a larger share spent deciding.",
  },
  {
    question: "Where should a CFO start with AI?",
    answer:
      "Start with a bottleneck you can measure: close length and variance-pack hours are the usual two. Put your current numbers into the ROI calculator at /calculator to size the payback, then run a pilot on your own data: days, not months. The leadership-level case is at /for-leaders.",
  },
  {
    question: "What does implementation look like?",
    answer:
      "A walkthrough on your own data happens within one business day, and a pilot runs in days, not months. The onboarding wizard uploads a P&L or GL, auto-maps accounts, and lands you in a live workspace; REST and SFTP connectors then sync on schedule. Pricing is quoted to your entity count and volume: see /pricing.",
  },
];

export const Route = createFileRoute("/cfo-ai-tools")({
  head: () =>
    seo({
      title: "CFO AI Tools | AI-Powered Finance & Automation – NashOS",
      description:
        "Explore CFO AI tools for finance planning, forecasting, reporting and automation with human approvals, audit trails, permissions and AI-powered workflows.",
      path: "/cfo-ai-tools",
      faq: import.meta.env.SSR ? FAQ : undefined,
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
    }),
  component: CfoPage,
});

function CfoPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="The CFO's lens"
        title="CFO AI tools"
        subtitle="Tools that record every figure saved, and who saved it."
        lede="CFO AI tools should be judged on what they can prove, not what they can generate. The four questions that matter: is there an audit trail, does a human approve every write the AI proposes, whose permissions does the AI run on, and can you reconstruct what happened. NashOS was built to answer yes to all four, and to close the books in 1 day instead of 11."
        primaryCta={{ label: "Try with your data", to: "/try" }}
        secondaryCta={{ label: "Book a walkthrough", to: "/demo" }}
        figure={<RecordFigure />}
      />

      <Band tone="light">
        <Head title="How a CFO should evaluate AI in the finance stack" />
        <Lens
          opening="The right way to evaluate CFO AI tools is not by what they generate: it's by what they can prove."
          small="A wrong paragraph in a marketing draft costs an edit;"
          large="a wrong number in a board deck costs credibility."
          so="So the evaluation lens for AI in finance is different from everywhere else in the company: audit trail, human approval on writes, a real permission model, and the ability to reconstruct exactly what happened."
        />
        <Cols ruled items={ANSWERS} />
      </Band>

      <Band tone="navy">
        <Head
          title="The CFO's AI evaluation checklist"
          caption="Four questions to put to any AI vendor before the tool touches your ledger. If any answer is vague, it isn't ready for finance."
        />
        <Checklist items={CHECKLIST} />
      </Band>

      <Band tone="light">
        <Head
          title="What AI changes for the CFO"
          caption="Not a chatbot that summarizes reports: a system that moves the numbers you're accountable for."
        />
        <Gains items={GAINS} />
      </Band>

      <Band tone="navy">
        <Questions title="Common questions" items={FAQ} />
        <CtaStrip
          title="See your numbers"
          highlight="prove themselves."
          lede="A 15-minute walkthrough on your own trial balance within one business day: watch a draft, an approval, and an audit-trail entry happen live."
          primaryCta={{ label: "Try with your data", to: "/try" }}
          secondaryCta={{ label: "Book a demo", to: "/demo" }}
        />
      </Band>

      <StickyCta label="Book a demo" to="/demo" />
    </Page>
  );
}
