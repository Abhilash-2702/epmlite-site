import { createFileRoute, Link } from "@tanstack/react-router";
import { Band } from "@/components/home/band";
import { Page, PageHero } from "@/components/page/page";
import { Head } from "@/components/page/blocks";
import { EveryPageFigure } from "@/components/page/figures/every-page";
import { PAGE_GROUPS } from "@/lib/pages";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/sitemap")({
  head: () =>
    seo({
      title: "Site Map | NashOS",
      description:
        "Every page on nashos.ai in one place: product, comparisons, industry solutions, company, and the blog.",
      path: "/sitemap",
    }),
  component: SitemapPage,
});

// Human-readable mirror of public/sitemap.xml. The list itself is in lib/pages.ts.
function SitemapPage() {
  const total = PAGE_GROUPS.reduce((n, g) => n + g.pages.length, 0);
  return (
    <Page>
      <PageHero
        eyebrow="Site map"
        title="Every page."
        highlight="One place."
        lede={
          <>
            All {total} pages on nashos.ai, grouped the way the site is built. Looking for the
            machine-readable version? It's at <a href="/sitemap.xml">/sitemap.xml</a>.
          </>
        }
        figure={<EveryPageFigure groups={PAGE_GROUPS.map((g) => g.pages.length)} />}
      />

      <Band tone="light">
        {PAGE_GROUPS.map((g) => (
          <section className="pg-index" key={g.heading}>
            <Head title={g.heading} caption={g.caption} />
            <ul>
              {g.pages.map((p) => (
                <li key={p.to}>
                  <h3>
                    {/* Widened on purpose: SitePath already checked the paths; Link's
                        generics reject the /blog/* and /for/* template types even
                        though the concrete paths resolve at runtime. */}
                    <Link to={p.to as string}>{p.title}</Link>
                  </h3>
                  <p>{p.blurb}</p>
                  <span className="pg-index-path">{p.to}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Band>
    </Page>
  );
}
