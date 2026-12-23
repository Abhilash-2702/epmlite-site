import { createFileRoute } from "@tanstack/react-router";
import { Band } from "@/components/home/band";
import { Page, PageHero } from "@/components/page/page";
import { CtaStrip, Head } from "@/components/page/blocks";
import { OpenPlaces, PROFILE_DRAWINGS } from "@/components/page/company";
import { CareersFigure } from "@/components/page/figures/careers";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "Careers", path: "/careers" }];

export const Route = createFileRoute("/careers")({
  head: () =>
    seo({
      title: "Careers at NashOS | Join the AI Finance Team",
      description:
        "Explore careers at NashOS and join a team building AI-powered finance automation, planning, forecasting and agentic AI solutions for modern businesses.",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/careers",
    }),
  component: CareersPage,
});

// `ask` is the last sentence of each profile: what we would do together.
const profiles = [
  {
    title: "FP&A operator who codes",
    drawing: PROFILE_DRAWINGS.chain,
    body: (
      <>
        You've owned the close, the variance pack, the budget cycle. You know what an{" "}
        <code>IFERROR(VLOOKUP())</code> chain feels like at 11pm. You can also write SQL or
        TypeScript without breaking a sweat.
      </>
    ),
    ask: "Help us shape the product roadmap from the inside.",
  },
  {
    title: "Designer who's allergic to lorem",
    drawing: PROFILE_DRAWINGS.table,
    body: "You've designed dense data UIs (BI, EPM, finance tools, observability). You think tables are not boring. You can hold an argument about table density and number alignment.",
    ask: "Help us make finance not feel like a chore.",
  },
  {
    title: "Founding engineer (full-stack)",
    drawing: PROFILE_DRAWINGS.week,
    body: "TypeScript / React / Postgres + an opinion about LLM agent architecture. Comfortable shipping the database schema, the React tree, and the prompt in the same week.",
    ask: "Bonus: built a side-project nobody asked for.",
  },
];

function CareersPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Careers"
        title="We're not posting jobs"
        highlight="yet."
        lede="NashOS is early-stage. Headcount plans are honest: small, deliberate, and we'd rather meet the right person before posting a JD than the other way around. If any of the profiles below sounds like you, drop a line."
        figure={<CareersFigure />}
      />

      <Band tone="light">
        <Head title="Profiles we'd love to meet" />
        <OpenPlaces items={profiles} />
        <CtaStrip
          title="Send us a"
          highlight="note."
          lede="A paragraph about you and what you've shipped is plenty. No CV ATS gymnastics."
          primaryCta={{
            label: "Write us",
            href: "mailto:admin@nashos.ai?subject=Hello%3A%20NashOS%20careers",
          }}
        />
      </Band>
    </Page>
  );
}
