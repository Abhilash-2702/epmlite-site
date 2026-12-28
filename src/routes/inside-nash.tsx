import { createFileRoute } from "@tanstack/react-router";
import { Band } from "@/components/base/band";
import { Page, PageHero } from "@/components/page/page";
import { CtaStrip, Head, Questions } from "@/components/page/blocks";
import { InsideNashFigure } from "@/components/page/figures/inside-nash";
import { Layers, Plates, SystemsHead, Together } from "@/components/page/inside/inside";
import { seo, type Crumb, type Faq } from "@/lib/seo";

// The page behind the homepage's Inside Nash band. The homepage's button "See how
// it works" leads to #how-they-fit here, so that id has to stay.

const CRUMBS: Crumb[] = [{ name: "Inside Nash", path: "/inside-nash" }];

const FAQ: Faq[] = [
  {
    question: "Can the AI change my numbers without me knowing?",
    answer:
      "No. Agent-initiated changes are staged as draft cards, shown with Nash's summary of the change, and most cards show the before value and the after value before anything is written; the commit is an explicit action. Every committed write is attributed and timestamped. The security page sets out what the cards show.",
  },
  {
    question: "What stops the agent from inventing a figure?",
    answer:
      "The agent reads and writes through the same computation path as the rest of the system rather than generating numbers itself. Figures it reports are drawn from the model, so they match the reports you can open and expand from rollup to leaf.",
  },
  {
    question: "Who can commit changes?",
    answer:
      "Users whose role holds the write-data permission: planners and administrators by default, while analysts and viewers read and report. A dimension scope limits which entities, departments and products each user can write to. A change Nash proposes is written only when a user who holds the permission for it confirms it, and the audit trail records who confirmed it and when. Consolidation set-up cards and held close-run loads are confirmed by an administrator.",
  },
  {
    question: "Does it work across multiple entities and currencies?",
    answer:
      "Yes: both are dimensions of the same model, so FX translation and entity roll-ups are applied consistently to planning, reporting and variance alike.",
  },
];

export const Route = createFileRoute("/inside-nash")({
  head: () =>
    seo({
      title: "Agentic AI in Finance | AI agents for finance – NashOS",
      description:
        "Discover how NashOS uses agentic AI in finance for continuous planning, forecasting, financial insights, automation, audit controls and execution.",
      path: "/inside-nash",
      faq: import.meta.env.SSR ? FAQ : undefined,
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      webPage: true,
    }),
  component: InsideNashPage,
});

function InsideNashPage() {
  return (
    <Page>
      <PageHero
        long
        crumbs={CRUMBS}
        eyebrow="Inside Nash"
        title="Six systems."
        highlight="One operating model."
        lede="Nash is not a chatbot layered over a planning tool. It is six systems sharing one model, one set of dimensions and one audit trail. Five take the place of the usual EPM modules; the sixth, Integrations, connects them to your sources."
        primaryCta={{ label: "Try with your data", to: "/try" }}
        secondaryCta={{ label: "See the architecture", to: "/system" }}
        figure={<InsideNashFigure />}
      />

      <Band id="inside-nash" tone="light">
        <SystemsHead />
        <Plates />
        <Together />
      </Band>

      <Band id="how-they-fit" tone="navy">
        <Head
          eyebrow="How they fit"
          title={
            <>
              {"Six systems, "}
              <br />
              <span className="ns-em">one write path.</span>
            </>
          }
        />
        <Layers />
      </Band>

      <Band tone="light">
        <Questions eyebrow="FAQ" title="About the agent" items={FAQ} />
        <CtaStrip
          title="Watch the agent work"
          highlight="on your model."
          lede="Fifteen minutes, your data, no slides. You'll see a draft raised and committed end to end."
          primaryCta={{ label: "Try with your data", to: "/try" }}
          secondaryCta={{ label: "Book a 15-min demo", to: "/demo" }}
        />
      </Band>
    </Page>
  );
}
