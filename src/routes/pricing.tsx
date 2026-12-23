import { createFileRoute, Link } from "@tanstack/react-router";
import { Band } from "@/components/home/band";
import { Page, PageHero } from "@/components/page/page";
import { Plans, Statement, type Plan } from "@/components/page/plans";
import { HarnessFigure } from "@/components/page/figures/harness";
import { EnvironmentsFigure } from "@/components/page/figures/environments";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "Pricing", path: "/pricing" }];

export const Route = createFileRoute("/pricing")({
  head: () =>
    seo({
      title: "Finance Automation Software Pricing | AI Finance Platforms Pricing",
      description:
        "Explore NashOS pricing for finance automation, planning, forecasting and agentic finance. Choose the right solution for your finance transformation.",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/pricing",
    }),
  component: PricingPage,
});

// `lines` is the plan's share of the hero's figure: one line, three, nine.
const PLANS: Plan[] = [
  {
    name: "Pilot",
    price: "Free",
    blurb: "A free pilot on your own numbers, with no commitment.",
    features: [
      "Your own numbers",
      "Excel and CSV loads, ERP connectors set up with you",
      "Audit log of changes",
      "Onboarding squad",
    ],
    cta: "Start a pilot",
    to: "/try",
    lines: 1,
  },
  {
    name: "Operate",
    price: "Custom",
    blurb: "Run finance as a continuously computed system.",
    features: [
      "Multi-entity & multi-currency",
      "Driver-based forecasts",
      "Scenario rooms",
      "Priority support",
    ],
    cta: "Talk to us",
    to: "/try",
    lines: 3,
    badge: "Most teams",
  },
  {
    name: "Enterprise",
    price: "Bespoke",
    blurb: "Global rollout with controls, governance and lineage at scale.",
    features: ["Custom dimensions", "Phased multi-entity rollout", "Solution engineering"],
    cta: "Contact sales",
    to: "/try",
    lines: 9,
  },
];

function PricingPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Pricing"
        title="Pilot on your own numbers."
        highlight="Scale with confidence."
        long
        lede="Plans are tailored to your entity count, data volume and rollout pace."
        figure={
          <HarnessFigure
            start={["your own", "numbers"]}
            stages={["Pilot", "Operate", "Enterprise"]}
          />
        }
      />

      <Band tone="light">
        <Plans items={PLANS} />
      </Band>

      <Band tone="navy">
        <Statement
          after={
            <>
              How the application is secured is on our{" "}
              <Link to="/security" className="pg-link">
                security page
              </Link>
              .
            </>
          }
          figure={
            <EnvironmentsFigure
              plans={PLANS.map((p) => p.name)}
              layers={["web frontend", "backend service", "database"]}
            />
          }
        >
          Every plan runs on <span className="hp-em">its own dedicated environment</span> (its own
          database, backend service and web frontend) and includes role-based access control with
          group and dimension scopes.{" "}
        </Statement>
      </Band>
    </Page>
  );
}
