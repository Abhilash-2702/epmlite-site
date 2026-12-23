import "@/styles/pages/automation.css";
import type { ReactNode } from "react";
import { Beat, Dot, FigLabel, Figure, Line } from "../figure";
import { LoadsDrawing, PackDrawing } from "../landing/drawings";
import { Lead, Pair, Panels, T, Text } from "../landing/parts";
import { ScaleTable, type ScaleRow } from "../tables";

// The parts of /financial-close-software. The page is about work that goes away, so
// every block shows what there was and what takes its place.

/** "One run": five steps on one line. At the fourth, the review, a person decides. */
export function RunMark() {
  return (
    <svg className="pg-ruler pg-cl-mark" aria-hidden="true" focusable="false">
      <line x1="4" x2="98%" y1="11" y2="11" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={`${i * 25}%`}
          cy="11"
          r="4"
          transform={`translate(${4 - 2 * i} 0)`}
          className={i === 3 ? "pg-cl-person" : undefined}
        />
      ))}
    </svg>
  );
}

/** "One cube", and the pack that is assembled from it: its movers in order of size. */
export function CubeMark() {
  return (
    <svg className="pg-ruler pg-cl-mark" aria-hidden="true" focusable="false">
      <path d="M10 1 L19 6 V16 L10 21 L1 16 V6 Z M1 6 L10 11 L19 6 M10 11 V21" />
      <path d="M19 11 H36 M36 1 V21" />
      {["100%", "74%", "54%", "40%"].map((end, i) => (
        <line key={end} x1="36" x2={end} y1={2 + i * 6} y2={2 + i * 6} />
      ))}
    </svg>
  );
}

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

const Loads = () => (
  <div className="pg-cl-viz pg-cl-drawn">
    <LoadsDrawing named />
  </div>
);

const Pack = () => (
  <div className="pg-cl-viz pg-cl-drawn">
    <PackDrawing named />
  </div>
);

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

const DRAWINGS = [Loads, Pack, Trail, Tree];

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
 * Our own row says what the close is and claims no days: it has words and no bar.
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
