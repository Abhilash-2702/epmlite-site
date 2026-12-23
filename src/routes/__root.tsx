import { useEffect } from "react";
import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import printCss from "../styles/print.css?url";
import inter600 from "../assets/fonts/inter-600.woff2?url";
import roboto400 from "../assets/fonts/roboto-400.woff2?url";
import { Band } from "@/components/base/band";
import { LoadingLine } from "@/components/loading-line";
import { Page, PageHero } from "@/components/page/page";
import { LinkRows } from "@/components/page/links";
import { NotFoundFigure } from "@/components/page/figures/not-found";
import { SOCIAL_SAME_AS } from "@/lib/social";
import { ORG_POSTAL_ADDRESS } from "@/lib/org";
import { MOTION_KEY } from "@/lib/motion";
import { ogPicture } from "@/lib/seo";
import { restOutOfSight, settleWhenIdle, START_WAITING } from "@/lib/waiting";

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
        figure={<NotFoundFigure paths={NOT_FOUND_LINKS.map((l) => l.to)} />}
      />
      <Band tone="light">
        <LinkRows
          as="h2"
          nodes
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
    <main className="ns-home pg pg-oops">
      <h1>This page didn't load</h1>
      <p>Something went wrong on our end. You can try refreshing or head back home.</p>
      <div className="ns-hero-cta">
        <button
          type="button"
          className="ns-btn ns-btn-primary"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Try again
        </button>
        <a href="/" className="ns-btn ns-btn-ghost">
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

/* Google's analytics tag. The homepage carries it exactly as Google hands it out, and has to: Search Console
   accepts nashos.ai as ours because it finds that tag, unchanged, in the homepage's <head>. With a Search
   Console token of its own (docs/seo-setup.md) the homepage may do what every other page does: let Google's
   file, which at 181 KB weighs more than everything of ours together, wait until the page has loaded. What
   is measured before that is kept in dataLayer and sent, with its own time, when the file is there. */
function analytics(homepage: boolean) {
  if (!GA4_ID) return [];
  const src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
  const setUp = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4_ID}');`;
  if (homepage && !GSC_TOKEN) return [{ src, async: true }, { children: setUp }];
  const later = `addEventListener('load',function(){setTimeout(function(){if(document.querySelector('script[src="${src}"]'))return;var s=document.createElement('script');s.async=true;s.src='${src}';document.head.appendChild(s)},1000)});`;
  return [{ children: setUp + later }];
}

const isHomepage = (matches: { pathname: string }[]) => matches.at(-1)?.pathname === "/";

export const Route = createRootRoute({
  head: ({ matches }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      // The colour of a phone's browser bar: the top edge of the page, so that no seam shows. The homepage
      // keeps the navy it was released with.
      { name: "theme-color", content: isHomepage(matches) ? "#194071" : "#0B0B0D" },
      ...(GSC_TOKEN ? [{ name: "google-site-verification", content: GSC_TOKEN }] : []),
      { title: "NashOS | Agentic Finance" },
      {
        name: "description",
        content:
          "NashOS runs your finance as one continuously computed system: multi-entity, multi-currency, with an audit trail.",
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
      // The two fonts of every first screen, fetched along with the stylesheet instead of after it.
      ...[inter600, roboto400].map((href) => ({
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href,
        crossOrigin: "anonymous" as const,
      })),
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: printCss, media: "print" },
    ],
    scripts: [
      // First in the list, and it has to stay there: React takes the first script tag of the page for this
      // one and removes it once the page is ready, so a tag standing before it would be lost.
      ...analytics(isHomepage(matches)),
      // Structured data is for search engines, who read it in the HTML the server sends. The
      // browser keeps what was sent, so its copy of the script does not carry it a second time.
      ...(import.meta.env.SSR
        ? [ORG_JSON_LD, WEBSITE_JSON_LD, SOFTWARE_JSON_LD].map((data) => ({
            type: "application/ld+json",
            children: JSON.stringify(data),
          }))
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
  // Styles tell the homepage from every other page by this mark (see scroll-padding-bottom in styles/pages.css).
  const home = useRouterState({ select: (s) => isHomepage(s.matches) });
  return (
    <html lang="en" data-inner={home ? undefined : ""} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: CRITICAL_CSS }} />
        <script dangerouslySetInnerHTML={{ __html: PAUSED_MOTION + START_WAITING }} />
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
  const router = useRouter();

  useEffect(() => settleWhenIdle(router), [router]);
  useEffect(() => restOutOfSight(router), [router]);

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
    <>
      <LoadingLine />
      <Outlet />
    </>
  );
}
