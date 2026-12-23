import "@/styles/pages/company.css";
import { Dot, FigLabel, Figure, Line, Pulse, Ring } from "../figure";

type P = [x: number, y: number];

const mix = (p: P, q: P, t: number): P => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
/** De Casteljau, one parameter per step: the points that a piece of a curve is made of. */
const point = (curve: P[], ...ts: number[]) =>
  ts
    .reduce((ps, t) => ps.slice(1).map((q, i) => mix(ps[i], q, t)), curve)[0]
    .map((v) => Math.round(v * 10) / 10) as P;
const piece = (c: P[], a: number, b: number) =>
  `M${point(c, a, a, a)} C${point(c, a, a, b)} ${point(c, a, b, b)} ${point(c, b, b, b)}`;

// Every line sweeps in from the right and meets the others at (60, 322).
const line = (y: number): P[] => [
  [480, y],
  [250, y],
  [60, y + (322 - y) * 0.36],
  [60, 322],
];
// Where a line crosses the two uprights (x = 320, 168), and where its marks sit.
// The same for all of them: they differ in height only.
const NEXT_FROM = 0.2456;
const NOW_FROM = 0.5354;
const MARK = { now: 0.6783, next: 0.3788, later: 0.1188 };
const OUT = "M60 322 C60 348 48 360 22 360 H0";

/**
 * /roadmap: the three lists of the page in small, with their marks and their
 * strokes. What is being built stands on a solid line that reaches the page,
 * what comes next on a dashed one, and what is only a direction on a dotted one.
 */
export function HorizonFigure({
  labels,
  items,
}: {
  labels: [now: string, next: string, later: string];
  /** How many things stand under each heading. */
  items: [now: number, next: number, later: number];
}) {
  const [now, next, later] = items;
  const n = Math.max(...items);
  const lines = Array.from({ length: n }, (_, k) => line(54 + (k * 204) / (n - 1)));
  // Nearest to the exit first, so an empty place is at the far side.
  const has = (count: number, k: number) => k >= n - count;
  return (
    <Figure
      labels={
        <>
          <FigLabel x={114} y={4} align="middle" tone="accent" i={4}>
            {labels[0]}
          </FigLabel>
          <FigLabel x={244} y={4} align="middle" i={10}>
            {labels[1]}
          </FigLabel>
          <FigLabel x={400} y={4} align="middle" i={16}>
            {labels[2]}
          </FigLabel>
        </>
      }
    >
      <Line d="M168 6 V360" weight="faint" still />
      <Line d="M320 6 V360" weight="faint" still />
      {lines.map((c, k) => (
        <g key={k}>
          <g className="pg-l-dots">
            <Line d={piece(c, 0, NEXT_FROM)} weight="mid" dashed i={14 + k} />
          </g>
          <g className="pg-l-dash-long">
            <Line
              d={piece(c, NEXT_FROM, has(now, k) ? NOW_FROM : 1)}
              weight="mid"
              dashed
              i={8 + k}
            />
          </g>
          {has(now, k) ? <Line d={piece(c, NOW_FROM, 1)} weight="strong" i={k} /> : null}
        </g>
      ))}
      <Line d={OUT} weight="strong" i={0} />
      {lines.map((c, k) => {
        const [a, b, d] = [MARK.now, MARK.next, MARK.later].map((t) => point(c, t, t, t));
        return (
          <g key={k}>
            {has(now, k) ? <Dot x={a[0]} y={a[1]} r={6} i={4 + k} /> : null}
            {has(next, k) ? <Ring x={b[0]} y={b[1]} r={5.5} i={10 + k} /> : null}
            {has(later, k) ? (
              <g className="pg-l-dots">
                <Ring x={d[0]} y={d[1]} r={5.5} dashed i={16 + k} />
              </g>
            ) : null}
          </g>
        );
      })}
      <Pulse d="M480 190 C250 190 60 237.5 60 322 C60 348 48 360 22 360 L0 360" dur={9} begin={3} />
    </Figure>
  );
}
