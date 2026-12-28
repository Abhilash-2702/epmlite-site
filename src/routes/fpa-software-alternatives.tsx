import { createFileRoute, Link } from "@tanstack/react-router";
import { Band } from "@/components/base/band";
import { Page, PageHero } from "@/components/page/page";
import { CtaStrip, Frame, Head, Note, Questions, Rows, Sequence } from "@/components/page/blocks";
import { DataTable } from "@/components/page/tables";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "FP&A software alternatives", path: "/fpa-software-alternatives" }];

export const Route = createFileRoute("/fpa-software-alternatives")({
  head: () =>
    seo({
      title: "FP&A Software Alternatives | Datarails, Vena, Cube, Planful – NashOS",
      description:
        "FP&A software alternatives compared plainly: what Datarails, Vena, Cube, Planful, Pigment and FloQast each are, where NashOS differs, and when to pick another tool.",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/fpa-software-alternatives",
      faq: import.meta.env.SSR ? FAQ : undefined,
      webPage: true,
    }),
  component: FpaSoftwareAlternativesPage,
});

// What each of the other tools is, in its own vendor's words. Rules for this list:
//   - `is` restates what the vendor's own website says the product is, and `source` is the page
//     it was read on (December 2026). No price, no set-up time, no customer count: those change
//     and we cannot check them.
//   - `fit` is when that tool is the better choice. It has to be a real reason to pick it.
//   - `differs` is a statement about NashOS only, and every one of them is in public/llms.txt.
// Re-read the vendor pages before changing a row.
type Tool = { name: string; source: string; is: string; fit: string; differs: string };

const TOOLS: Tool[] = [
  {
    name: "Datarails",
    source: "https://www.datarails.com/datarails-fpa/",
    is: "An FP&A platform for Excel users. Excel stays the modelling interface, and consolidation and reporting are automated around it.",
    fit: "Your team wants to keep its Excel models and its workbooks.",
    differs:
      "The model lives in one cube inside the application, not in workbooks. Excel and CSV are for loading files and for exports.",
  },
  {
    name: "Vena",
    source: "https://www.venasolutions.com/platform/microsoft/excel",
    is: "A planning platform with a native Excel interface on a central database, integrated with Microsoft 365.",
    fit: "You run on Microsoft and want Excel as the front end of planning.",
    differs:
      "A web application on one cube. Nash, the AI agent, drafts changes in plain English and a person commits them.",
  },
  {
    name: "Cube",
    source: "https://www.cubesoftware.com/surfaces/spreadsheets",
    is: "Spreadsheet-native FP&A for Excel and Google Sheets.",
    fit: "You plan in Excel or Google Sheets and want governed numbers there.",
    differs:
      "Planning happens in the application, on the same model that reporting and consolidation read.",
  },
  {
    name: "Planful",
    source: "https://planful.com/",
    is: "A financial performance management platform that connects close, consolidation, planning, budgeting and reporting.",
    fit: "You want an established suite, and the vendor's track record matters most.",
    differs:
      "NashOS is early and smaller. Its bet is one continuously computed model, operated by an agent whose every change is a draft until a person commits it.",
  },
  {
    name: "Pigment",
    source: "https://www.pigment.com/platform",
    is: "An AI-native business planning platform for enterprises, covering finance, sales, workforce and supply chain planning.",
    fit: "You are an enterprise that plans across finance, sales, HR and supply chain in one tool.",
    differs:
      "NashOS is built for the finance team: planning, forecasting, reporting and consolidation.",
  },
  {
    name: "FloQast",
    source: "https://www.floqast.com/close-management",
    is: "Close management for accounting teams: checklists, reconciliations and sign-off.",
    fit: "Your problem is the accounting close itself: task lists, account reconciliations with supporting documents, review and sign-off.",
    differs:
      "NashOS is not a close checklist or an account reconciliation workspace. Its close run takes a load through collect, reconcile, calculate, review and report, and planning runs on the same model.",
  },
];

const HEADS = ["Tool", "What its own website says it is", "Pick it when", "Where NashOS differs"];

const WRONG_CHOICE = [
  {
    title: "You want to stay in Excel",
    body: "Datarails, Vena and Cube are built around the spreadsheet. NashOS is not: its model is a cube in a web application, and a spreadsheet is something you load from or export to.",
  },
  {
    title: "You need single sign-on today",
    body: "NashOS signs each user in with a username and password, with role-based access control and group and dimension scoping. SSO and SCIM are not available.",
  },
  {
    title: "Your procurement needs a security certification",
    body: (
      <p>
        NashOS holds no security certification and no audit report. The controls that run in the
        application today are described on the <Link to="/security">security page</Link>, and
        nothing beyond them is claimed.
      </p>
    ),
  },
  {
    title: "You need references and reviews",
    body: "NashOS is early. It publishes no named customers, no case studies and no time-saving figures. What it offers instead is a free pilot on your own numbers.",
  },
  {
    title: "You need a consolidated cash-flow statement",
    body: "There is none yet. The consolidated P&L and balance sheet are there, with their eliminations line by line; cash flow is served as reported.",
  },
  {
    title: "You need data in real time",
    body: "No NashOS connector syncs in real time. Loads run by hand or on a schedule you set.",
  },
];

const RIGHT_CHOICE = [
  {
    title: "One model",
    body: "Planning, reporting, consolidation and variance read and write one 10-dimension cube, so there is nothing to reconcile between them.",
  },
  {
    title: "An agent that drafts, a person who commits",
    body: "No Nash tool writes to the model. Every change it proposes is a draft card. A user commits it, and the server validates it again.",
  },
  {
    title: "Forecasts you can check",
    body: "15 algorithms are compared side by side on R², RMSE, MAE and MAPE, and you save the forecast of the one that wins.",
  },
  {
    title: "A pilot before a contract",
    body: "The pilot is free, on your own numbers, with no commitment, and it runs on its own dedicated environment.",
  },
];

const STEPS = [
  {
    title: "Decide where the model lives",
    body: "In spreadsheets, with a platform around them, or in an application. This one decision removes half of any list.",
  },
  {
    title: "List the controls you cannot go without",
    body: "Single sign-on, a certification, an audit trail, approvals. Ask each vendor which of them exist today.",
  },
  {
    title: "Run it on your own numbers",
    body: "A demo on sample data shows the product. A pilot on your trial balance shows whether it fits.",
  },
  {
    title: "Ask what the AI may change",
    body: "Whether an agent can alter a figure without a person approving it, and whether each change is recorded.",
  },
];

const FAQ = [
  {
    question: "What is the best FP&A software?",
    answer:
      "It depends on where you want the model to live. Teams that want to stay in Excel usually look at Datarails, Vena or Cube. Teams that want an established suite look at Planful, and enterprises that plan across several functions look at Pigment, Anaplan or Workday Adaptive Planning. NashOS is the choice when you want planning, reporting and consolidation on one model with an AI agent whose changes a person reviews, and you are willing to judge it through a free pilot on your own numbers.",
  },
  {
    question: "What are the alternatives to Datarails, Vena and Cube?",
    answer:
      "All three keep the spreadsheet as the working surface. The alternative is a tool where the model lives in the application, such as NashOS, Planful, Pigment, Anaplan or Workday Adaptive Planning. NashOS holds the model in one 10-dimension cube and uses Excel and CSV for loading and exporting only.",
  },
  {
    question: "Is NashOS an alternative to FloQast?",
    answer:
      "Only in part. FloQast is close management for accounting teams: checklists, reconciliations and sign-off. NashOS is planning and reporting software with consolidation and a close run, and it is not an account reconciliation workspace. How NashOS treats the close is at /financial-close-software.",
  },
  {
    question: "How much does NashOS cost compared with the others?",
    answer:
      "NashOS has no public price list. The pilot is free, on your own numbers, with no commitment, and the Operate and Enterprise plans are quoted per engagement. The plans are at /pricing. This page states no other vendor's price, because those change and each vendor is the one to ask.",
  },
  {
    question: "Does NashOS have customer reviews or case studies?",
    answer:
      "Not yet. NashOS is early and publishes no named customers, no case studies and no time-saving figures. That is the reason the pilot is free: run it on your own numbers and judge the result. It starts at /try.",
  },
  {
    question: "What should I ask a vendor about its AI agent?",
    answer:
      "Three things. Can the agent change a figure without a person approving it? Is each committed change recorded with who made it and when? Does the server check the change again when it is committed? In NashOS the answers are no, yes and yes. How to weigh these is at /cfo-ai-tools.",
  },
];

function FpaSoftwareAlternativesPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Buyer's guide"
        title="FP&A software alternatives"
        subtitle="Who should pick what, NashOS included."
        lede="The tools most often named for planning, forecasting and close each make a different bet. This page says what each one is in its own vendor's words, where NashOS differs, and when another tool is the better choice."
        primaryCta={{ label: "Try with your data", to: "/try" }}
        secondaryCta={{ label: "See pricing", to: "/pricing" }}
      />

      <Band tone="light">
        <Head
          title="Six tools, six bets"
          caption="Most of the difference between them is one question: does the model live in a spreadsheet or in an application?"
        />
        <DataTable
          caption="FP&A and close tools compared with NashOS"
          heads={HEADS}
          widths={[12, 32, 26, 30]}
          rows={TOOLS.map((t) => ({
            key: t.name,
            cells: [
              <a className="pg-link" href={t.source} rel="noopener noreferrer">
                {t.name}
              </a>,
              t.is,
              t.fit,
              t.differs,
            ],
          }))}
        />
        <Note>
          The descriptions of the other tools restate each vendor's own website, read in December
          2026. Follow the links to check them. Anaplan and Workday Adaptive Planning have pages of
          their own:{" "}
          <Link to="/vs/anaplan" className="pg-link">
            NashOS vs Anaplan
          </Link>{" "}
          and{" "}
          <Link to="/vs/adaptive" className="pg-link">
            NashOS vs Workday Adaptive
          </Link>
          .
        </Note>
      </Band>

      <Band tone="navy">
        <Head
          title="When NashOS is the wrong choice"
          caption="A short list is more use to you if it rules things out. These are the cases where another tool serves you better today."
        />
        <Rows items={WRONG_CHOICE} />
      </Band>

      <Band tone="light">
        <Head title="When NashOS is the right choice" />
        <Frame items={RIGHT_CHOICE} />
        <Head title="How to choose between any of them" caption="Four questions, in this order." />
        <Sequence items={STEPS} />
      </Band>

      <Band tone="navy">
        <Questions title="Common questions" items={FAQ} />
        <CtaStrip
          title="Judge it on your"
          highlight="own numbers."
          lede="The pilot is free and carries no commitment. We come back within one business day to line up a walkthrough on your data."
          primaryCta={{ label: "Try with your data", to: "/try" }}
          secondaryCta={{ label: "Book a demo", to: "/demo" }}
        />
      </Band>
    </Page>
  );
}
