import { createFileRoute } from "@tanstack/react-router";
import { Band } from "@/components/home/band";
import { Page, PageHero } from "@/components/page/page";
import { CtaStrip, Head, Questions } from "@/components/page/blocks";
import { LeadersFigure } from "@/components/page/figures/for-leaders";
import {
  RunningHead,
  Seats,
  ThreeQuestions,
  type SeatQuestion,
} from "@/components/page/leaders/leaders";
import { seo, type Crumb, type Faq } from "@/lib/seo";

const CRUMBS: Crumb[] = [{ name: "For Leaders", path: "/for-leaders" }];

const FAQ: Faq[] = [
  {
    question: "Do we need a separate licence per role?",
    answer:
      "No. The three views are the same system, with what each person sees governed by their access. The pricing page sets out the three tiers and what each includes.",
  },
  {
    question: "Can a founder see runway without touching the finance model?",
    answer:
      "Yes. Read access to computed figures such as cash, burn and runway is separate from the ability to draft or commit changes, so self-serve visibility does not create edit risk.",
  },
  {
    question: "How do we stop analysts committing changes they shouldn't?",
    answer:
      "By role and scope. The built-in analyst and viewer roles do not hold the write-data permission, so the server refuses any figure they try to save, and Nash does not prepare a card that changes figures for them. A dimension scope limits which entities, departments and products a planner or administrator can write to, and a held close-run load waits for an administrator. No change is written without a user explicitly confirming it, and the audit trail records who confirmed it.",
  },
  {
    question: "Will our auditors accept this?",
    answer:
      "Most edits committed from a Nash draft card carry their before value, after value, actor and timestamp; grid saves and bulk loads are recorded per save with who and when; report lines expand from rollup to leaf; and administrators can filter the audit log and export it as CSV. Confirm scope with your own auditor before relying on it for a specific standard.",
  },
];

export const Route = createFileRoute("/for-leaders")({
  head: () =>
    seo({
      title: "AI Finance Software for CFOs & FP&A Leaders | CFO AI Tools - NashOS",
      description:
        "Empower CFOs and FP&A leaders with AI finance software for planning, forecasting, real-time insights, financial automation and better decisions.",
      path: "/for-leaders",
      faq: import.meta.env.SSR ? FAQ : undefined,
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      // audienceType per the SEO package's /for-leaders WebPage node.
      webPage: "CFOs",
    }),
  component: ForLeadersPage,
});

const QUESTIONS: SeatQuestion[] = [
  {
    role: "CFO",
    question:
      "The question a CFO gets asked in the board room is not “what is the number” but “where did it come from”.",
    answer:
      "NashOS answers that without a follow-up email: every figure saved is recorded with who saved it and when, report lines expand from rollup to leaf, and most edits committed from a Nash draft card keep the value before and after.",
  },
  {
    role: "FP&A",
    question: "Most FP&A time is spent rebuilding rather than analysing.",
    answer:
      "Because drivers, entities and currencies share one computation path, a change to hire pace or price recomputes runway, burn and EBITDA in place, so the scenario conversation happens in the meeting rather than the week after it.",
  },
  {
    role: "Founder",
    question: "Runway is the number founders check most and wait for longest.",
    answer:
      "Here it is computed from the same ledger finance uses, so a self-serve answer and the board deck cannot drift apart.",
  },
];

function ForLeadersPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Built for finance leaders"
        title={
          <>
            {"Built for "}
            {/* With its space inside: without the line break the words must not run together. */}
            <span className="pg-nb">{"the way finance "}</span>
          </>
        }
        highlight="actually works."
        lede="Same system, three lenses, each tuned to what your role needs to ship today. None of this is a separate product or a separate licence."
        primaryCta={{ label: "Try with your data", to: "/try" }}
        secondaryCta={{ label: "See pricing", to: "/pricing" }}
        figure={<LeadersFigure />}
      />

      <Band id="for-leaders" tone="light">
        <RunningHead
          eyebrow="Built for finance leaders"
          title={
            <>
              {"Built for the way finance "}
              <span className="hp-em">actually works.</span>
            </>
          }
          caption="Same system, three lenses, each tuned to what your role needs to ship today."
        />
        <Seats />
      </Band>

      <Band id="seats" tone="navy">
        <Head
          eyebrow="Three seats"
          title={
            <>
              {"The same numbers, "}
              <span className="hp-em pg-nb">three questions.</span>
            </>
          }
        />
        <ThreeQuestions items={QUESTIONS} />
      </Band>

      <Band tone="light">
        <Questions eyebrow="FAQ" title="Role-specific questions" items={FAQ} />
        <CtaStrip
          title="Which seat"
          highlight="are you in?"
          lede="Tell us your role and we'll run the walkthrough from that lens rather than a generic tour."
          primaryCta={{ label: "Try with your data", to: "/try" }}
          secondaryCta={{ label: "Book a 15-min demo", to: "/demo" }}
        />
      </Band>
    </Page>
  );
}
