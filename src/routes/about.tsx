import { createFileRoute } from "@tanstack/react-router";
import { Band } from "@/components/base/band";
import { Page, PageHero } from "@/components/page/page";
import { CtaStrip, Head } from "@/components/page/blocks";
import { BELIEF_DRAWINGS, Counts, People, Stands, type Stand } from "@/components/page/company";
import { AboutFigure } from "@/components/page/figures/about";
import { seo } from "@/lib/seo";
import { TEAM, personId } from "@/lib/team";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "About", path: "/about" }];

export const Route = createFileRoute("/about")({
  head: () => {
    const base = seo({
      title: "About NashOS | AI-Powered Finance Automation Platform",
      description:
        "Learn about NashOS and our mission to transform finance with AI-powered automation, continuous planning, forecasting and intelligent financial decision-making.",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/about",
    });
    // seo() covers FAQ and breadcrumbs; Person entries are appended here.
    return {
      ...base,
      scripts: [
        ...base.scripts,
        { type: "application/ld+json", children: JSON.stringify(TEAM_JSON_LD) },
      ],
    };
  },
  component: AboutPage,
});

// The site had no named people anywhere, which is the single biggest
// E-E-A-T gap for a finance product: Google and AI answer engines both look
// for who stands behind the claims. Bios are supplied by the founders.
//
// The records themselves live in lib/team.ts so blog bylines, /about and the
// Person graph all read one source; drop headshots in public/team/ and set
// `photo` there (see the TeamMember doc comment).

// Person entries hang off the Organization node so the founders resolve as
// entities tied to NashOS rather than as loose names on a page.
const TEAM_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": TEAM.map((m) => ({
    "@type": "Person",
    "@id": personId(m.id),
    name: m.name,
    jobTitle: m.role,
    description: m.bio,
    ...(m.photo ? { image: `https://nashos.ai${m.photo}` } : {}),
    worksFor: { "@id": "https://nashos.ai/#organization" },
    url: personId(m.id),
  })),
};

const beliefs: Stand[] = [
  {
    title: "Plain English beats formulas",
    side: "beats formulas",
    drawing: BELIEF_DRAWINGS.sentence,
    body: "Most CFO questions are sentences, not VLOOKUPs. The product should answer in the same language the question was asked.",
  },
  {
    title: "An audit trail, not a version history",
    side: "not a version history",
    drawing: BELIEF_DRAWINGS.trail,
    body: "Knowing who changed a figure, and when, is non-negotiable for finance. NashOS records every grid save and load with the user and the time, and most edits committed from a Nash draft card keep the value before and after.",
  },
  {
    title: "Drivers beat spreadsheet rebuilds",
    side: "beat spreadsheet rebuilds",
    drawing: BELIEF_DRAWINGS.driver,
    body: "Hire 5 engineers shouldn't trigger a 3-day model rework. Drivers + member formulas mean the plan recomputes itself.",
  },
];

// "Head · a, b, c" and "Head · a × b × c" are drawn as lists (see Counts).
// `ticks` draws one mark per thing where the label does not name them.
const stats = [
  {
    num: "9",
    label:
      "Product pillars · Executive Dashboard, P&L/BS/CF, Driver-Based Planning, What-If Scenarios, AI Agent, Forecasting, Alerts, Connectors, Audit + RBAC",
  },
  { num: "45+", label: "AI tools that run the day-to-day work in plain English", ticks: 45 },
  {
    num: "15",
    label: "Forecasting algorithms (statistical, time-series and ML) compared on R²/RMSE/MAE/MAPE",
    ticks: 15,
  },
  {
    num: "10-dim",
    label:
      "Cube · Entity × Account × Period × Scenario × Version × Currency × Year × Product × Department × Intercompany Partner",
  },
];

function AboutPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Who we are"
        title="The FP&A platform we couldn't buy."
        highlight="So we built it."
        lede="We'd spent enough Sundays reconciling the close, enough Mondays explaining why EBITDA was off, enough Tuesdays rebuilding the variance pack one broken VLOOKUP at a time. The tools we evaluated (Excel, Anaplan, Adaptive) each fixed one thing and broke two others. We wanted the close in days, the variance pack in minutes, and an AI agent that read AND wrote the cube safely. Nothing on the market did all three. So we built it."
        figure={<AboutFigure />}
      />

      <Band tone="light">
        <Head title="What we believe" />
        <Stands items={beliefs} />
      </Band>

      <Band tone="navy" id="team">
        <Head eyebrow="The team" title="Building the next-generation financial operating system." />
        <People
          items={TEAM}
          after="Backed by four more senior engineers with deep ERP and EPM experience."
        />
      </Band>

      <Band tone="light">
        <Head title="What we've built so far" />
        <Counts items={stats} />
        <CtaStrip
          title="See the product"
          highlight="that runs your finance."
          primaryCta={{ label: "See products", to: "/products" }}
          secondaryCta={{ label: "Talk to us", to: "/try" }}
        />
      </Band>
    </Page>
  );
}
