import { createFileRoute } from "@tanstack/react-router";
import { Band } from "@/components/base/band";
import { Page, PageHero } from "@/components/page/page";
import { CtaStrip, Frame, Head, Note, Questions, Rows, Sequence } from "@/components/page/blocks";
import { seo } from "@/lib/seo";

// The Tally connector is IN PILOT. Until it is generally available:
//   - every statement on this page says "pilot" or describes what the pilot does;
//   - Tally is never listed beside the ten implemented connector engines (llms.txt keeps "ten");
//   - no customer is named.
// Each fact below was read in the product repository on 28 December 2026: the connector's design
// document, the agent's install guide and the pilot's issue log. When the connector ships,
// rewrite this page; do not just delete the word "pilot".

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "FP&A software for TallyPrime", path: "/fpa-software-for-tally" }];

export const Route = createFileRoute("/fpa-software-for-tally")({
  head: () =>
    seo({
      title: "FP&A Software for TallyPrime | Budgeting & Forecasting on Tally – NashOS",
      description:
        "Budget against actual, forecasts and an AI agent on top of your TallyPrime books. NashOS reads Tally through a read-only agent. The Tally connector is in pilot.",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/fpa-software-for-tally",
      faq: import.meta.env.SSR ? FAQ : undefined,
      webPage: true,
    }),
  component: FpaSoftwareForTallyPage,
});

const READS = [
  {
    title: "Groups and ledgers",
    body: "Your chart as it stands in Tally. Tally's primary groups are placed in the NashOS chart of accounts and your own groups stay under them. A ledger you rename keeps its account.",
  },
  {
    title: "Monthly balances",
    body: "Each ledger's movement and closing balance by month, in an April to March financial year.",
  },
  {
    title: "Vouchers",
    body: "The voucher lines behind the figures, so that a profit and loss or balance sheet figure opens to the vouchers that make it up.",
  },
  {
    title: "Bill-wise outstandings",
    body: "Receivables and payables by age, where bill-wise details are switched on in Tally.",
  },
];

const STEPS = [
  {
    title: "Switch on Tally's XML server",
    body: "One setting in TallyPrime, on the Windows machine where it runs.",
  },
  {
    title: "Install the NashOS Tally Agent",
    body: "A small program on that same machine. It reads Tally there and refuses any request that is not a read.",
  },
  {
    title: "The agent sends the data out",
    body: "Over HTTPS, to your own NashOS environment only. No inbound port is opened on your machine.",
  },
  {
    title: "NashOS checks before it writes",
    body: "The trial balance has to foot, the vouchers have to tie to the ledger balances, and the balance sheet has to balance.",
  },
];

const ON_TOP = [
  {
    title: "Statements in rupees",
    body: "Profit and loss and balance sheet in lakh and crore, with actual against budget.",
  },
  {
    title: "A plan that recomputes",
    body: "Driver-based planning: change a driver once, and every figure that depends on it is rebuilt the next time its report is run.",
  },
  {
    title: "Forecasts you can check",
    body: "15 algorithms compared side by side on R², RMSE, MAE and MAPE. You save the forecast of the one that wins.",
  },
  {
    title: "Nash, the AI agent",
    body: "Ask about your figures in plain English. Anything Nash wants to change is a draft, and a person commits it.",
  },
];

const NOT_YET = [
  {
    title: "It is a pilot",
    body: "The connector is not generally available and is not self-serve: our team sets it up with you. So far it has been read against one release of TallyPrime, 7.2.1.",
  },
  {
    title: "One company, in rupees",
    body: "Each connector reads one Tally company whose books are kept in rupees.",
  },
  {
    title: "Not yet verified on live books",
    body: "Cost-centre allocations, multi-currency ledgers and integrated inventory. Loading several Tally companies into one consolidation has not been run either.",
  },
  {
    title: "No cash-flow statement from Tally",
    body: "The connector loads the profit and loss account and the balance sheet. Cash-flow lines are not loaded.",
  },
  {
    title: "Read only",
    body: "NashOS never writes to Tally. It is planning and reporting software: it is not accounting, GST or compliance software, and it does not replace Tally.",
  },
];

const FAQ = [
  {
    question: "Does NashOS work with TallyPrime?",
    answer:
      "A TallyPrime connector is in pilot. It reads ledger groups, ledgers, monthly balances, vouchers and bill-wise outstandings from one Tally company, through a read-only agent on the machine where Tally runs. It is not generally available yet. To ask about the pilot, write to us through /try.",
  },
  {
    question: "Is there budgeting and forecasting software that sits on top of Tally?",
    answer:
      "That is what the NashOS Tally connector is being piloted for. Tally stays your books of account, and NashOS adds actual against budget, driver-based planning, 15 forecasting algorithms and an AI agent on the same figures. Because the connector is in pilot, our team sets it up with you: it is not self-serve today.",
  },
  {
    question: "Does the agent change anything in Tally?",
    answer:
      "No. The agent only reads. It refuses any request that is not a Tally export, opens no inbound port, and sends data to your NashOS environment over HTTPS and nowhere else.",
  },
  {
    question: "What happens if the figures do not reconcile?",
    answer:
      "The load is refused and nothing is written. Each month has to pass three checks first: the trial balance foots, the vouchers tie to the ledger balances, and the balance sheet balances.",
  },
  {
    question: "Can I consolidate several Tally companies?",
    answer:
      "That has not been run in the pilot. NashOS consolidates entities, with intercompany matching, eliminations and non-controlling interests, and each Tally connector reads one company. Loading several Tally companies into one consolidation is not verified yet.",
  },
  {
    question: "Does NashOS handle GST or replace Tally?",
    answer:
      "No. Tally remains your accounting system. NashOS is planning and reporting software, and it never writes to Tally.",
  },
];

function FpaSoftwareForTallyPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Tally connector, in pilot"
        title="FP&A software for"
        highlight="TallyPrime."
        subtitle="Planning on top of your Tally books. The connector is in pilot."
        lede="Tally keeps the books. NashOS reads them and adds planning on top: actual against budget, forecasts, driver-based plans and an AI agent that answers in plain English. The Tally connector is in pilot and is not generally available yet."
        primaryCta={{ label: "Ask about the pilot", to: "/try" }}
        secondaryCta={{ label: "See pricing", to: "/pricing" }}
      />

      <Band tone="light">
        <Head title="What you get on top of Tally" />
        <Rows items={ON_TOP} />
      </Band>

      <Band tone="navy">
        <Head
          title="What the pilot reads from Tally"
          caption="Four things, from one Tally company, as often as once a day."
        />
        <Frame items={READS} />
        <Head
          title="How it connects"
          caption="Tally stays where it is. Nothing connects in to your machine."
        />
        <Sequence items={STEPS} />
        <Note>
          A load that fails one of the three checks is refused, and nothing is written. Tally allows
          back-dated entries, so each run reads the last closed months again as well as the open
          one.
        </Note>
      </Band>

      <Band tone="light">
        <Head
          title="What is not there yet"
          caption="A pilot is where the gaps are found. These are the ones we know."
        />
        <Rows items={NOT_YET} />
      </Band>

      <Band tone="navy">
        <Questions title="Common questions" items={FAQ} />
        <CtaStrip
          title="Run your Tally books in"
          highlight="the pilot."
          lede="Tell us which TallyPrime release you run and how many companies you keep. We come back within one business day."
          primaryCta={{ label: "Ask about the pilot", to: "/try" }}
          secondaryCta={{ label: "Contact us", to: "/contact" }}
        />
      </Band>
    </Page>
  );
}
