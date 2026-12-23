import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Band } from "@/components/base/band";
import { Page, PageHero } from "@/components/page/page";
import { CtaStrip } from "@/components/page/blocks";
import { Ledger, RoiInstrument, type Track } from "@/components/page/roi";
import { printed, roi, type RoiInput } from "@/lib/roi";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "ROI calculator", path: "/calculator" }];

export const Route = createFileRoute("/calculator")({
  head: () =>
    seo({
      title: "Finance Automation ROI Calculator | AI Automation ROI Calculator",
      description:
        "Calculate the potential ROI of finance automation with NashOS. Estimate time savings, efficiency gains and value from automating finance workflows.",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/calculator",
    }),
  component: CalculatorPage,
});

const TRACKS: Track[] = [
  {
    key: "headcount",
    label: "Finance team size (FTEs)",
    min: 1,
    max: 30,
    step: 1,
    show: (v) => `${v} people`,
  },
  {
    key: "closeDays",
    label: "Current close cycle",
    min: 4,
    max: 20,
    step: 1,
    show: (v) => `${v} days`,
  },
  {
    key: "packHours",
    label: "Hours building monthly variance pack",
    min: 4,
    max: 80,
    step: 2,
    show: (v) => `${v} hours`,
  },
  {
    key: "salary",
    label: "Average loaded salary",
    min: 60_000,
    max: 250_000,
    step: 5_000,
    show: (v) => `$${v / 1000}k`,
  },
];

const START: RoiInput = { headcount: 5, closeDays: 11, packHours: 40, salary: 120_000 };

function CalculatorPage() {
  const [values, setValues] = useState(START);
  const out = printed(roi(values));

  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="ROI calculator"
        title="How much is your close cycle"
        highlight="costing you?"
        lede="Four sliders. One number in dollars. Adjust to your team: we'll show you what the close + variance pack ritual costs annually, and what NashOS would save."
      >
        <RoiInstrument
          tracks={TRACKS}
          values={values}
          onChange={setValues}
          label="Your annual savings"
          out={out}
        >
          of finance time a year, before your NashOS quote. Pricing is scoped per engagement: we
          will put a number against this on a call.
        </RoiInstrument>
      </PageHero>

      <Band tone="light">
        <Ledger
          rows={[
            { label: "Close cycle savings", value: out.close },
            { label: "Variance pack savings", value: out.pack },
          ]}
          total={{ label: "Total annual value", value: out.total }}
          share={out.share}
        >
          Estimate only, and a model rather than a measured result: it uses your inputs and our
          assumptions about what is automatable. Real recovery depends on entity count, data
          hygiene, and how much of the variance pack applies in your environment. NashOS is quoted
          per engagement, so no licence cost is assumed here.
        </Ledger>
        <CtaStrip
          title="See it on your"
          highlight="real numbers."
          primaryCta={{ label: "Try with your data", to: "/try" }}
          secondaryCta={{ label: "Book a walkthrough", to: "/demo" }}
        />
      </Band>
    </Page>
  );
}
