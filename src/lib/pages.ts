import type { FileRouteTypes } from "@/routeTree.gen";

// Every public page of the site with the title and the one line that describe
// it. One list for everything that points at pages:
//   /sitemap            prints it
//   Linkified           turns these paths into links wherever text names one
//   Related             the "More like this" row under a page
// Same rule as public/sitemap.xml, and to be kept in sync with it: pages that
// are kept out of search (/sign-in, /privacy, /terms) are deliberately absent.
//
// Static paths are checked against the generated route union at compile time;
// concrete /blog/<slug> and /for/<industry> paths can't be (the union only has
// the $param templates), so those stay covered by the sync rule above.
export type SitePath = FileRouteTypes["to"] | `/blog/${string}` | `/for/${string}`;
export type SitePage = { to: SitePath; title: string; blurb: string };

export const PAGE_GROUPS: { heading: string; caption: string; pages: SitePage[] }[] = [
  {
    heading: "Product",
    caption: "The system itself: what it does, what it costs, and how to see it running.",
    pages: [
      {
        to: "/",
        title: "Home",
        blurb:
          "Agentic FP&A software that runs planning, forecasting and close as one continuously computed system.",
      },
      {
        to: "/system",
        title: "The System",
        blurb: "How NashOS collapses eight EPM modules into five systems on one data foundation.",
      },
      {
        to: "/inside-nash",
        title: "Inside Nash",
        blurb: "The six systems behind agentic FP&A, and how they run as one model.",
      },
      {
        to: "/for-leaders",
        title: "For Leaders",
        blurb: "One system, three lenses: CFOs, FP&A teams, and founders.",
      },
      {
        to: "/products",
        title: "Products & Platforms",
        blurb:
          "Nine product pillars (Reporting, Planning, AI, and Operations) on a 10-dimension cube.",
      },
      {
        to: "/pricing",
        title: "Pricing",
        blurb: "Pilot on your own numbers. Scale with confidence.",
      },
      {
        to: "/demo",
        title: "Live demo",
        blurb: "Touch the product with sample data: dashboards, the AI agent, what-ifs.",
      },
      {
        to: "/try",
        title: "Try with your data",
        blurb: "Run a NashOS pilot on your own numbers, walkthrough within one business day.",
      },
      {
        to: "/calculator",
        title: "ROI calculator",
        blurb: "Four sliders. The answer in dollars.",
      },
      {
        to: "/roadmap",
        title: "Roadmap",
        blurb: "Now, Next, and Later. Public, honest, no fake dates.",
      },
      {
        to: "/changelog",
        title: "Changelog",
        blurb: "Everything shipped, by week.",
      },
    ],
  },
  {
    heading: "Compare",
    caption: "How NashOS stacks up against the tools it replaces.",
    pages: [
      {
        to: "/vs/anaplan",
        title: "NashOS vs Anaplan",
        blurb: "AI-native FP&A without a model-builder team.",
      },
      {
        to: "/vs/adaptive",
        title: "NashOS vs Workday Adaptive",
        blurb: "Built for the LLM era: 45 tools, 15 forecast algorithms.",
      },
      {
        to: "/vs/excel",
        title: "NashOS vs Excel",
        blurb: "When the spreadsheet stack stops scaling.",
      },
      {
        to: "/financial-close-software",
        title: "Financial close software",
        blurb: "An agentic AI layer over the close.",
      },
      {
        to: "/fpa-software-alternatives",
        title: "FP&A software alternatives",
        blurb: "Datarails, Vena, Cube, Planful, Pigment and FloQast: who should pick what.",
      },
    ],
  },
  {
    heading: "Solutions",
    caption: "The platform, and FP&A by industry.",
    pages: [
      {
        to: "/agentic-fpa-platform",
        title: "Agentic FP&A platform",
        blurb: "Built around AI agents, not retrofitted with a chatbot.",
      },
      {
        to: "/ai-agents-for-finance",
        title: "AI agents for finance",
        blurb: "45 tools across Read, Plan, Forecast and Decide, and what keeps them safe.",
      },
      {
        to: "/finance-automation-software",
        title: "Finance automation software",
        blurb: "Automating at the data layer instead of scripting the screen.",
      },
      {
        to: "/ai-forecasting-software",
        title: "AI forecasting software",
        blurb: "15 algorithms compared on holdout windows, then save the winner's forecast.",
      },
      {
        to: "/cfo-ai-tools",
        title: "CFO AI tools",
        blurb: "How to evaluate AI in the finance stack: trust, audit, permissions.",
      },
      {
        to: "/continuous-finance",
        title: "Continuous finance",
        blurb: "Planning, forecasting and close as an always-computed system.",
      },
      {
        to: "/for/saas",
        title: "For SaaS",
        blurb: "ARR, retention cohorts, and runway in one cube.",
      },
      {
        to: "/for/services",
        title: "For services",
        blurb: "Mixed revenue streams: MSA, project, and the long tail.",
      },
      {
        to: "/for/consulting",
        title: "For consulting",
        blurb: "Utilization forecasting and project margin, both at once.",
      },
      {
        to: "/for/manufacturing",
        title: "For manufacturing",
        blurb: "BOM × supplier prices × yield × volume, with what-if at every layer.",
      },
      {
        to: "/for/hardware",
        title: "For hardware",
        blurb: "Per-SKU margin and supplier-shock scenarios, tracked to the unit.",
      },
    ],
  },
  {
    heading: "Company",
    caption: "Who's building this, and how to reach us.",
    pages: [
      {
        to: "/about",
        title: "Who we are",
        blurb: "Built by an FP&A operator who got tired of rebuilding the same spreadsheet.",
      },
      {
        to: "/careers",
        title: "Careers",
        blurb: "Not actively hiring yet, but FP&A operators who code should write us.",
      },
      {
        to: "/partners",
        title: "Partners",
        blurb: "Implementation consultants, platform partners, and integrators.",
      },
      {
        to: "/contact",
        title: "Contact",
        blurb: "Send a note, book a 15-min demo, or write to admin@nashos.ai.",
      },
      {
        to: "/security",
        title: "Security",
        blurb:
          "Security controls running in the application today, and how to report a vulnerability.",
      },
      {
        to: "/security/subprocessors",
        title: "Sub-processors",
        blurb: "The third parties that process customer data, and the data each one receives.",
      },
    ],
  },
  {
    heading: "Resources",
    caption: "Practical FP&A patterns, free templates, and the blog.",
    pages: [
      {
        to: "/blog",
        title: "Blog",
        blurb: "Close cycles, forecast algorithms, driver-based planning: no fluff.",
      },
      {
        to: "/blog/cut-your-close-cycle-from-11-days-to-4",
        title: "Cut your close cycle from 11 days to 4",
        blurb: "What the median close breaks down into, and the three layers to collapse.",
      },
      {
        to: "/blog/picking-a-forecast-algorithm-without-a-data-science-team",
        title: "Picking a forecast algorithm without a data science team",
        blurb: "The 15 algorithms NashOS ships with, and how to read R² / RMSE / MAPE.",
      },
      {
        to: "/blog/what-driver-based-planning-actually-means",
        title: "What driver-based planning actually means",
        blurb:
          "A worked example: one driver, one formula, a model rework collapsed to a single edit.",
      },
      {
        to: "/blog/agentic-ai-in-finance-explained",
        title: "Agentic AI in Finance",
        blurb: "What makes AI agentic, and what that means inside a finance system.",
      },
      {
        to: "/blog/how-to-improve-forecast-accuracy",
        title: "How to Improve Forecast Accuracy",
        blurb: "A six-step playbook, starting with measuring error properly.",
      },
      {
        to: "/resources",
        title: "Resources",
        blurb: "Free FP&A starter pack: P&L, Cash Flow, Runway, Variance templates.",
      },
      {
        to: "/sitemap",
        title: "Site map",
        blurb: "This page: every route on the site, human-readable.",
      },
    ],
  },
];

const PAGES = new Map<string, SitePage>(PAGE_GROUPS.flatMap((g) => g.pages).map((p) => [p.to, p]));

export const PAGE_PATHS = [...PAGES.keys()];

// Where a reader of one page is likely to go next. Every page except the
// homepage, /try and the legal pages has an entry.
const RELATED: Record<string, SitePath[]> = {
  "/system": ["/continuous-finance", "/products", "/vs/anaplan"],
  "/inside-nash": ["/ai-agents-for-finance", "/agentic-fpa-platform", "/security"],
  "/for-leaders": ["/cfo-ai-tools", "/calculator", "/blog/cut-your-close-cycle-from-11-days-to-4"],
  "/products": [
    "/for/saas",
    "/for/services",
    "/for/consulting",
    "/for/manufacturing",
    "/for/hardware",
    "/vs/anaplan",
    "/vs/adaptive",
    "/vs/excel",
  ],
  "/pricing": ["/calculator", "/vs/adaptive", "/contact"],
  "/calculator": ["/financial-close-software", "/pricing", "/vs/excel"],
  "/roadmap": ["/changelog", "/partners", "/products"],
  "/changelog": ["/roadmap", "/security", "/blog"],
  "/demo": ["/ai-forecasting-software", "/ai-agents-for-finance", "/pricing"],
  "/vs/anaplan": ["/vs/adaptive", "/vs/excel", "/ai-forecasting-software"],
  "/vs/adaptive": ["/vs/anaplan", "/vs/excel", "/agentic-fpa-platform"],
  "/vs/excel": ["/vs/anaplan", "/blog/what-driver-based-planning-actually-means", "/resources"],
  "/financial-close-software": [
    "/blog/cut-your-close-cycle-from-11-days-to-4",
    "/continuous-finance",
    "/finance-automation-software",
  ],
  "/agentic-fpa-platform": [
    "/ai-agents-for-finance",
    "/inside-nash",
    "/blog/agentic-ai-in-finance-explained",
  ],
  "/ai-agents-for-finance": ["/blog/agentic-ai-in-finance-explained", "/cfo-ai-tools", "/security"],
  "/finance-automation-software": [
    "/financial-close-software",
    "/ai-agents-for-finance",
    "/continuous-finance",
  ],
  "/ai-forecasting-software": [
    "/blog/how-to-improve-forecast-accuracy",
    "/blog/picking-a-forecast-algorithm-without-a-data-science-team",
    "/vs/anaplan",
  ],
  "/cfo-ai-tools": ["/security", "/for-leaders", "/finance-automation-software"],
  "/continuous-finance": [
    "/system",
    "/financial-close-software",
    "/blog/cut-your-close-cycle-from-11-days-to-4",
  ],
  "/for/saas": ["/ai-forecasting-software", "/calculator", "/for/services"],
  "/for/services": [
    "/for/consulting",
    "/for/saas",
    "/blog/what-driver-based-planning-actually-means",
  ],
  "/for/consulting": ["/for/services", "/ai-forecasting-software", "/calculator"],
  "/for/manufacturing": [
    "/for/hardware",
    "/system",
    "/blog/what-driver-based-planning-actually-means",
  ],
  "/for/hardware": ["/for/manufacturing", "/blog/how-to-improve-forecast-accuracy", "/system"],
  "/about": ["/careers", "/partners", "/blog"],
  "/careers": ["/about", "/partners", "/changelog"],
  "/partners": ["/roadmap", "/security", "/contact"],
  "/contact": ["/demo", "/pricing", "/security"],
  "/resources": ["/blog", "/calculator", "/vs/excel"],
  "/fpa-software-alternatives": ["/vs/anaplan", "/vs/adaptive", "/vs/excel"],
  "/blog/cut-your-close-cycle-from-11-days-to-4": [
    "/blog/what-driver-based-planning-actually-means",
    "/blog/agentic-ai-in-finance-explained",
  ],
  "/blog/picking-a-forecast-algorithm-without-a-data-science-team": [
    "/blog/how-to-improve-forecast-accuracy",
    "/blog/what-driver-based-planning-actually-means",
  ],
  "/blog/what-driver-based-planning-actually-means": [
    "/blog/agentic-ai-in-finance-explained",
    "/blog/picking-a-forecast-algorithm-without-a-data-science-team",
  ],
  "/blog/agentic-ai-in-finance-explained": [
    "/blog/what-driver-based-planning-actually-means",
    "/blog/cut-your-close-cycle-from-11-days-to-4",
  ],
  "/blog/how-to-improve-forecast-accuracy": [
    "/blog/picking-a-forecast-algorithm-without-a-data-science-team",
    "/blog/agentic-ai-in-finance-explained",
  ],
};

/** The pages to offer under `path`, or none. */
export function relatedPages(path: string): SitePage[] {
  return (RELATED[path] ?? []).flatMap((p) => PAGES.get(p) ?? []);
}
