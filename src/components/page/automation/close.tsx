import "@/styles/pages/automation.css";
import type { ReactNode } from "react";
import { Beat, Dot, FigLabel, Figure, Line } from "../figure";
import { Lead, Pair, Panels, T, Text } from "../landing/parts";
import { ScaleTable, type ScaleRow } from "../tables";

// The parts of /financial-close-software. The page is about days that go away, so
// every block shows what there was and what takes its place, to scale where the
// text gives a number.

export type Wait = { lead: string; rest: string; from: string; to: string };

/** The three waits of a close in their order, each with what it turns into. */
export function CloseWaits({ items }: { items: Wait[] }) {
  return (
    <ol role="list" className="pg-ln-rows pg-cl-waits">
      {items.map((w) => (
        <li key={w.lead}>
          <p>
            <Lead>{w.lead}</Lead>{" "}
            <span className="pg-ln-rest">
              <T>{w.rest}</T>
            </span>
          </p>
          <Pair from={w.from} to={w.to} />
        </li>
      ))}
    </ol>
  );
}

/** One paragraph in two columns: why sign-off changes, and what that is called. */
export function Record({ children }: { children: [first: ReactNode, second: ReactNode] }) {
  return (
    <p className="pg-cl-record pg-ln">
      <span>{children[0]}</span>
      <span>{children[1]}</span>
    </p>
  );
}

// ---------- the four savings, a drawing over each ----------

/** The trial balance on day 1 of 5. */
function Days() {
  return (
    <div className="pg-cl-viz pg-cl-days" aria-hidden="true" data-words-skip>
      {[1, 2, 3, 4, 5].map((d) => (
        <i key={d} />
      ))}
      <span className="pg-cl-big">day 1</span>
      <span className="pg-cl-old">day 5</span>
    </div>
  );
}

/** 90 minutes next to 40 hours, on the same scale. */
function Hours() {
  return (
    <div className="pg-cl-viz pg-cl-hours" aria-hidden="true" data-words-skip>
      <span className="pg-cl-old">40-hour</span>
      <i />
      <div>
        <i />
        <span className="pg-cl-big">90 minutes</span>
      </div>
    </div>
  );
}

/** What is kept of each kind of save: always (full), mostly (open), not (a dash). */
const KEPT = ["who", "when", "before-after JSON", "rows"];
const SAVES: [string, ("all" | "most" | "none")[]][] = [
  ["draft card", ["all", "all", "most", "none"]],
  ["grid save", ["all", "all", "none", "all"]],
  ["bulk load", ["all", "all", "none", "all"]],
];
function Trail() {
  return (
    <div className="pg-cl-viz pg-cl-log" aria-hidden="true" data-words-skip>
      <span />
      {KEPT.map((k) => (
        <span key={k}>{k}</span>
      ))}
      {SAVES.flatMap(([name, kept]) => [
        <span key={name}>{name}</span>,
        ...kept.map((k, i) => <i key={name + KEPT[i]} className={`pg-cl-${k}`} />),
      ])}
    </div>
  );
}

/** The three statements, each from its rollup to its leaves. The drill runs once. */
const STATEMENTS = ["P&L", "Balance Sheet", "Cash Flow"];
function Tree() {
  const [w, h, rollup, leaf] = [500, 104, 310, 495];
  const y = (i: number) => 14 + i * 38;
  const first = (to: number) => `M 12 ${y(1)} C 36 ${y(1)} 34 ${to} 64 ${to} H ${rollup - 5}`;
  const second = (from: number, to: number) =>
    `M ${rollup + 5} ${from} C 400 ${from} 400 ${to} ${leaf - 5} ${to}`;
  return (
    <div className="pg-cl-viz pg-cl-drill">
      <Figure
        w={w}
        h={h}
        labels={STATEMENTS.map((s, i) => (
          <FigLabel key={s} x={60} y={y(i)} i={6}>
            {s}
          </FigLabel>
        ))}
      >
        <Dot x={6} y={y(1)} r={5.5} />
        {STATEMENTS.map((s, i) => (
          <g key={s}>
            <Line d={first(y(i))} i={2} />
            <Dot x={rollup} y={y(i)} r={4.5} i={10} />
            <Beat d={first(y(i))} at={[1.6, 2.4]} />
            {[-11, 0, 11].map((k) => (
              <g key={k}>
                <Line d={second(y(i), y(i) + k)} i={12} />
                <Dot x={leaf} y={y(i) + k} r={2.6} i={22} weight="mid" />
                <Beat d={second(y(i), y(i) + k)} at={[2.4, 3.4]} r={2} />
              </g>
            ))}
          </g>
        ))}
      </Figure>
    </div>
  );
}

const DRAWINGS = [Days, Hours, Trail, Tree];

export type Saving = { title: string; body: string };

export function Savings({ items }: { items: [Saving, Saving, Saving, Saving] }) {
  return (
    <Panels>
      {items.map((s, i) => {
        const Drawing = DRAWINGS[i];
        return (
          <article key={s.title}>
            <Drawing />
            <h3>
              <T>{s.title}</T>
            </h3>
            <Text>{s.body}</Text>
          </article>
        );
      })}
    </Panels>
  );
}

/**
 * The kit's scale table with bars that start on day 0: how long a close takes, not
 * only where its range lies. The shortest usual close is solid, the rest is open.
 */
export function CloseTable(props: {
  label: string;
  heads: string[];
  rows: ScaleRow[];
  max: number;
}) {
  return (
    <div className="pg-cl-table">
      <ScaleTable {...props} />
    </div>
  );
}
