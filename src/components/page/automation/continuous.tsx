import "@/styles/pages/automation.css";
import type { CSSProperties } from "react";
import { Beat, FigLabel, Figure, Line } from "../figure";
import { usePlayOnce } from "../play-once";
import { Lead, Meta, State, T, Text } from "../landing/parts";

// The parts of /continuous-finance. The page sets two ways of working against each
// other. Batch is made of waits, so each wait is a dotted stretch between the thing
// and what it waits for. Continuous has no such stretch: a short solid line leads
// from the cause to the result.

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

/** The definition: one sentence large, the two that explain it side by side. */
export function Definition({ state, rest }: { state: string; rest: [string, string] }) {
  return (
    <div className="pg-cf-def">
      <State>{state}</State>
      <p className="pg-ln-cols">
        {rest.map((s) => (
          <span key={s}>
            <T>{`${s} `}</T>
          </span>
        ))}
      </p>
    </div>
  );
}

/** What waits for what. The dotted stretches run out once, when they come into view. */
export function Waits({
  state,
  items,
  after,
}: {
  state: string;
  items: { what: string; waits: string }[];
  after: string;
}) {
  const [ref, play] = usePlayOnce<HTMLParagraphElement>();
  return (
    <p className="pg-cf-gaps" ref={ref} data-play={play}>
      <State as="span">{state}</State>{" "}
      {items.map((it, i) => {
        const vars: CssVars = { "--i": i };
        return (
          <span className="pg-cf-gap" style={vars} key={it.what}>
            <Lead>{`${it.what} `}</Lead>
            <i aria-hidden="true" />
            <span>{`${it.waits} `}</span>
          </span>
        );
      })}
      <span className="pg-cf-after">{after}</span>
    </p>
  );
}

/** The waits taken away: the cause, a short line, the result and its number. */
export function NoWaits({
  state,
  items,
}: {
  state: string;
  items: { when: string; then: string; num: string }[];
}) {
  return (
    <p className="pg-cf-gone">
      <State as="span">{state}</State>{" "}
      {items.map((it) => (
        <span className="pg-cf-done" key={it.num}>
          <span>
            <T>{`${it.when} `}</T>
          </span>
          <i aria-hidden="true" />
          <span>
            <T>{`${it.then} `}</T>
            <span className="pg-ln-num">
              <T>{`${it.num} `}</T>
            </span>
          </span>
        </span>
      ))}
    </p>
  );
}

/** A paragraph of its own under a rule. */
export function Built({ lead, rest }: { lead: string; rest: string }) {
  return (
    <p className="pg-ln-ruled pg-cf-built">
      <Lead>{lead}</Lead>{" "}
      <span className="pg-ln-body">
        <T>{rest}</T>
      </span>
    </p>
  );
}

export type Shift = { title: string; from: string; to: string; batch: string; now: string };

/** The same piece of work under both models: two words, and what each one means. */
export function Shifts({ items }: { items: Shift[] }) {
  return (
    <div className="pg-cf-rows">
      {items.map((s) => (
        <article className="pg-cf-row pg-ln" key={s.title}>
          <h3>{s.title}</h3>
          <p>
            <span className="pg-cf-was">{s.from}</span> <span className="pg-cf-ar">→</span>{" "}
            <span className="pg-cf-now">{s.to}</span>
          </p>
          <p>
            <span className="pg-cf-batch">
              <strong>Batch:</strong> <T>{`${s.batch} `}</T>
            </span>
            <span className="pg-cf-cont">
              <strong>Continuous:</strong> <T>{s.now}</T>
            </span>
          </p>
        </article>
      ))}
    </div>
  );
}

export type Part = { title: string; meta: string; body: string };

/** "Planning, forecasting, and close read and write the same 10-dimension cube." */
const WORK = ["planning", "forecasting", "close"];
function OneCube() {
  const [w, h, top, ground] = [416, 96, 26, 95];
  const pairs = WORK.map((name, i) => ({ name, x: 58 + i * 150 }));
  return (
    <Figure
      w={w}
      h={h}
      className="pg-cf-cube"
      labels={pairs.map((p, i) => (
        <FigLabel key={p.name} x={p.x} y={0} align="middle" i={i * 3}>
          {p.name}
        </FigLabel>
      ))}
    >
      {pairs.map(({ name, x }, i) => {
        const write = `M ${x - 9} ${top} V ${ground - 6}`;
        const read = `M ${x + 9} ${ground - 6} V ${top}`;
        return (
          <g key={name}>
            <Line d={`${write} l -4 -5 l 4 5 l 4 -5`} weight="mid" i={2 + i * 3} />
            <Line d={`${read} l -4 5 l 4 -5 l 4 5`} weight="mid" i={5 + i * 3} />
            <Beat d={write} at={[1 + i * 0.5, 1.7 + i * 0.5]} />
            <Beat d={read} at={[1.8 + i * 0.5, 2.5 + i * 0.5]} />
          </g>
        );
      })}
      <Line d={`M 0 ${ground} H ${w}`} weight="strong" still />
    </Figure>
  );
}

/** One foundation as a slab across the page; what works on it hangs from it. */
export function Foundation({ base, parts }: { base: Part; parts: Part[] }) {
  return (
    <div>
      <article className="pg-cf-slab">
        <OneCube />
        <h3>{base.title}</h3>
        <Meta>{base.meta}</Meta>
        <Text>{base.body}</Text>
      </article>
      <div className="pg-cf-legs">
        {parts.map((p) => (
          <article key={p.title}>
            <h3>{p.title}</h3>
            <Meta>{p.meta}</Meta>
            <Text>{p.body}</Text>
          </article>
        ))}
      </div>
    </div>
  );
}
