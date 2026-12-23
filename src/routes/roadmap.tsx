import { createFileRoute } from "@tanstack/react-router";
import { noBreak } from "@/components/page/no-break";
import { Band } from "@/components/base/band";
import { Page, PageHero } from "@/components/page/page";
import { CtaStrip } from "@/components/page/blocks";
import { HorizonFigure } from "@/components/page/figures/horizon";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "Roadmap", path: "/roadmap" }];

export const Route = createFileRoute("/roadmap")({
  head: () =>
    seo({
      title: "NashOS Product Roadmap | AI Finance Platform – NashOS",
      description:
        "Explore the NashOS product roadmap and see upcoming innovations across AI finance automation, planning, forecasting, agents and financial operations.",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/roadmap",
    }),
  component: RoadmapPage,
});

type Item = { title: string; body: string };

const NOW: Item[] = [
  {
    title: "AI variance commentary",
    body: "The agent auto-writes variance commentary on the top 3 movers, drafted as a board-ready paragraph. Click Post to commit.",
  },
  {
    title: "Approval workflow on chat writes",
    body: "Admin-gated review before chat writes commit. The draft sits in a queue; an approver reviews + posts.",
  },
  {
    title: "Mobile-responsive product pass",
    body: "The product app gets the same mobile polish the marketing site already has. Board-meeting ready on iPad.",
  },
];

const NEXT: Item[] = [
  {
    title: "Self-serve ERP connector setup",
    body: "The SAP S/4HANA, NetSuite, QuickBooks Online and Stripe engines are built and covered by automated tests, and today we configure them with you. This item makes their setup self-serve from the connectors page.",
  },
  {
    title: "Multi-tenant SaaS hosting",
    body: "Self-serve account creation on shared infrastructure, with workspace isolation via row-level security. Today every customer runs on a dedicated environment instead: its own database, backend and frontend.",
  },
  {
    title: "SSO (SAML / OIDC)",
    body: "Not available today. Required by every enterprise procurement workflow, and planned with the multi-tenant release.",
  },
  {
    title: "Substitution variables",
    body: "Named values such as the current period or the active forecast version, maintained once and picked up by every form and report. Per-user dimension scopes on entity, department and product already ship: they limit the reports, dashboards, forecasts and Nash answers a planner sees, and the figures they can enter or change.",
  },
];

const LATER: Item[] = [
  {
    title: "ML-based anomaly alerts",
    body: "Train per-account models on history; flag departures from expected ranges. Beyond simple z-score.",
  },
  {
    title: "Public dashboard share-links",
    body: "Generate a read-only link with a TTL + watermark. Send it to a board member who shouldn't have full access.",
  },
  {
    title: "Native mobile app",
    body: "iOS + Android. The agent in your pocket: same chat, same writes, same audit trail.",
  },
  {
    title: "Plugin system",
    body: "Customers + partners can ship their own tools into the agent's tool-call menu. Marketplace later.",
  },
];

const SECTIONS = [
  { id: "now", label: "Now", sub: "shipping next 4–8 weeks", tone: "light", items: NOW },
  { id: "next", label: "Next", sub: "Q3–Q4 2026", tone: "navy", items: NEXT },
  { id: "later", label: "Later", sub: "directional · 2027", tone: "light", items: LATER },
] as const;

// The certainty of a horizon is drawn: solid lines for what is being built,
// dashed for what comes next, dotted for what is only a direction. The spine and
// the rules between the items follow it (styles/pages/company.css).
function RoadmapPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Roadmap"
        title="What's coming."
        highlight="What we're honest about."
        lede={
          <>
            Three horizons: <strong>Now</strong> (shipping in weeks), <strong>Next</strong> (this
            year), and <strong>Later</strong> (directional). No fake dates. Order shifts based on
            what design partners ask for first.
          </>
        }
        figure={
          <HorizonFigure
            labels={["Now", "Next", "Later"]}
            items={[NOW.length, NEXT.length, LATER.length]}
          />
        }
      />

      {SECTIONS.map((s) => (
        <Band key={s.id} id={s.id} tone={s.tone} className={`pg-hz pg-hz-${s.id}`}>
          <div className="pg-duo">
            <div className="pg-head">
              <h2>{s.label}</h2>
              <p className="pg-hz-when">{s.sub}</p>
            </div>
            <ul className="pg-hz-list" role="list">
              {s.items.map((it) => (
                <li key={it.title}>
                  <h3>{noBreak(it.title)}</h3>
                  <p>{noBreak(it.body)}</p>
                </li>
              ))}
            </ul>
          </div>
          {s.id === "later" ? (
            <CtaStrip
              title="Want to influence what"
              highlight="ships next?"
              lede="Design partners get a direct line to the roadmap. We'll build what you need in exchange for early feedback."
              primaryCta={{ label: "Become a design partner", to: "/try" }}
            />
          ) : null}
        </Band>
      ))}
    </Page>
  );
}
