import "@/styles/pages/inside.css";
import type { CSSProperties, ReactNode } from "react";
import { HashLink } from "@/components/home/hash-link";
import { nb } from "@/components/home/nb";
import {
  AuditFig,
  DecisionFig,
  ExecutionFig,
  FoundationFig,
  IntegrationsFig,
  PlanningFig,
} from "@/components/home/six-figures";
import { Head } from "../blocks";
import { Cta } from "../page";
import { usePlayOnce } from "../play-once";
import {
  DecisionDrawing,
  FoundationDrawing,
  IntegrationsDrawing,
  PlanningDrawing,
} from "./drawings";

// The parts of /inside-nash: six plates that are one object, and the four
// paragraphs of "How they fit" as four layers of one frame.
type CssVars = CSSProperties & Record<`--${string}`, string | number>;

/** The words of the h1 come back here, so this head stands small, beside its link. */
export function SystemsHead() {
  return (
    <div className="pg-ins-head">
      <Head
        eyebrow="Inside Nash"
        title={
          <>
            {"Six systems. "}
            <span className="hp-em pg-nb">One operating model.</span>
          </>
        }
      />
      <HashLink hash="how-they-fit" className="hp-btn hp-btn-ghost hp-btn-sm">
        See how it works
      </HashLink>
    </div>
  );
}

/** Each sentence in two parts: what the system does, then how. */
const PLATES: { name: string; fig: ReactNode; does: string; how: string }[] = [
  {
    name: "Decision System",
    fig: <DecisionFig />,
    does: "Understands the business: ",
    how: "P&L, Balance Sheet, Cash Flow as one model with variance, drivers, and drill-down to source of truth.",
  },
  {
    name: "Continuous Planning",
    fig: <PlanningFig />,
    does: "Keeps it current: ",
    how: "driver-based planning, scenarios, what-ifs and continuous recomputation across the model.",
  },
  {
    name: "Agentic Execution",
    fig: <ExecutionFig />,
    does: "Turns intent into action. ",
    how: "Ask in plain English; the system plans and drafts, and you confirm and commit.",
  },
  {
    name: "Audit & Control",
    fig: <AuditFig />,
    does: "Every figure saved is recorded, ",
    how: "attributed to its user, with before/after kept on most committed drafts, and role-based control.",
  },
  {
    name: "Data Foundation",
    fig: <FoundationFig />,
    does: "Holds it together: ",
    how: "multi-entity, multi-currency, shared dimensions, consistent computation everywhere.",
  },
  {
    name: "Integrations",
    fig: <IntegrationsFig />,
    does: "Connects Nash to your data: ",
    how: "APIs, SFTP, CSV, Excel, validated on every run with full run history.",
  },
];

/**
 * Six plates that close into one object while the block comes into view: three
 * side by side, and under them the three that carry them over the full width.
 */
export function Plates() {
  return (
    <div className="pg-ins-plates">
      {PLATES.map(({ name, fig, does, how }) => (
        <article className="pg-ins-plate" key={name}>
          <div className="pg-ins-name">
            {fig}
            <h3>{name}</h3>
          </div>
          <p>
            <b>{does}</b>
            <span>{nb(how)}</span>
          </p>
        </article>
      ))}
    </div>
  );
}

/** What the six are together. */
export function Together() {
  return (
    <div className="pg-ins-sum">
      <p>
        <span>
          {nb(
            "Together, these systems operate as one: multi-entity, continuously computed, every saved figure recorded. ",
          )}
        </span>
        <strong>
          <span>{"No handoffs. "}</span>
          <span>{"No sync issues. "}</span>
          <span>{"No rebuilds. "}</span>
        </strong>
      </p>
      <Cta label="Try with your data" to="/try" />
    </div>
  );
}

/** What is stored of an edit, as an empty table. Lengths in percent: no figures are invented. */
function Record() {
  const rows = [
    [58, 64, 40, 72],
    [44, 52, 40, 72],
    [66, 48, 52, 72],
  ];
  return (
    <div className="pg-ins-rec" aria-hidden="true" data-words-skip>
      {["before value", "after value", "actor", "timestamp"].map((name, col) => (
        <div key={name}>
          <b>{name}</b>
          {rows.map((widths, i) => {
            const vars: CssVars = { "--len": `${widths[col]}%` };
            return <i key={i} style={vars} />;
          })}
        </div>
      ))}
    </div>
  );
}

/**
 * The gate. A person and the agent come in on two lines, and before the first
 * station they are one. It runs once: the draft stands at each station in turn,
 * and the last one keeps it.
 */
function Gate() {
  const [ref, play] = usePlayOnce<HTMLSpanElement>();
  return (
    <p className="pg-ins-gate">
      <span className="pg-ins-lead">
        {
          "Agentic Execution turns intent into action, but it works through the same write path a person does. "
        }
      </span>
      <span className="pg-ins-state">
        {"There is no side channel and no unlogged edit: whatever the agent does is "}
      </span>
      <span className="pg-ins-run" ref={ref} data-play={play}>
        <span className="pg-ins-both" aria-hidden="true" data-words-skip>
          <b>a person</b>
          <b>the agent</b>
        </span>
        <strong>{"staged, "}</strong>
        <strong>{"shown, "}</strong>
        <strong>and only then committed.</strong>
      </span>
    </p>
  );
}

/** Four layers in one frame, from the reports down to the sources. */
export function Layers() {
  return (
    <div className="pg-ins-fit">
      <div className="pg-ins-two">
        <div>
          <DecisionDrawing />
          <p>
            The Decision System holds P&amp;L, Balance Sheet and Cash Flow as one model rather than
            three reports, so asking why a line moved returns an answer that traces to the
            transactions that moved it.
          </p>
        </div>
        <div>
          <PlanningDrawing />
          <p>
            Continuous Planning keeps that model current: change a headcount assumption and runway,
            burn and EBITDA update without a rebuild.
          </p>
        </div>
      </div>
      <Gate />
      <div className="pg-ins-two">
        <p>
          Audit &amp; Control is what makes that safe to run. Most edits committed from a draft card
          store their before value, after value, actor and timestamp, grid saves and bulk loads are
          recorded per save, and nothing the agent proposes reaches the model until a user confirms
          it.
        </p>
        <Record />
      </div>
      <div className="pg-ins-two pg-ins-base">
        <div>
          <FoundationDrawing />
          <p>
            {nb(
              "Underneath, the Data Foundation is multi-entity and multi-currency by construction, so an entity view and a consolidated view are two reads of the same numbers rather than two builds.",
            )}
          </p>
        </div>
        <div>
          <IntegrationsDrawing />
          <p>
            Integrations connect it to your sources (REST, SFTP, CSV and Excel), validated on every
            run, with full run history so a bad load is visible before it reaches a report.
          </p>
        </div>
      </div>
    </div>
  );
}
