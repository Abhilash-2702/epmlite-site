import "@/styles/pages/automation.css";
import type { ReactNode } from "react";
import { Beat, Dot, FigLabel, Figure, Line, Ring } from "../figure";
import { Meta, T, Text } from "../landing/parts";

// The parts of /ai-forecasting-software. The workflow is a loop, because its last
// step sends the reader back to the first. The three kinds of series are drawn on
// the same scale of months. The metric is a ruler with its four grades to scale.

export type Step = { title: string; meta: string; body: string };

/** Four steps on a line that comes back to its start: the way back is dashed. */
export function Bakeoff({ steps }: { steps: Step[] }) {
  return (
    <div className="pg-fc-loop">
      <svg className="pg-fc-back" viewBox="0 0 13 13" aria-hidden="true" focusable="false">
        <path d="M1.5 9 6.5 4l5 5" />
      </svg>
      <ol role="list">
        {steps.map((s) => (
          <li key={s.title}>
            <h3>{s.title}</h3>
            <Meta>{s.meta}</Meta>
            <Text>{s.body}</Text>
          </li>
        ))}
      </ol>
    </div>
  );
}

// Three histories on one scale: 36 months wide, a mark every six.
const W = 336;
const H = 120;
const FOOT = 112;
const MONTH = W / 36;
const x = (months: number) => Math.round(months * MONTH * 10) / 10;
const line = (points: [number, number][]) =>
  points.map(([m, y], i) => `${i ? "L" : "M"} ${x(m)} ${Math.round(y * 10) / 10}`).join(" ");

function Months() {
  const marks = Array.from({ length: 7 }, (_, i) => `M ${x(i * 6)} ${FOOT} v 6`).join(" ");
  return <Line d={`M 0 ${FOOT} H ${W} ${marks}`} weight="faint" still />;
}

/** 17 noisy months and the straight line that is enough for them. */
const NOISY = [70, 40, 78, 52, 88, 38, 66, 30, 72, 46, 60, 24, 58, 34, 62, 28, 44];
function ShortSeries() {
  return (
    <Figure w={W} h={H} className="pg-fc-sketch">
      <Months />
      <Line d={`M ${x(18)} 6 V ${FOOT}`} dashed weight="soft" />
      <Line d={line(NOISY.map((y, m) => [m, y + 6]))} weight="mid" />
      <Line
        d={line([
          [0, 74],
          [20, 40],
        ])}
        weight="strong"
        i={12}
      />
    </Figure>
  );
}

/** 30 months with a clear season, and the season carried on. */
const wave = (m: number) => 72 - m * 0.95 - 22 * Math.sin((m / 12) * Math.PI * 2);
const months = (from: number, to: number) =>
  Array.from({ length: (to - from) * 2 + 1 }, (_, i): [number, number] => [
    from + i / 2,
    wave(from + i / 2),
  ]);
function LongSeries() {
  return (
    <Figure w={W} h={H} className="pg-fc-sketch">
      <Months />
      <Line d={`M ${x(24)} 6 V ${FOOT}`} dashed weight="soft" />
      <Line d={line(months(0, 30))} weight="mid" />
      <Line d={line(months(30, 36))} weight="strong" i={14} />
    </Figure>
  );
}

/** No months at all: the inputs are modelled, and the line is composed from them. */
const INPUTS = ["price", "units", "retention"];
function NoSeries() {
  const inlet = (y: number) => `M 97 ${y} C 134 ${y} 136 50 172 50`;
  const out = `M 178 50 C 226 50 268 34 ${W} 20`;
  return (
    <Figure
      w={W}
      h={H}
      className="pg-fc-sketch"
      labels={INPUTS.map((s, i) => (
        <FigLabel key={s} x={0} y={14 + i * 28} i={i * 2}>
          {s}
        </FigLabel>
      ))}
    >
      <Months />
      {INPUTS.map((s, i) => (
        <g key={s}>
          <Dot x={95} y={22 + i * 28} r={3.5} i={i * 2} />
          <Line d={inlet(22 + i * 28)} i={2 + i * 2} weight="mid" />
          <Beat d={inlet(22 + i * 28)} at={[1.2, 2.2]} />
        </g>
      ))}
      <Line d={out} weight="strong" i={12} />
      <Beat d={out} at={[2.2, 3.4]} r={3} />
      <Ring x={175} y={50} r={6} i={8} />
    </Figure>
  );
}

const SKETCHES = [ShortSeries, LongSeries, NoSeries];

export type Series = { title: string; meta: string; body: string };

/** Under 18 months, 24 and more, none: each with the picture of such a series. */
export function SeriesKinds({ items }: { items: [Series, Series, Series] }) {
  return (
    <div className="pg-fc-series">
      {items.map((s, i) => {
        const Sketch = SKETCHES[i];
        return (
          <article key={s.title}>
            <Sketch />
            <h3>{s.title}</h3>
            <Meta>{s.meta}</Meta>
            <Text>{s.body}</Text>
          </article>
        );
      })}
    </div>
  );
}

/** The four grades of a metric on its scale; one sentence, cut where a grade ends. */
export function Grades({
  title,
  meta,
  metric,
  grades,
  rest,
}: {
  title: string;
  meta: string;
  metric: string;
  grades: [string, string, string, string];
  rest: ReactNode;
}) {
  return (
    <article className="pg-fc-grades">
      <div className="pg-fc-grades-head">
        <h3>{title}</h3>
        <Meta>{meta}</Meta>
      </div>
      <p>
        <span className="pg-fc-bands">
          <span className="pg-fc-metric">{metric}</span>{" "}
          {grades.map((g) => (
            <span key={g}>
              <T>{`${g} `}</T>
            </span>
          ))}
        </span>
        <span className="pg-fc-rest">{rest}</span>
      </p>
    </article>
  );
}

/** A member formula inside running text. */
export function Formula({ children }: { children: string }) {
  return <span className="pg-fc-formula">{children}</span>;
}
