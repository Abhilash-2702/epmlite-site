// Single source of truth for per-page SEO head tags.
//
// Every route calls `seo()` from its `head()` so that title, description,
// canonical, Open Graph, Twitter and (optionally) FAQPage / BreadcrumbList
// structured data are emitted consistently. Before this existed, routes set
// an ad-hoc `meta` array and no route emitted a canonical at all.
//
// Site-wide tags (Organization, WebSite, SoftwareApplication, GA4, Search
// Console) live in __root.tsx, not here, because they must appear once.

import { OG_PICTURES } from "./og-pictures";

export const SITE_URL = "https://nashos.ai";
export const SITE_NAME = "NashOS";

/** Absolute, canonical-safe URL for a route path. */
export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  const clean = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  return `${SITE_URL}${clean}`;
}

/**
 * The page's own link-preview picture (1200 by 630) and the words on it. A page
 * without one shows the homepage's. Found by path, so no route has to name it.
 */
export function ogPicture(path: string): { url: string; alt: string } {
  const slug = path.replace(/^\/+|\/+$/g, "").replace(/\//g, "__") || "home";
  const own = slug in OG_PICTURES ? slug : "home";
  return { url: `${SITE_URL}/og/${own}.png`, alt: OG_PICTURES[own] };
}

export type Faq = { question: string; answer: string };
/** A step without a page of its own has no `path`: plain text, and not in the BreadcrumbList. */
export type Crumb = { name: string; path?: string };

type SeoInput = {
  /** Full <title>. Aim for <= 60 chars, primary keyword first, brand last. */
  title: string;
  /** Meta description. Aim for 120-160 chars. */
  description: string;
  /** Route path, e.g. "/system". Drives canonical + og:url. */
  path: string;
  /** Blog posts only: emits og:type article with its dates, author and section. */
  article?: { published: string; modified?: string; author: string; section: string };
  /** Emits FAQPage structured data. Pass the same list the page renders. */
  faq?: Faq[];
  /** Emits BreadcrumbList. Home is prepended automatically. */
  breadcrumbs?: Crumb[];
  /**
   * Emits a WebPage node tying this page to the site-wide WebSite and
   * SoftwareApplication entities (SEO package, 2026-09-09). Pass a string to
   * also declare the page's target audience, e.g. "CFOs".
   */
  webPage?: boolean | string;
  /** Keep the page out of the index (thin or duplicate pages). */
  noindex?: boolean;
};

export function seo({
  title,
  description,
  path,
  article,
  faq,
  breadcrumbs,
  webPage = false,
  noindex = false,
}: SeoInput) {
  const url = absoluteUrl(path);
  const picture = ogPicture(path);

  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    {
      name: "robots",
      content: noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large",
    },
    { property: "og:type", content: article ? "article" : "website" },
    { property: "og:url", content: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: picture.url },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: picture.alt },
    { property: "og:site_name", content: SITE_NAME },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: picture.url },
    { name: "twitter:image:alt", content: picture.alt },
    ...(article
      ? [
          { property: "article:published_time", content: article.published },
          { property: "article:modified_time", content: article.modified ?? article.published },
          { property: "article:author", content: article.author },
          { property: "article:section", content: article.section },
        ]
      : []),
  ];

  // Canonical — absent from every route before this helper existed. Without it,
  // query-string and trailing-slash variants of a URL are separate documents.
  const links: Array<Record<string, string>> = [{ rel: "canonical", href: url }];

  const scripts: Array<{ type: string; children: string }> = [];

  // Structured data is for search engines. They read it in the HTML the server sends, and the
  // browser keeps what was sent, so the browser's copy of this function leaves it out. The routes
  // do the same with their FAQ and breadcrumb lists (`import.meta.env.SSR ? FAQ : undefined`):
  // otherwise every visitor would load the questions of every page.
  if (!import.meta.env.SSR) return { meta, links, scripts };

  if (faq?.length) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }),
    });
  }

  if (breadcrumbs?.length) {
    // Every step but the last needs an address there.
    const trail = [{ name: "Home", path: "/" }, ...breadcrumbs].filter((c): c is Required<Crumb> =>
      Boolean(c.path),
    );
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        // @id lets the WebPage node below point `breadcrumb` here rather than
        // inlining a second copy of the same trail.
        "@id": `${url}#breadcrumb`,
        itemListElement: trail.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: absoluteUrl(c.path),
        })),
      }),
    });
  }

  if (webPage) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#software` },
        ...(typeof webPage === "string"
          ? { audience: { "@type": "Audience", audienceType: webPage } }
          : {}),
        ...(breadcrumbs?.length ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
      }),
    });
  }

  return { meta, links, scripts };
}
