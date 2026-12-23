import { createFileRoute } from "@tanstack/react-router";
import { POST_FIGURE } from "@/components/page/figures/posts";
import { BlogFigure } from "@/components/page/figures/blog";
import { Band } from "@/components/base/band";
import { Page, PageHero } from "@/components/page/page";
import { LinkRows } from "@/components/page/links";
import { POSTS, CATEGORY_LABEL } from "@/lib/posts";
import { seo } from "@/lib/seo";
import { TEAM_BY_ID } from "@/lib/team";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "Blog", path: "/blog" }];

export const Route = createFileRoute("/blog/")({
  head: () =>
    seo({
      title: "NashOS Latest Blogs | AI Finance, FP&A & Automation Insights",
      description:
        "Read the NashOS blog for insights on AI in finance, FP&A, financial automation, forecasting, planning and the future of finance technology.",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/blog",
    }),
  component: BlogIndexPage,
});

function BlogIndexPage() {
  const sorted = [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Blog"
        title="FP&A patterns."
        highlight="No fluff."
        lede="We write what we know: close cycles, forecasting, drivers, audit. If you've wrestled with the same Excel model for the last 3 months, you're the audience."
        figure={<BlogFigure />}
      />

      <Band tone="light">
        <LinkRows
          as="h2"
          items={sorted.map((p) => {
            const Art = POST_FIGURE[p.slug];
            return {
              to: "/blog/$slug",
              params: { slug: p.slug },
              title: p.title,
              body: p.description,
              go: "Read post",
              art: Art ? <Art /> : undefined,
              meta: (
                <>
                  <time dateTime={p.date}>{p.date}</time>
                  <span>{p.readingTimeMin} min read</span>
                  <span>By {TEAM_BY_ID[p.author].name}</span>
                  <span className="ns-em">{CATEGORY_LABEL[p.category] ?? p.category}</span>
                </>
              ),
            };
          })}
        />
      </Band>
    </Page>
  );
}
