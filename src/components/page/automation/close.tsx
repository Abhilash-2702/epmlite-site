import "@/styles/pages/automation.css";
import type { ReactNode } from "react";
import { Beat, Dot, Figure, Line } from "../figure";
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

/** From the rollup to its leaves: one, three, nine. The drill runs once. */
function Tree() {
  const [w, x1, x2] = [440, 170, 420];
  const mid = [14, 52, 90];
  const first = (y: number) => `M 12 52 C ${x1 / 2} 52 ${x1 / 2} ${y} ${x1 - 4} ${y}`;
  const second = (y: number, leaf: number) =>
    `M ${x1 + 4} ${y} C ${(x1 + x2) / 2} ${y} ${(x1 + x2) / 2} ${leaf} ${x2} ${leaf}`;
  const leaves = mid.flatMap((y) => [-11, 0, 11].map((k) => ({ y, leaf: y + k })));
  return (
    <div className="pg-cl-viz">
      <Figure w={w} h={104} className="pg-cl-tree">
        <Dot x={6} y={52} r={5.5} />
        {mid.map((y) => (
          <g key={y}>
            <Line d={first(y)} i={2} />
            <Dot x={x1} y={y} r={4} i={10} />
            <Beat d={first(y)} at={[1.6, 2.4]} />
          </g>
        ))}
        {leaves.map(({ y, leaf }) => (
          <g key={leaf}>
            <Line d={second(y, leaf)} i={12} />
            <Dot x={x2 + 5} y={leaf} r={2.4} i={22} weight="mid" />
            <Beat d={second(y, leaf)} at={[2.4, 3.4]} r={2} />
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
