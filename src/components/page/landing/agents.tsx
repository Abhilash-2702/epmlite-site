import { Fragment, type ReactNode } from "react";
import { noBreak } from "../no-break";
import { RunwayDrawing } from "./drawings";
import { Chain, Lead, Meta, State, T, Text, Was, type ChainStep, type Said } from "./parts";

// The blocks of /ai-agents-for-finance. Its text is a definition, a request on its way
// through the agent, the gates around it and a roll-out over time: each is drawn as that.

/** What an agent is, in one paragraph: the sentence, its point, the detail. */
export function Definition({
  opening,
  no,
  yes,
  detail,
}: {
  opening: string;
  no: string;
  yes: string;
  detail: string;
}) {
  return (
    <div>
      <p className="pg-ln-def">
        <State as="span">{opening}</State>{" "}
        <span className="pg-ln-say">
          <Was>{no}</Was> <span className="hp-em pg-nb">{yes}</span>
        </span>{" "}
        <span className="pg-ln-body">
          <T>{detail}</T>
        </span>
      </p>
    </div>
  );
}

/** The four groups of tools along the line of a task. */
export function ToolLine({ lead, groups }: { lead: string; groups: ChainStep[] }) {
  return (
    <div className="pg-ln-ruled pg-ln-cats">
      <p>
        <Lead>{lead}</Lead> <Chain steps={groups} />
      </p>
    </div>
  );
}

/** One request: what was asked, the calls it became, what comes back. */
export function Run({
  opening,
  ask,
  calls,
  out,
}: {
  opening: string;
  ask: string;
  calls: ChainStep[];
  out: string;
}) {
  return (
    <div className="pg-ln-node">
      <p>
        <State as="span">{opening}</State>{" "}
        <span className="pg-ln-run">
          <span className="pg-ln-ask">
            <T>{ask}</T>
          </span>{" "}
          <span className="pg-ln-calls">
            <Chain steps={calls} /> <RunwayDrawing />
          </span>{" "}
          <span className="pg-ln-out">{out}</span>
        </span>
      </p>
    </div>
  );
}

/** Two ways into the books: four gates for what the agent proposes, other controls for data loads. */
export function Gates({
  opening,
  gates,
  loads,
}: {
  opening: string;
  gates: ReactNode[];
  loads: Said;
}) {
  return (
    <div className="pg-ln-node">
      <p className="pg-ln-paths">
        <span>
          <State as="span">{opening}</State>{" "}
          <span className="pg-ln-gates">
            {gates.map((g, i) => (
              <span key={i}>
                {g}
                {i < gates.length - 1 ? " " : ""}
              </span>
            ))}
          </span>
        </span>{" "}
        <span className="pg-ln-load">
          <Lead>{loads.lead}</Lead> {loads.rest}
        </span>
      </p>
    </div>
  );
}

/** One paragraph of pointers: what this page covers, and where the rest is told. */
export function Pointers({ lead, items }: { lead: string; items: string[] }) {
  return (
    <div className="pg-ln-ruled">
      <p className="pg-ln-points">
        <Lead>{lead}</Lead>{" "}
        <span>
          {items.map((it, i) => (
            <Fragment key={it}>
              {i ? " " : null}
              <span className="pg-ln-body">
                <T>{it}</T>
              </span>
            </Fragment>
          ))}
        </span>
      </p>
    </div>
  );
}

export type Work = { now: string; was?: string; body: string; drawing: ReactNode };

/** Four kinds of work, each with what it used to be and a drawing of what happens now. */
export function UsedToBe({ items }: { items: Work[] }) {
  return (
    <div className="pg-ln-frame pg-ln-used">
      {items.map((it) => (
        <article key={it.now}>
          {it.drawing}
          <h3>
            {noBreak(it.now)}
            {it.was ? (
              <>
                {" "}
                <Was>{it.was}</Was>
              </>
            ) : null}
          </h3>
          <Text>{it.body}</Text>
        </article>
      ))}
    </div>
  );
}

/** A roll-out as bars of time: first weeks, next weeks, open end, and one that runs under all of them. */
export function Timeline({ items }: { items: { meta: string; title: string; body: string }[] }) {
  return (
    <div className="pg-ln-time">
      {items.map((it) => (
        <article key={it.title}>
          {/* The heading comes first for a screen reader; the week stands above it on the page. */}
          <div className="pg-ln-titled">
            <h3>{noBreak(it.title)}</h3>
            <Meta>{it.meta}</Meta>
          </div>
          <Text>{it.body}</Text>
        </article>
      ))}
    </div>
  );
}
