import { createFileRoute, Link, notFound, useParams } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { POST_FIGURE } from "@/components/page/figures/posts";
import { Band } from "@/components/base/band";
import { Page, PageHero } from "@/components/page/page";
import { ArticleBody } from "@/components/page/article";
import { Head } from "@/components/page/blocks";
import { LinkRows } from "@/components/page/links";
import { POSTS, CATEGORY_LABEL } from "@/lib/posts";
import { POST_BODIES } from "@/lib/post-bodies";
import { StickyCta } from "@/components/sticky-cta";
import { absoluteUrl, ogPicture, seo } from "@/lib/seo";
import { relatedPages } from "@/lib/pages";
import { TEAM_BY_ID, personId } from "@/lib/team";

export const Route = createFileRoute("/blog/$slug")({
  // Every post used to emit the same title, "Post — NashOS Blog", with no
  // description and no canonical — so the whole archive looked to a crawler
  // like one duplicated page. Derive both from the post itself.
  head: ({ params }) => {
    const post = POSTS.find((p) => p.slug === params.slug);
    if (!post) {
      return seo({
        title: "Post not found | NashOS Blog",
        description: "This post has moved or is being rebuilt under the new site.",
        path: `/blog/${params.slug}`,
        breadcrumbs: [{ name: "Blog", path: "/blog" }],
        noindex: true,
      });
    }
    const base = seo({
      title: post.seoTitle ?? `${post.title} | NashOS`,
      description: post.seoDescription ?? post.description,
      path: `/blog/${post.slug}`,
      article: {
        published: post.date,
        modified: post.updated,
        author: personId(post.author),
        section: CATEGORY_LABEL[post.category] ?? post.category,
      },
      breadcrumbs: [
        { name: "Blog", path: "/blog" },
        { name: post.title, path: `/blog/${post.slug}` },
      ],
    });
    // The rest is for search engines, who read it in the server's HTML (see lib/seo.ts).
    if (!import.meta.env.SSR) return base;

    // BlogPosting with a named Person author — the E-E-A-T signal the 2026-09
    // audit asked for. The author @id is the same one /about's Person graph
    // uses, so both resolve to one entity.
    const author = TEAM_BY_ID[post.author];
    const url = absoluteUrl(`/blog/${post.slug}`);
    const article = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.description,
      url,
      mainEntityOfPage: url,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      articleSection: CATEGORY_LABEL[post.category] ?? post.category,
      wordCount: POST_BODIES[post.slug].split(/\s+/).length,
      image: ogPicture(`/blog/${post.slug}`).url,
      author: {
        "@type": "Person",
        "@id": personId(author.id),
        name: author.name,
        jobTitle: author.role,
        url: personId(author.id),
      },
      publisher: { "@id": "https://nashos.ai/#organization" },
    };
    return {
      ...base,
      scripts: [
        ...base.scripts,
        { type: "application/ld+json", children: JSON.stringify(article) },
      ],
    };
  },
  // Unknown slugs used to render a friendly "being rebuilt" page with HTTP 200
  // - a soft 404. Any /blog/<anything> looked like a real page to a crawler,
  // so junk URLs could be indexed and the archive looked larger than it is.
  // notFound() returns a genuine 404 status and the branded not-found page.
  loader: ({ params }) => {
    if (!POSTS.some((p) => p.slug === params.slug)) throw notFound();
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { slug } = useParams({ from: "/blog/$slug" });
  const post = POSTS.find((p) => p.slug === slug);
  // The two posts that go with this one, chosen in lib/pages.ts.
  const others = relatedPages(`/blog/${slug}`).flatMap((r) =>
    POSTS.filter((p) => `/blog/${p.slug}` === r.to),
  );

  // Unknown slugs never reach here — the loader throws notFound(). Type guard.
  if (!post) return null;
  const author = TEAM_BY_ID[post.author];
  const Fig = POST_FIGURE[post.slug];

  return (
    <Page>
      <PageHero
        // Same trail the head() passes to seo({ breadcrumbs }): Google requires the
        // markup to reflect something the page actually shows.
        crumbs={[
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
        eyebrow={CATEGORY_LABEL[post.category] ?? post.category}
        title={post.title}
        lede={post.description}
        figure={Fig ? <Fig /> : undefined}
        long
      >
        <div className="pg-byline">
          <span>
            By{" "}
            <Link to="/about" hash={author.id}>
              {author.name}
            </Link>
            , {author.role}
          </span>
          <div className="pg-byline-when">
            <time dateTime={post.date}>{post.date}</time>
            {/* Search engines are told this date, so the page shows it too. */}
            {post.updated ? (
              <span>
                Updated <time dateTime={post.updated}>{post.updated}</time>
              </span>
            ) : null}
            <span>{post.readingTimeMin} min read</span>
          </div>
        </div>
      </PageHero>

      <Band tone="light">
        <article>
          <ArticleBody body={POST_BODIES[post.slug]} />
        </article>
      </Band>

      {others.length > 0 ? (
        <Band tone="navy">
          <Head title="More like this" />
          <LinkRows
            items={others.map((o) => ({
              to: "/blog/$slug",
              params: { slug: o.slug },
              title: o.title,
              body: o.description,
              go: "Read",
            }))}
          />
          <Link to="/blog" className="pg-back">
            <ArrowLeft className="ns-ic" aria-hidden="true" />
            Back to blog
          </Link>
        </Band>
      ) : null}
      <StickyCta label="Try with your data" to="/try" />
    </Page>
  );
}
