import { createFileRoute } from "@tanstack/react-router";
import { Linkified } from "@/components/linkified";
import { Band } from "@/components/home/band";
import { Page, PageHero } from "@/components/page/page";
import { noBreak } from "@/components/page/no-break";
import { ReleasesFigure } from "@/components/page/figures/releases";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "Changelog", path: "/changelog" }];

export const Route = createFileRoute("/changelog")({
  head: () =>
    seo({
      title: "NashOS Changelog | Product Updates & Improvements – NashOS",
      description:
        "Stay updated with NashOS product releases, new AI finance features, platform improvements, integrations and enhancements for finance teams.",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/changelog",
    }),
  component: ChangelogPage,
});

type Tag = "feature" | "improvement" | "fix";
type Entry = {
  date: string;
  version: string;
  title: string;
  items: { tag: Tag; text: string }[];
};

const ENTRIES: Entry[] = [
  {
    date: "2026-05-06",
    version: "v0.7 · production",
    title: "Live at app.nashos.ai",
    items: [
      {
        tag: "feature",
        text: "Production deployment to app.nashos.ai (Vercel + Railway + Postgres-aOrl).",
      },
      {
        tag: "feature",
        text: "Same-origin Vercel rewrite proxies /api/* to Railway: strict-SameSite cookies stay strict.",
      },
      {
        tag: "improvement",
        text: "Auto-deploy on every git push origin master: Vercel ~30s, Railway ~2min, zero downtime.",
      },
    ],
  },
  {
    date: "2026-05-05",
    version: "v0.6 · Nash agent overhaul",
    title: "Manus-style split-pane chat workspace",
    items: [
      { tag: "feature", text: "65/35 split-pane on /ai/chat: chat left, live workspace right." },
      {
        tag: "feature",
        text: "Live PlanView (auto-synthesized from tool trace) and ToolStream (terminal-styled feed).",
      },
      {
        tag: "feature",
        text: "All 17 artifact cards (drafts, charts, predictions, variance, etc.) reused in workspace pane.",
      },
      {
        tag: "improvement",
        text: "Parallel side_channel SSE: workspace populates as the agent works, not at the end.",
      },
    ],
  },
  {
    date: "2026-05-03",
    version: "v0.5 · numeric truth",
    title: "Deterministic summaries kill the $1B/mo hallucination",
    items: [
      {
        tag: "fix",
        text: "Customer-demo bug: bot computed '$1B/month growth' on top of correct $126M chart numbers (off by 1,200×).",
      },
      {
        tag: "feature",
        text: "Every numeric tool now returns a pre-computed summary string the LLM must quote verbatim.",
      },
      {
        tag: "feature",
        text: "LLM regression suite: 25 tests (18 direct + 7 end-to-end), runs in 50s, hits real Claude API.",
      },
    ],
  },
  {
    date: "2026-04-30",
    version: "v0.4 · conversion pass",
    title: "ROI calculator, blog, industries, exit-intent",
    items: [
      {
        tag: "feature",
        text: "ROI calculator at /calculator: drag-the-slider math on close-cycle savings.",
      },
      {
        tag: "feature",
        text: "Use-case toggle in hero (CFO / FP&A / Founder): copy adapts to the visitor.",
      },
      {
        tag: "feature",
        text: "Blog at /blog with starter posts on close cycles, forecasting, and driver-based planning.",
      },
      { tag: "feature", text: "Industry pages: /for/saas, /for/services, /for/manufacturing." },
      { tag: "feature", text: "Resources hub at /resources with the FP&A starter pack download." },
    ],
  },
  {
    date: "2026-04-29",
    version: "v0.3 · live demo + comparison surface",
    title: "/demo interactive console + 3 comparison pages",
    items: [
      {
        tag: "feature",
        text: "Interactive /demo: click around the dashboard, run preset agent prompts.",
      },
      { tag: "feature", text: "Comparison pages: /vs/anaplan, /vs/adaptive, /vs/excel." },
      {
        tag: "improvement",
        text: "Hero now leads with quantified copy: 'Close in 4 days, not 12.'",
      },
    ],
  },
  {
    date: "2026-04-28",
    version: "v0.2 · multi-page + animations",
    title: "Multi-page rebuild + 5 animated product mockups",
    items: [
      { tag: "feature", text: "5 new pages: /about, /partners, /products, /careers, /contact." },
      {
        tag: "feature",
        text: "5 animated product mockups: dashboard, AI chat, what-if slider, forecast comparison, driver formula.",
      },
    ],
  },
  {
    date: "2026-04-27",
    version: "v0.1 · launch",
    title: "Marketing site goes live at nashos.ai",
    items: [{ tag: "feature", text: "Initial scaffold + lead-capture API + custom domain." }],
  },
];

function ChangelogPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Changelog"
        title="Everything shipped,"
        highlight="by week."
        lede="We're shipping in days, not months. This page is the receipt."
        figure={
          <ReleasesFigure
            entries={ENTRIES.map((e) => ({
              date: e.date,
              items: e.items.length,
              label: e.version.split(" ")[0],
            }))}
          />
        }
      />

      <Band tone="light">
        <ol className="pg-log" role="list">
          {ENTRIES.map((e) => (
            <li key={e.version}>
              <div className="pg-log-when">
                <time dateTime={e.date}>{e.date}</time>
                <span>{e.version}</span>
              </div>
              <div>
                <h2>{noBreak(e.title)}</h2>
                <ul>
                  {e.items.map((it) => (
                    <li key={it.text}>
                      <span className="pg-log-tag" data-tag={it.tag}>
                        {it.tag}
                      </span>
                      <span>
                        <Linkified text={it.text} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Band>
    </Page>
  );
}
