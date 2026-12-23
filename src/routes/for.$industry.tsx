import { createFileRoute, notFound, useParams } from "@tanstack/react-router";
import { Band } from "@/components/base/band";
import { CtaStrip, Head } from "@/components/page/blocks";
import { Keep, Metrics, Reasons, Scenario } from "@/components/page/industry/blocks";
import { CONTENT } from "@/components/page/industry/content";
import { industry, isIndustry, type IndustryKey } from "@/components/page/industry/industries";
import { Page, PageHero } from "@/components/page/page";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const crumbs = (key: IndustryKey) => [
  { name: "Products", path: "/products" },
  { name: industry(key).name, path: `/for/${key}` },
];

export const Route = createFileRoute("/for/$industry")({
  // An unknown industry, or a known one in capitals, is a real 404 with the
  // site's own "not found" page, never a page of its own with status 200.
  loader: ({ params }) => {
    if (!isIndustry(params.industry)) throw notFound();
  },
  // Each industry is its own search target, so each has its own title and text.
  head: ({ params: { industry: key } }) => {
    if (!isIndustry(key)) return {};
    const { title, description } = industry(key);
    return seo({
      title,
      description,
      path: `/for/${key}`,
      breadcrumbs: import.meta.env.SSR ? crumbs(key) : undefined,
    });
  },
  component: IndustryPage,
});

function IndustryPage() {
  const { industry: key } = useParams({ from: "/for/$industry" });
  // Unknown ones never get here, the loader stops them. This tells TypeScript.
  if (!isIndustry(key)) return null;
  const { name } = industry(key);
  const c = CONTENT[key];
  return (
    // The key makes a move from one industry to the next a new page: its
    // figures draw themselves again.
    <Page key={key}>
      <PageHero
        crumbs={crumbs(key)}
        eyebrow={`NashOS for ${name}`}
        title={c.title}
        highlight={c.highlight}
        long
        lede={c.lede}
        primaryCta={{ label: "Try with your data", to: "/try" }}
        secondaryCta={{ label: "Book a walkthrough", to: "/demo" }}
        figure={c.figure}
      />

      <Band tone="light">
        <Metrics title="Metrics you'll actually track" items={c.metrics} />
      </Band>

      <Band tone="navy">
        <Head title="Why NashOS fits" />
        <Reasons>{c.reasons}</Reasons>
      </Band>

      <Band tone="light" className="pg-ind-end">
        <Scenario
          label="Example scenario"
          scale={c.scale}
          note={
            <>
              {`Composite based on the ${c.inline} buyers we've talked to. `}
              <Keep>Not a quoted customer.</Keep>
            </>
          }
        >
          {c.scenario}
        </Scenario>
        <CtaStrip
          title="Want to see it on your"
          highlight={`${c.inline} numbers?`}
          primaryCta={{ label: "Try with your data", to: "/try" }}
          secondaryCta={{ label: "Book a walkthrough", to: "/demo" }}
        />
      </Band>
    </Page>
  );
}
