import { useEffect } from "react";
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
import { Band } from "@/components/home/band";
import { Page, PageHero } from "@/components/page/page";
import { LinkRows } from "@/components/page/links";
import { LostFigure } from "@/components/page/figures/lost";
import { SOCIAL_SAME_AS } from "@/lib/social";
import { ORG_POSTAL_ADDRESS } from "@/lib/org";
import { MOTION_KEY } from "@/lib/motion";
import { ogPicture } from "@/lib/seo";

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

// Inside the standard frame, so the nav, the footer and these links are all
// reachable for anyone who landed on a stale link.
function NotFoundComponent() {
  return (
    <Page>
      <PageHero
        eyebrow="404"
        title="That page isn't here."
        highlight="Here's what is."
        lede="The link may be out of date, or the page may have moved as the site was rebuilt. Nothing is lost: pick up from one of these."
        figure={<LostFigure />}
      />
      <Band tone="light">
        <LinkRows
          as="h2"
          items={NOT_FOUND_LINKS.map((l) => ({
            to: l.to,
            meta: <span className="pg-mono">{l.to}</span>,
            title: l.label,
            body: l.blurb,
          }))}
        />
      </Band>
    </Page>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  // Plain markup, no shared components: one of them may be what failed.
  return (
    <main className="hp-home pg pg-oops">
      <h1>This page didn't load</h1>
      <p>Something went wrong on our end. You can try refreshing or head back home.</p>
      <div className="hp-hero-cta">
        <button
          type="button"
          className="hp-btn hp-btn-primary"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Try again
        </button>
        <a href="/" className="hp-btn hp-btn-ghost">
          Go home
        </a>
      </div>
    </main>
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
  logo: "https://nashos.ai/icon-512.png",
  email: "admin@nashos.ai",
  description:
    "NashOS is agentic finance: one continuously computed system for planning, forecasting, and decisions.",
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
    "Agentic FP&A software that runs planning, forecasting and close as one continuously computed system across a single data foundation - multi-entity, multi-currency, audit-ready.",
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
      { title: "NashOS | Agentic Finance" },
      {
        name: "description",
        content:
          "NashOS runs your finance as one continuously computed system: multi-entity, multi-currency, audit-ready from day one.",
      },
      { name: "author", content: "NashOS" },
      { property: "og:title", content: "NashOS | Agentic Finance" },
      {
        property: "og:description",
        content: "A unified system for planning, forecasting, and decisions.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://nashos.ai" },
      { property: "og:image", content: ogPicture("/").url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "NashOS | Agentic Finance" },
      {
        name: "twitter:description",
        content: "A unified system for planning, forecasting, and decisions.",
      },
      { name: "twitter:image", content: ogPicture("/").url },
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

// The visitor's pause button (src/lib/motion.ts), put back before the first paint.
const PAUSED_MOTION = `try{if(localStorage.getItem("${MOTION_KEY}")==="paused")document.documentElement.dataset.motion="paused"}catch(e){}`;

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: CRITICAL_CSS }} />
        <script dangerouslySetInnerHTML={{ __html: PAUSED_MOTION }} />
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
  const router = useRouter();

  // After a change of page the focus is on the new headline (or on the section the
  // link names): a screen reader reads it out, and the Tab key goes on from there
  // instead of from the top. The link that had the focus is gone.
  // A link to the page you are on goes to its top, as it does on any site. Left alone, the
  // router puts back the position it has just noted, and the link seems to be dead.
  useEffect(
    () =>
      router.subscribe("onRendered", ({ fromLocation, hrefChanged, pathChanged, toLocation }) => {
        const again = !hrefChanged && !toLocation.hash;
        if (!fromLocation || !(pathChanged || again)) return;
        if (again) window.scrollTo(0, 0);
        const target = toLocation.hash
          ? document.getElementById(toLocation.hash)
          : document.querySelector<HTMLElement>("main h1");
        if (!target) return;
        if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }),
    [router],
  );

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
