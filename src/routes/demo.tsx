import { createFileRoute } from "@tanstack/react-router";
import { Band } from "@/components/home/band";
import { Page, PageHero } from "@/components/page/page";
import { Head } from "@/components/page/blocks";
import { DrawnRows, Outro, type DrawnRow } from "@/components/page/act";
import {
  FifteenFigure,
  FiveFigure,
  KnobFigure,
  KpiFigure,
  ToolsFigure,
} from "@/components/page/figures/demo-parts";
import { WhatIfFigure } from "@/components/page/figures/what-if";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "Demo", path: "/demo" }];

export const Route = createFileRoute("/demo")({
  head: () =>
    seo({
      title: "AI Finance Software Demo | Practical Demo of Finance AI Agent",
      description:
        "Experience the NashOS AI finance software demo with AI agents, financial forecasting, what-if scenarios, planning and executive financial insights.",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/demo",
    }),
  component: DemoPage,
});

const HIGHLIGHTS: DrawnRow[] = [
  {
    title: "Executive dashboard on $50M ARR sample",
    body: "Revenue, Gross Profit, EBITDA, Net Income with variance vs budget. Status badge on top. Drill into any KPI.",
    figure: <KpiFigure names={["Revenue", "Gross Profit", "EBITDA", "Net Income"]} />,
  },
  {
    title: "AI agent: 45 tools",
    body: 'Ask: "What\'s our runway?" "Why is COGS up?" "Hire 3 engineers and show the impact." Watch tool calls stream live.',
    figure: <ToolsFigure tools={45} />,
  },
  {
    title: "What-if slider",
    body: "Drag the revenue / hiring sliders, see EBITDA + runway recompute in <1 second. Save the scenario to compare later.",
    figure: <KnobFigure results={["EBITDA", "runway"]} />,
  },
  {
    title: "Forecast comparison",
    body: "Run 5 algorithms side-by-side on the same series. See R² / RMSE / MAPE. Save the forecast you trust.",
    figure: <FiveFigure />,
  },
];

function DemoPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Live demo · sample data"
        title="Touch the product."
        highlight="No signup."
        lede="A working slice of NashOS running on sample data from a $50M ARR SaaS. Click around the dashboard, ask the agent a question, and run a what-if. When you're ready, book a real walkthrough on your data."
        primaryCta={{ label: "Open the demo app", href: "https://app.nashos.ai" }}
        secondaryCta={{ label: "Book a walkthrough", to: "/try" }}
        figure={
          <WhatIfFigure
            name="What-if slider"
            driver="revenue"
            results={["Revenue", "Gross Profit", "EBITDA", "runway"]}
          />
        }
      />

      <Band tone="light">
        <Head title="What you can try" caption="Read-only · sample numbers · no data is saved." />
        <DrawnRows items={HIGHLIGHTS} />
      </Band>

      <Band tone="navy">
        <Outro
          title="Now run it on"
          highlight="your data."
          lede="Bring a trial balance. We'll have a working dashboard, drivers, and forecast in your environment in 15 minutes."
          primaryCta={{ label: "Try with your data", to: "/try" }}
          secondaryCta={{ label: "Send a note", to: "/contact" }}
          figure={
            <FifteenFigure
              from="trial balance"
              after="15 minutes"
              results={["dashboard", "drivers", "forecast"]}
            />
          }
        />
      </Band>
    </Page>
  );
}
