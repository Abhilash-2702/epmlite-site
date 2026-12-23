import { createFileRoute } from "@tanstack/react-router";
import { Band } from "@/components/home/band";
import { StickyCta } from "@/components/sticky-cta";
import { Page, PageHero } from "@/components/page/page";
import { CtaStrip, Head, Questions } from "@/components/page/blocks";
import {
  Built,
  Definition,
  Foundation,
  NoWaits,
  Shifts,
  Waits,
  type Part,
  type Shift,
} from "@/components/page/automation/continuous";
import { ContinuousFigure } from "@/components/page/figures/continuous-finance";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "Continuous finance", path: "/continuous-finance" }];

// The explainer comes first on the page: the definition stands where answer
// engines look for it. WAITS and REMOVED are one paragraph each, cut at the
// places where the text itself turns.
const WAITS = [
  { what: "Trial balance", waits: "waits for an export." },
  { what: "Reconciliation", waits: "waits for regional adjustments." },
  {
    what: "The variance pack",
    waits: "waits for actuals to settle, then gets rebuilt in slides.",
  },
  {
    what: "The plan",
    waits: "waits for the annual cycle, then goes stale the week it is approved.",
  },
];

const REMOVED = [
  {
    when: "When connectors run on schedule, trial balance is in the cube before close starts, so close is checking numbers rather than building them.",
    then: "NashOS collapses an 11-day close cycle to",
    num: "1 day.",
  },
  {
    when: "When the variance pack is assembled from the cube instead of rebuilt in slides,",
    then: "40 hours becomes",
    num: "90 minutes.",
  },
  {
    when: "When a driver changes, member formulas recompute the downstream lines, and the modelling loop collapses:",
    then: "14 days →",
    num: "1 minute.",
  },
];

const SHIFTS: Shift[] = [
  {
    title: "Data arrival",
    from: "Deadline",
    to: "Schedule",
    batch:
      "someone exports trial balance after the period ends, and reconciliation starts days later.",
    now: "connectors sync on schedule, so the cube already holds current data when the period closes.",
  },
  {
    title: "The close",
    from: "Assembly",
    to: "Verification",
    batch: "close is a build project (collect, reconcile, tie out, assemble).",
    now: "the numbers are already computed, so close is a verification pass over a state that already exists. That is how 11 days becomes 1.",
  },
  {
    title: "Planning",
    from: "Project",
    to: "Standing state",
    batch: "the plan is a quarterly project that goes stale on approval.",
    now: "the plan is a computed state (change a driver and member formulas recompute the downstream lines), so re-planning is an edit, not a rebuild.",
  },
  {
    title: "Reporting",
    from: "Rebuilt",
    to: "Read",
    batch: "every board pack is reassembled from scratch in slides.",
    now: "reports read the cube, movers are ranked by financial impact, and the 40-hour variance pack takes 90 minutes. The full close story is at /financial-close-software.",
  },
];

const FOUNDATION: Part = {
  title: "One data foundation",
  meta: "10-dimension cube",
  body: "Planning, forecasting, and close read and write the same 10-dimension cube. There is no export step between them, so there is nothing to go stale between them. The five-system architecture is laid out at /system.",
};

const ON_IT: Part[] = [
  {
    title: "Connectors on schedule",
    meta: "REST · SFTP · CSV · Excel",
    body: "Syncs from REST APIs and SFTP run on schedule, not on a close deadline. CSV and Excel uploads land in the same cube; the onboarding wizard auto-maps P&L and GL uploads into accounts. The SAP S/4HANA, NetSuite, QuickBooks Online and Stripe engines are built and covered by automated tests, and we set those up with you.",
  },
  {
    title: "Recompute, not rebuild",
    meta: "14 days → 1 minute",
    body: "Drivers and member formulas keep the model computed: change HEADCOUNT_ENG and salaries recompute through OPEX, EBITDA, and Net Income. Fifteen forecast algorithms run against holdout windows, and you save the winner's forecast into a forecast scenario.",
  },
  {
    title: "Agents with a paper trail",
    meta: "45 tools",
    body: "AI agents operate the system (45 tools covering the day-to-day work), but every write Nash proposes produces a draft a human must post, and every edit committed from a draft logs actor and timestamp, most with before/after JSON. Close runs and connector runs load data through the load pipeline, governed by its load controls: a close-run load beyond the hold policy waits for an administrator to approve it, and connectors are set up and scheduled by administrators. How Nash works under the hood: /inside-nash.",
  },
];

const FAQ = [
  {
    question: "What is continuous finance?",
    answer:
      "It is an operating model where planning, forecasting, and close run as one always-computed system on a shared data foundation, instead of as separate batch cycles. Data lands from connectors on a schedule, downstream numbers recompute automatically, and close becomes verification of an existing state rather than a period-end assembly project. It contrasts with the batch model, where each cycle starts by collecting and rebuilding the numbers by hand.",
  },
  {
    question: "What's the difference between a continuous close and a fast close?",
    answer:
      "A fast close compresses the batch model: the same assembly work, done in fewer days, usually with more people and tighter checklists. A continuous close changes what the work is: data is already in the cube when the period ends, so close is a verification pass rather than a build. That mechanism is how NashOS collapses an 11-day close cycle to 1 day (detail at /financial-close-software).",
  },
  {
    question: "What are the prerequisites for running finance continuously?",
    answer:
      "Three things: data that arrives on a schedule rather than on request (connectors, not exports); numbers that are computed rather than pasted (drivers and formulas, not hardcoded cells); and changes that are traceable (an audit trail, so an always-moving system stays reviewable). A single data foundation ties them together: if planning and close live in different tools, each sync point reintroduces a batch cycle. NashOS ships all three as defaults rather than integrations.",
  },
  {
    question: "Does this model mean there's no month-end at all?",
    answer:
      "No. Period boundaries still exist, and so do the judgment calls that belong to them: accruals, adjustments, review, and sign-off still happen at month-end. What changes is what month-end contains: verification of numbers that are already computed, rather than days of collecting and assembling them. NashOS's claim is a 1-day close, not a zero-day close.",
  },
  {
    question: "How does NashOS implement continuous finance?",
    answer:
      "NashOS runs planning, forecasting, and close as five systems on one 10-dimension cube, a consolidation of the eight modules a traditional EPM stack splits them into. Connectors for REST APIs and SFTP sync on schedule; drivers and member formulas keep downstream lines computed; and AI agents operate the system, with a draft before every write Nash proposes and a record of every figure saved. The architecture is at /system, and the agent layer at /agentic-fpa-platform.",
  },
];

export const Route = createFileRoute("/continuous-finance")({
  head: () =>
    seo({
      title: "Continuous Finance | Always-On Planning & Close – NashOS",
      description:
        "Continuous finance connects planning, forecasting and financial close in one always-computed system, helping finance teams reduce manual work and close faster.",
      path: "/continuous-finance",
      faq: import.meta.env.SSR ? FAQ : undefined,
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
    }),
  component: ContinuousFinancePage,
});

function ContinuousFinancePage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Operating model"
        title="Continuous Finance"
        subtitle="Defined: always computed, never assembled."
        lede="Continuous finance is the operating model where planning, forecasting, and close run as one always-computed system instead of batch cycles. Connectors land data on schedule, the cube recomputes, and close becomes verification instead of assembly. NashOS is built as this model: five systems on one data foundation."
        primaryCta={{ label: "Try with your data", to: "/try" }}
        secondaryCta={{ label: "Book a walkthrough", to: "/demo" }}
        figure={<ContinuousFigure />}
      />

      <Band tone="light">
        <Head title="What continuous finance means, and what it replaces" />
        <Definition
          state={
            "Continuous finance is an operating model in which planning, forecasting, and the financial close run as one continuously computed system on a single data foundation, rather than as separate batch\u00a0cycles."
          }
          rest={[
            "Connectors land data on a schedule, the cube recomputes downstream numbers as inputs change, and reports read the current computed state.",
            "Under this model, close becomes verification instead of assembly, and planning becomes a standing state instead of a quarterly project.",
          ]}
        />
        <Waits
          state="The batch model, by contrast, is defined by waits."
          items={WAITS}
          after="None of these waits are accounting requirements: they are artifacts of moving data by hand between systems that each hold a partial copy of the truth."
        />
        <NoWaits state="This model removes the waits by removing the assembly." items={REMOVED} />
        <Built
          lead="NashOS is built as this model rather than adapted to it."
          rest="Eight traditional EPM modules collapse into five systems on one 10-dimension cube (the architecture is laid out at /system). Connectors for REST APIs and SFTP sync on schedule; CSV and Excel uploads land in the same cube. AI agents operate the system through 45 tools, every write Nash proposes goes through a draft a human must post, and every figure saved is recorded with who saved it and when: multi-entity, multi-currency, and audit-ready by construction. More on the agent layer at /agentic-fpa-platform."
        />
      </Band>

      <Band tone="navy">
        <Head
          title="Batch vs. continuous"
          caption="Same ledger, same GAAP, different operating model. Every row below is the same work; what changes is when it happens and whether a human has to assemble it."
        />
        <Shifts items={SHIFTS} />
      </Band>

      <Band tone="light">
        <Head
          title="How NashOS runs finance continuously"
          caption="NashOS was not retrofitted for this model: it is the design premise. Eight traditional EPM modules collapse into five systems on one data foundation."
        />
        <Foundation base={FOUNDATION} parts={ON_IT} />
      </Band>

      <Band tone="navy">
        <Questions title="Common questions" items={FAQ} />
        <CtaStrip
          title="Stop assembling."
          highlight="Start verifying."
          lede="Get a walkthrough on your own data within one business day, and a pilot in days, not months."
          primaryCta={{ label: "Try with your data", to: "/try" }}
          secondaryCta={{ label: "Book a demo", to: "/demo" }}
        />
      </Band>

      <StickyCta label="Book a demo" to="/demo" />
    </Page>
  );
}
