import { createFileRoute } from "@tanstack/react-router";
import { Band } from "@/components/home/band";
import { Page, PageHero } from "@/components/page/page";
import { CtaStrip, Head, Questions } from "@/components/page/blocks";
import { SystemFigure } from "@/components/page/figures/system";
import { Copies, Loops, Stops, SystemSteps } from "@/components/page/system/system";
import { seo, type Crumb, type Faq } from "@/lib/seo";

// The page behind the homepage's System band. The stepper is the same component
// as on the homepage; everything around it stands only here.

const CRUMBS: Crumb[] = [{ name: "System", path: "/system" }];

const FAQ: Faq[] = [
  {
    question: "What does “one data foundation” actually mean?",
    answer:
      "Entities, currencies, accounts, cost centres and every other dimension live in a single cube. Planning, reporting, consolidation and variance all read and write that one structure, so there is no synchronisation step and no possibility of two modules disagreeing about the same figure.",
  },
  {
    question: "Do I have to migrate everything at once?",
    answer:
      "No. Pilots start by loading one period from one source and reconciling it against the report you already trust. Nothing else moves until that reconciles.",
  },
  {
    question: "What happens when we change the chart of accounts?",
    answer:
      "Dimensions are metadata inside the model rather than structure compiled into it, so a change to the chart of accounts is an edit (made in the app or bulk-loaded from a CSV template), not a rebuild. Dependent figures recompute from the same source; no scenario or report needs to be reconstructed.",
  },
  {
    question: "Can we see how a number was produced?",
    answer:
      "Yes. Report lines expand from rollup to leaf, a dashboard KPI tile drills through to the fact rows behind it, and each connector keeps the source rows of its recent runs. Most edits committed from a Nash draft card carry their before value, after value, actor and timestamp; grid saves and bulk loads are recorded per save.",
  },
];

export const Route = createFileRoute("/system")({
  head: () =>
    seo({
      title: "Finance Automation System | Agentic Finance Platform – NashOS",
      // Close-cycle figure is 11 days -> 1 DAY, canonical site-wide (user
      // decision, 2026-08-04, revising the earlier 11 -> 4 pick the same day).
      // Product claims must all say 1 day. The blog post at
      // /blog/cut-your-close-cycle-from-11-days-to-4 is an industry-benchmark
      // piece, not a product claim, and keeps its 4.
      description:
        "Explore the NashOS finance automation system for planning, forecasting, reporting, financial data, audit controls and agentic finance execution.",
      path: "/system",
      faq: import.meta.env.SSR ? FAQ : undefined,
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      webPage: true,
    }),
  component: SystemPage,
});

function SystemPage() {
  return (
    <Page>
      <PageHero
        long
        crumbs={CRUMBS}
        eyebrow="Architecture"
        title="From eight modules."
        highlight="To one system."
        lede="Most EPM tools sell you modules. NashOS gives you one system that operates as one, and the difference shows up in the close calendar, not the feature list."
        primaryCta={{ label: "Try with your data", to: "/try" }}
        secondaryCta={{ label: "See the six systems", to: "/inside-nash" }}
        figure={<SystemFigure />}
      />

      <Band id="system" tone="light">
        <SystemSteps />
      </Band>

      <Band tone="navy">
        <Head
          eyebrow="Collapse"
          title={
            <>
              {"Eight modules, "}
              <br />
              {"eight copies of "}
              <span className="hp-em pg-nb">the truth.</span>
            </>
          }
          caption="Why a conventional EPM footprint makes every month begin with reconciliation."
        />
        <Copies />
        <Stops
          title="What you stop doing"
          items={[
            "Reconciling the planning model against the reporting model",
            "Rebuilding scenarios after a dimension change",
            "Exporting to Excel to settle a number two systems disagree on",
            "Waiting on a consolidation run to see an entity roll-up",
          ]}
        />
      </Band>

      <Band tone="light">
        <Head
          eyebrow="Compression"
          title={
            <>
              {"Five steps become "}
              <span className="hp-em">three.</span>
            </>
          }
        />
        <Loops
          title="The request, step by step"
          steps={[
            "Ask: plain English, resolved against your real dimensions",
            "System executes: computation runs across every affected entity",
            "Draft → Commit: the change shown for review, written only on confirmation",
          ]}
        />
      </Band>

      <Band tone="navy">
        <Questions eyebrow="FAQ" title="About the architecture" items={FAQ} />
        <CtaStrip
          title="See it on your own close."
          highlight="Not a demo dataset."
          lede="Send one period of real data and we'll reconcile it against your existing report before we talk about anything else."
          primaryCta={{ label: "Try with your data", to: "/try" }}
          secondaryCta={{ label: "Book a 15-min demo", to: "/demo" }}
        />
      </Band>
    </Page>
  );
}
