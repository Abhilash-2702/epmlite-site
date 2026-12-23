import { createFileRoute } from "@tanstack/react-router";
import { Band } from "@/components/base/band";
import { Page, PageHero } from "@/components/page/page";
import { CtaStrip } from "@/components/page/blocks";
import { ProductsFigure } from "@/components/page/figures/products";
import {
  AgentAndForecast,
  Operations,
  PillarHead,
  Planning,
  Reporting,
} from "@/components/page/products/products";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "Products", path: "/products" }];

export const Route = createFileRoute("/products")({
  head: () =>
    seo({
      title: "AI Finance Products | AI Tools for Finance & Financial Analysis",
      description:
        "Explore NashOS AI finance products for planning, forecasting, financial close, reporting and automation, built to transform modern finance teams.",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/products",
    }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Products & platforms"
        title="Nine pillars."
        highlight={
          <>
            {"One cube. "}
            <br />
            One AI agent.
          </>
        }
        lede="Everything an FP&A team needs in one product, organized around how finance actually works: see what happened, plan what's next, predict the unknowns, and run the machinery cleanly."
        figure={<ProductsFigure />}
      />

      {/* `from` and `to` say which of the nine pillars a section holds. */}
      <Band id="reporting" tone="light">
        <PillarHead
          eyebrow="Reporting"
          title="See what happened"
          caption="And where it diverges from plan."
          from={1}
          to={2}
        />
        <Reporting />
      </Band>

      <Band id="planning" tone="navy">
        <PillarHead
          eyebrow="Planning"
          title="Build a plan that recomputes itself"
          caption="When assumptions change, the plan reacts."
          from={3}
          to={4}
        />
        <Planning />
      </Band>

      <Band id="forecasting" tone="light">
        <PillarHead
          eyebrow="Forecasting & AI"
          title="The differentiator"
          caption="Plain English plus 15 forecast algorithms in a single workspace."
          from={5}
          to={6}
        />
        <AgentAndForecast />
      </Band>

      <Band id="operations" tone="navy">
        <PillarHead
          eyebrow="Operations"
          title={
            <>
              {"The "}
              <span className="pg-nb">boring-but-critical</span> machinery
            </>
          }
          caption="Alerting, connectors, audit, access: the things that keep finance trustworthy."
          from={7}
          to={9}
        />
        <Operations />
        <CtaStrip
          title="Ready to see it on"
          highlight="your data?"
          primaryCta={{ label: "Try with your data", to: "/try" }}
          secondaryCta={{ label: "See pricing", to: "/pricing" }}
        />
      </Band>
    </Page>
  );
}
