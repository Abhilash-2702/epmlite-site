import { createFileRoute } from "@tanstack/react-router";
import { Linkified } from "@/components/linkified";
import { Band } from "@/components/base/band";
import { Page, PageHero } from "@/components/page/page";
import { noBreak } from "@/components/page/no-break";
import { ReleasesFigure, type Tag } from "@/components/page/figures/releases";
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

type Entry = {
  /** A day, or a month ("2026-06") where one entry stands for all of it. */
  date: string;
  version?: string;
  title: string;
  items: { tag: Tag; text: string }[];
};

// One entry per month from June 2026 on, and only what other pages of this site say too.
const ENTRIES: Entry[] = [
  {
    date: "2026-12",
    title: "Inner pages redesigned, KPI cards corrected",
    items: [
      {
        tag: "improvement",
        text: "The inner pages of nashos.ai now follow the design of the new homepage.",
      },
      {
        tag: "fix",
        text: "Custom dashboards: a KPI card on a calculated line such as net income now shows the P&L figure instead of zero.",
      },
      {
        tag: "improvement",
        text: "Connectors page: planners and analysts see the run history; set-up, schedules and runs stay with administrators.",
      },
    ],
  },
  {
    date: "2026-11",
    title: "Forecasting rebuilt, new homepage",
    items: [
      {
        tag: "improvement",
        text: "Driver-based forecasts: the forecasting screens in the app are rebuilt.",
      },
      {
        tag: "improvement",
        text: "New homepage on nashos.ai.",
      },
    ],
  },
  {
    date: "2026-10",
    title: "Access reviews, write scopes, append-only audit log",
    items: [
      {
        tag: "feature",
        text: "User access review in the app, with the signed-off review exported as CSV.",
      },
      {
        tag: "improvement",
        text: "Dimension scopes now also limit which figures a user can enter or change.",
      },
      {
        tag: "improvement",
        text: "The audit log is now append-only.",
      },
      {
        tag: "improvement",
        text: "Forecast comparison: with a year or more of history, RMSE, MAE and MAPE are now scored on a holdout window.",
      },
    ],
  },
  {
    date: "2026-09",
    title: "Held close loads and a deeper consolidation",
    items: [
      {
        tag: "feature",
        text: "A close load that moves figures beyond the hold policy waits until an administrator approves it.",
      },
      {
        tag: "feature",
        text: "Consolidation: dated ownership and period-average FX translation under IAS 21.",
      },
      {
        tag: "feature",
        text: "Consolidation bridge and board pack, from the same cube that ran the close.",
      },
      {
        tag: "feature",
        text: "QuickBooks Online and Stripe connectors, inbound, set up with our team. Shown with test accounts so far.",
      },
    ],
  },
  {
    date: "2026-08",
    title: "The close as a single run",
    items: [
      {
        tag: "feature",
        text: "Close run: collect, reconcile, calculate, review and report in a single run.",
      },
      {
        tag: "feature",
        text: "REST API and SFTP pulls can run on a schedule: hourly, nightly or weekly.",
      },
      {
        tag: "feature",
        text: "Audit mode: a close run's figures can be recomputed and checked against what the run reported.",
      },
      {
        tag: "improvement",
        text: "Each connector keeps the source rows of its recent runs.",
      },
    ],
  },
  {
    date: "2026-07",
    title: "Consolidation with intercompany eliminations",
    items: [
      {
        tag: "feature",
        text: "Intercompany partner is the cube's tenth dimension, with a matching report.",
      },
      {
        tag: "feature",
        text: "Consolidated P&L and balance sheet: non-controlling interests computed, elimination detail line by line.",
      },
      {
        tag: "feature",
        text: "SAP S/4HANA and NetSuite connector engines, covered by automated tests and set up with our team. NetSuite is inbound only.",
      },
    ],
  },
  {
    date: "2026-06",
    title: "Planning cycles with approval and lock",
    items: [
      {
        tag: "feature",
        text: "Planning cycles: tasks move through submit, review and approval, and a cycle can be locked.",
      },
      {
        tag: "feature",
        text: "Onboarding wizard: upload a P&L or GL, accounts are mapped automatically and a live workspace opens.",
      },
      {
        tag: "improvement",
        text: "The audit log now also records sign-ins and exports.",
      },
    ],
  },
  {
    date: "2026-05-06",
    version: "v0.7 · production",
    title: "Live at app.nashos.ai",
    items: [
      {
        tag: "feature",
        text: "Production deployment to app.nashos.ai (Vercel + Railway + Postgres).",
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
    title: "Deterministic summaries for every number",
    items: [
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

const MONTH = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" });
/** A day as it is written, a month by its name. */
const when = (date: string) => (date.length > 7 ? date : MONTH.format(Date.parse(date)));

function ChangelogPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Changelog"
        title="What shipped,"
        highlight="and when."
        lede="The main releases since launch, newest first. This page is the receipt."
        figure={
          <ReleasesFigure
            entries={ENTRIES.slice(0, 7).map((e) => ({
              date: e.date,
              items: e.items.map((it) => it.tag),
            }))}
          />
        }
      />

      <Band tone="light">
        <ol className="pg-log" role="list">
          {ENTRIES.map((e) => (
            <li key={e.date}>
              <div className="pg-log-when">
                <time dateTime={e.date}>{when(e.date)}</time>
                {e.version ? <span>{e.version}</span> : null}
              </div>
              <div>
                <h2>{noBreak(e.title)}</h2>
                <ul role="list">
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
