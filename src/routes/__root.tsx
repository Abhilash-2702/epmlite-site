import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { PageShell } from "@/components/page-shell";
import { SOCIAL_SAME_AS } from "@/lib/social";
import { ORG_POSTAL_ADDRESS } from "@/lib/org";

// Where a visitor who hit a dead URL most likely wanted to go. Kept short on
// purpose - a 404 that dumps the whole sitemap is just another dead end.
const NOT_FOUND_LINKS: { to: string; label: string; blurb: string }[] = [
  { to: "/system", label: "The System", blurb: "Eight EPM modules collapsed into five." },
  { to: "/products", label: "Products", blurb: "Every pillar, on one data foundation." },
  { to: "/pricing", label: "Pricing", blurb: "How engagements are scoped and quoted." },
  { to: "/blog", label: "Blog", blurb: "Practical FP&A patterns, no fluff." },
  { to: "/sitemap", label: "Site map", blurb: "Every page on the site." },
  { to: "/contact", label: "Contact", blurb: "Reply within one business day." },
];

// The old 404 was a bare centred block with no header, footer or navigation -
// a dead end for anyone who landed on a stale link. It now renders inside the
// standard shell so the nav, footer and these links are all reachable.
function NotFoundComponent() {
  return (
    <PageShell>
      <section className="relative mx-auto max-w-[1400px] px-6 lg:px-10 pt-40 pb-16">
        <div className="max-w-3xl">
          <span className="chip">
            <span className="chip-dot" />
            404
          </span>
          <h1 className="mt-8 text-4xl lg:text-6xl font-semibold tracking-tight leading-[1.05]">
            That page isn't here.
            <br />
            <span className="text-gradient-gold">Here's what is.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            The link may be out of date, or the page may have moved as the site was rebuilt.
            Nothing is lost - pick up from one of these.
          </p>
        </div>
      </section>

      <section className="relative mx-auto max-w-[1400px] px-6 lg:px-10 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {NOT_FOUND_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="block surface-card p-5 hover:border-gold/40 transition-colors group"
            >
              <span className="text-xs font-mono text-muted-foreground">{l.to}</span>
              <h2 className="mt-1.5 font-semibold text-foreground group-hover:text-gold transition-colors">
                {l.label}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{l.blurb}</p>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

// ── Site-wide structured data ────────────────────────────────────────────
// These three emit once, on every page. Page-level schema (FAQPage,
// BreadcrumbList) is added per route via the `seo()` helper in lib/seo.ts.
//
// The @id values let page-level schema reference these instead of repeating
// them, which is what tells Google the entities are the same thing.

const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://nashos.ai/#organization",
  name: "NashOS",
  url: "https://nashos.ai",
  logo: "https://nashos.ai/og-image.png",
  email: "admin@nashos.ai",
  description:
    "NashOS is agentic finance — one continuously computed system for planning, forecasting, and decisions.",
  contactPoint: {
    "@type": "ContactPoint",
    email: "admin@nashos.ai",
    contactType: "sales",
    availableLanguage: "en",
  },
  // Ties the official profiles to this entity. Must stay identical to the
  // links the footer and /contact actually render (both read lib/social.ts).
  sameAs: SOCIAL_SAME_AS,
  // Registered office, from lib/org.ts — the footer and /contact render the
  // same constant, so the three cannot drift. `telephone` is still pending a
  // real, answered number (ORG_PHONE_E164); add it here and in the header
  // together, matching any Google Business Profile character for character.
  address: ORG_POSTAL_ADDRESS,
};

const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://nashos.ai/#website",
  url: "https://nashos.ai",
  name: "NashOS",
  publisher: { "@id": "https://nashos.ai/#organization" },
};

const SOFTWARE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  // @id added so page-level WebPage nodes can point `about` at this entity
  // instead of repeating it (SEO package, 2026-09-09).
  "@id": "https://nashos.ai/#software",
  name: "NashOS",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "FP&A Software",
  operatingSystem: "Web",
  url: "https://nashos.ai/",
  publisher: { "@id": "https://nashos.ai/#organization" },
  description:
    "Agentic FP&A software that runs planning, forecasting and close as one continuously computed system across a single data foundation - multi-entity, multi-currency, with an audit trail.",
  featureList: [
    "Driver-based continuous planning",
    "Multi-entity, multi-currency consolidation",
    "Agentic execution with draft-and-commit review",
    "Every figure saved is recorded with who saved it and when",
  ],
};

// ── Analytics + verification ─────────────────────────────────────────────
// Both are env-driven so the tags only render once a real value exists —
// an empty or placeholder ID is worse than no tag, because Search Console
// treats a failed verification as a signal and GA4 records junk sessions.
// Set these in Vercel → Project → Settings → Environment Variables.
// See docs/seo-setup.md for how to obtain each value.
const GA4_ID = import.meta.env.VITE_GA4_ID as string | undefined;
const GSC_TOKEN = import.meta.env.VITE_GSC_TOKEN as string | undefined;

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#194071" },
      ...(GSC_TOKEN ? [{ name: "google-site-verification", content: GSC_TOKEN }] : []),
      { title: "NashOS — Agentic Finance" },
      {
        name: "description",
        content:
          "NashOS runs your finance as one continuously computed system: multi-entity, multi-currency, with an audit trail.",
      },
      { name: "author", content: "NashOS" },
      { property: "og:title", content: "NashOS — Agentic Finance" },
      {
        property: "og:description",
        content: "A unified system for planning, forecasting, and decisions.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://nashos.ai" },
      { property: "og:image", content: "https://nashos.ai/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "NashOS — Agentic Finance" },
      {
        name: "twitter:description",
        content: "A unified system for planning, forecasting, and decisions.",
      },
      { name: "twitter:image", content: "https://nashos.ai/og-image.png" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Roboto:wght@400;500;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(ORG_JSON_LD) },
      { type: "application/ld+json", children: JSON.stringify(WEBSITE_JSON_LD) },
      { type: "application/ld+json", children: JSON.stringify(SOFTWARE_JSON_LD) },
      ...(GA4_ID
        ? [
            { src: `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`, async: true },
            {
              children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4_ID}');`,
            },
          ]
        : []),
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

// Inline critical CSS — applies during HTML parse, BEFORE the external CSS
// file loads. Without this, the browser shows white default body background
// for ~one paint, then jumps to dark when styles.css arrives. Setting the
// canonical bg + fg colors here ensures no white flash even on slow networks.
const CRITICAL_CSS = `
html, body { background-color: #0d1729; color: #edeae2; margin: 0; padding: 0; }
html { color-scheme: dark; }
`;

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{ __html: CRITICAL_CSS }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
