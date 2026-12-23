import { createFileRoute } from "@tanstack/react-router";
import { Band } from "@/components/base/band";
import { Page, PageHero } from "@/components/page/page";
import { CtaStrip, Head, Questions } from "@/components/page/blocks";
import { DayToDay, HowToEvaluate } from "@/components/page/compare/anaplan";
import { TwoEnds, VerdictTable, type VerdictRow } from "@/components/page/compare/parts";
import { AnaplanFigure } from "@/components/page/figures/vs-anaplan";
import { StickyCta } from "@/components/sticky-cta";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [
  { name: "Compare", path: "/products" },
  { name: "vs Anaplan", path: "/vs/anaplan" },
];

export const Route = createFileRoute("/vs/anaplan")({
  head: () =>
    seo({
      title: "Anaplan Alternatives | Best Anaplan Competitors & Alternatives – NashOS",
      description:
        "Explore Anaplan alternatives for modern finance teams. Compare NashOS vs Anaplan for AI-powered planning, forecasting, automation and faster implementation.",
      faq: import.meta.env.SSR ? FAQ : undefined,
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/vs/anaplan",
    }),
  component: VsAnaplanPage,
});

const ROWS: VerdictRow[] = [
  {
    label: "Setup time",
    nashos: "Guided set-up from your own file",
    rival: "6–9 months",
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
    rival: "Bolt-on copilot",
    winner: "nashos",
  },
  {
    label: "Forecast algorithms",
    nashos: "15 (compare side-by-side)",
    rival: "Limited / single-model",
    winner: "nashos",
  },
  {
    label: "What-if scenarios",
    nashos: "Live slider · sub-second",
    rival: "Yes (slower modeling)",
    winner: "nashos",
  },
  {
    label: "Multi-entity / currency",
    nashos: "10-dim cube · built in",
    rival: "Yes",
    winner: "draw",
  },
  {
    label: "Audit trail",
    nashos: "Per-save log · before/after on most draft edits",
    rival: "Yes",
    winner: "draw",
  },
  {
    label: "Implementation team needed",
    nashos: "Your finance lead, with our team",
    rival: "Anaplan model builder team",
    winner: "nashos",
  },
  {
    label: "Plain-English query",
    nashos: "Native chat agent",
    rival: "Through partner add-ons",
    winner: "nashos",
  },
  {
    label: "Best fit",
    nashos: "Mid-market · SMB",
    rival: "Enterprise · Fortune 500",
    winner: "draw",
  },
];

const FAQ = [
  {
    question: "Which Anaplan alternatives suit a mid-market finance team?",
    answer:
      "The deciding factor is rarely the feature grid: it is who has to operate the thing. Anaplan expects trained model builders and a rollout measured in months. Among Anaplan alternatives, look for one a finance lead can stand up without a dedicated modelling team, and one where the planning model is a single cube rather than separate builds for planning, reporting and consolidation.",
  },
  {
    question: "Is NashOS AI forecasting software or a planning tool with a chatbot?",
    answer:
      "AI forecasting software, in the sense that the agent runs the forecast rather than describing it. NashOS ships 15 algorithms (including regression, ARIMA/SARIMA, Holt-Winters, Ridge, Lasso, Random Forest and Gradient Boosting) and reports R\u00b2, RMSE, MAE and MAPE on every run. Anaplan's copilot sits on top of a model-builder paradigm; here the chat is how you read and write to the cube.",
  },
  {
    question: "How do we improve forecast accuracy without a data science team?",
    answer:
      "The honest version of how to improve forecast accuracy is to stop choosing an algorithm by intuition. NashOS lets you run two to five algorithms side by side, compare them on R\u00b2, RMSE, MAE and MAPE, and save the forecast of the one that fits your history best. Drivers do the rest: mark headcount, units, hours or a percentage as a driver, write the formula once, and dependent lines recompute from the assumption instead of being typed in again.",
  },
];

function VsAnaplanPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="NashOS vs Anaplan"
        title="Anaplan Alternatives"
        subtitle="The Anaplan model, without the 6-month implementation."
        lede="Anaplan is excellent for Fortune 500s with full BPM teams. For everyone else, the implementation tax is the killer. Among Anaplan alternatives, NashOS gives you AI-native planning, drivers, and forecasting at mid-market price."
        primaryCta={{ label: "Try with your data", to: "/try" }}
        secondaryCta={{ label: "Book a walkthrough", to: "/demo" }}
        figure={<AnaplanFigure />}
      />

      <Band tone="light">
        <Head title={<span id="sbs">Side-by-side</span>} />
        <VerdictTable rival="Anaplan" rows={ROWS} labelledBy="sbs" />
      </Band>

      <Band tone="navy">
        <HowToEvaluate />
      </Band>

      <Band tone="light">
        <DayToDay />
      </Band>

      <Band tone="navy">
        <TwoEnds
          ends={[
            {
              title: "NashOS is for you if",
              parts: [
                "You're a $5M–$200M ARR company.",
                "You want planning that recomputes itself when assumptions change, with an AI agent that answers in plain English.",
                "You don't have a six-month runway for an Anaplan rollout.",
              ],
            },
            {
              title: "Anaplan is for you if",
              parts: [
                "You're a Fortune 500 with a 20+ person FP&A team,",
                "a dedicated Anaplan model builder,",
                "and complex consolidation requirements that justify a 6-month implementation.",
              ],
            },
          ]}
        />
      </Band>

      <Band tone="light">
        <Questions eyebrow="FAQ" title="Common questions" items={FAQ} />
        <CtaStrip
          title="See it on"
          highlight="your own data."
          primaryCta={{ label: "Try with your data", to: "/try" }}
          secondaryCta={{ label: "Book a demo", to: "/demo" }}
        />
      </Band>
      <StickyCta label="Book a demo" to="/demo" />
    </Page>
  );
}
