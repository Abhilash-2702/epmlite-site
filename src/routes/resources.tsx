import { createFileRoute, Link } from "@tanstack/react-router";
import { Band } from "@/components/home/band";
import { Cta, Page, PageHero } from "@/components/page/page";
import { CtaStrip, Duo, Head, Prose } from "@/components/page/blocks";
import { Sheets, TEMPLATE_DRAWINGS } from "@/components/page/company";
import { noBreak } from "@/components/page/no-break";
import { ResourcesFigure } from "@/components/page/figures/resources";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "Resources", path: "/resources" }];

export const Route = createFileRoute("/resources")({
  head: () =>
    seo({
      title: "Finance Resources | AI, FP&A & Finance Automation – NashOS",
      description:
        "Explore NashOS resources covering AI in finance, FP&A, financial planning, forecasting, automation and insights to help modern finance teams.",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/resources",
    }),
  component: ResourcesPage,
});

const TEMPLATES = [
  {
    name: "P&L · monthly · 12-period",
    drawing: TEMPLATE_DRAWINGS.pnl,
    desc: "Revenue + COGS + OpEx structure with sub-totals, % of revenue columns, and budget vs actual side-by-side.",
  },
  {
    name: "Cash Flow · indirect method",
    drawing: TEMPLATE_DRAWINGS.cash,
    desc: "Standard 3-statement cash flow tied to net income. Adjustments split out; ending cash auto-computed.",
  },
  {
    name: "Runway calculator",
    drawing: TEMPLATE_DRAWINGS.runway,
    desc: "Burn rate (trailing 6mo) + cash on hand → months of runway. Stress-test with revenue/expense shocks.",
  },
  {
    name: "Variance pack template",
    drawing: TEMPLATE_DRAWINGS.variance,
    desc: "Budget vs Actual table for the top 12 lines, with a one-paragraph commentary block per line.",
  },
];

const MAIL = "mailto:admin@nashos.ai?subject=Starter%20pack";

function ResourcesPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Resources"
        title="FP&A starter pack:"
        highlight="free."
        lede="The model we wished existed when we were running close on Excel: P&L, Cash Flow, Runway, and Variance pack templates (clean, formula-driven, ready to drop your trial balance into)."
        figure={<ResourcesFigure />}
      />

      <Band tone="light">
        <Head title="What's inside" caption="4 templates · Excel + Google Sheets" />
        <Sheets items={TEMPLATES} />
      </Band>

      <Band tone="navy">
        <Duo head={<Head title="Drop your email. Get the pack." />}>
          <Prose>
            <p>
              No drip. We'll send the download link, plus an occasional product update if anything
              ships you'd care about. Unsubscribe in one click.
            </p>
            <p>
              For now, email <a href={MAIL}>admin@nashos.ai</a> with subject line "Starter pack" and
              we'll send it within one business day.
            </p>
          </Prose>
          <div className="hp-hero-cta">
            <Cta label="Request the pack" href={MAIL} />
          </div>
        </Duo>
      </Band>

      <Band tone="light">
        <Duo head={<Head title="More on the blog" />}>
          <Prose>
            {/* The sentence already names three posts, so each name leads to its post. */}
            <p>
              Practical FP&amp;A patterns:{" "}
              <Link to="/blog/$slug" params={{ slug: "cut-your-close-cycle-from-11-days-to-4" }}>
                cutting close cycles
              </Link>
              ,{" "}
              <Link
                to="/blog/$slug"
                params={{ slug: "picking-a-forecast-algorithm-without-a-data-science-team" }}
              >
                picking forecast algorithms
              </Link>
              , and{" "}
              <Link to="/blog/$slug" params={{ slug: "what-driver-based-planning-actually-means" }}>
                {noBreak("what driver-based planning actually means")}
              </Link>
              .
            </p>
          </Prose>
          <div className="hp-hero-cta">
            <Cta label="Read the blog →" to="/blog" variant="ghost" />
          </div>
        </Duo>
        <CtaStrip
          title="Want to see this on your"
          highlight="own data?"
          primaryCta={{ label: "Try with your data", to: "/try" }}
        />
      </Band>
    </Page>
  );
}
