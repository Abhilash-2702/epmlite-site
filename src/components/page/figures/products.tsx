import { useEffect, useState } from "react";
import "@/styles/pages/products.css";
import { onStillChange, still } from "@/lib/motion";
import { Figure, Line, Pulse } from "../figure";

// /products: "Nine pillars. One cube. One AI agent." Nine pillars stand on one cube,
// one on each field of it, and one agent goes round to all of them.
const H = 404;
const TOP = { x: 240, y: 70 }; // the back corner of the cube
const DX = 190;
const DY = 95;
const DEEP = 112;
const HALF = 19; // half the width of a pillar

// How high each pillar is, by its field: [column, row], counted from the back corner.
const HIGH: [number, number, number][] = [
  [0, 0, 88],
  [1, 0, 72],
  [0, 1, 79],
  [2, 0, 70],
  [1, 1, 95],
  [0, 2, 59],
  [2, 1, 50],
  [1, 2, 66],
  [2, 2, 43],
];

const n = (v: number) => Math.round(v * 10) / 10;
const pts = (...p: [number, number][]) => p.map(([x, y]) => `${n(x)},${n(y)}`).join(" ");

/** Back to front, so that a pillar never covers one that stands before it. */
const PILLARS = HIGH.map(([c, r, high]) => {
  const x = TOP.x + ((c - r) * DX) / 3;
  const foot = TOP.y + ((c + r + 1) * DY) / 3;
  return { key: `${c}${r}`, x, foot, top: foot - high };
});

// Round the eight outer ones, then to the one in the middle, and round again.
const ORDER = ["02", "01", "00", "10", "20", "21", "22", "12", "11", "02"];
const STOPS = ORDER.map((k) => PILLARS.find((p) => p.key === k)!);
const ROUTE = `M ${STOPS.map((p) => `${n(p.x)} ${n(p.top)}`).join(" L ")}`;

// For each stop, the share of the way that lies behind it; and the times: the agent
// rests on a pillar, goes to the next one, rests again.
const LENGTHS = STOPS.map((p, i) =>
  i ? Math.hypot(p.x - STOPS[i - 1].x, p.top - STOPS[i - 1].top) : 0,
);
const WAY = LENGTHS.reduce((a, b) => a + b, 0);
const SHARES = LENGTHS.map(
  (_, i) => Math.round((LENGTHS.slice(0, i + 1).reduce((a, b) => a + b, 0) / WAY) * 1e4) / 1e4,
);
const MOVES = ORDER.length - 1;
const POINTS = SHARES.flatMap((s, i) => (i < MOVES ? [s, s] : [1])).join(";");
const TIMES = SHARES.flatMap((_, i) => (i < MOVES ? [i / MOVES, (i + 0.5) / MOVES] : [1]))
  .map((t) => Math.round(t * 1e4) / 1e4)
  .join(";");
const EASE = Array.from({ length: MOVES * 2 }, (_, i) => (i % 2 ? "0.5 0 0.3 1" : "0 0 1 1")).join(
  ";",
);

const LEFT: [number, number] = [TOP.x - DX, TOP.y + DY];
const RIGHT: [number, number] = [TOP.x + DX, TOP.y + DY];
const FRONT: [number, number] = [TOP.x, TOP.y + 2 * DY];
const down = ([x, y]: [number, number]): [number, number] => [x, y + DEEP];

/** Two lines per direction divide every face into three by three fields. */
const GRID = [1 / 3, 2 / 3]
  .map(
    (f) =>
      `M ${n(TOP.x + DX * f)} ${n(TOP.y + DY * f)} L ${n(LEFT[0] + DX * f)} ${n(LEFT[1] + DY * f)} v ${DEEP} ` +
      `M ${n(TOP.x - DX * f)} ${n(TOP.y + DY * f)} L ${n(RIGHT[0] - DX * f)} ${n(RIGHT[1] + DY * f)} v ${DEEP} ` +
      `M ${LEFT[0]} ${n(LEFT[1] + DEEP * f)} L ${FRONT[0]} ${n(FRONT[1] + DEEP * f)} L ${RIGHT[0]} ${n(RIGHT[1] + DEEP * f)}`,
  )
  .join(" ");

const FOOT = FRONT[1] + DEEP;
const OUT = `M ${FRONT[0]} ${FOOT} V ${H - 24} Q ${FRONT[0]} ${H} ${FRONT[0] - 24} ${H} L 0 ${H}`;

/** The agent. It stands on the middle pillar, and goes round when things may move. */
function Agent() {
  const middle = STOPS[MOVES - 1];
  const [moves, setMoves] = useState(false);
  useEffect(() => {
    const read = () => setMoves(!still());
    read();
    return onStillChange(read);
  }, []);
  return (
    <g transform={moves ? undefined : `translate(${n(middle.x)} ${n(middle.top)})`}>
      <circle className="pg-pr-agent-ring" r={11} />
      <circle className="pg-pr-agent" r={5} />
      {moves ? (
        <animateMotion
          dur="18s"
          repeatCount="indefinite"
          path={ROUTE}
          calcMode="spline"
          keyPoints={POINTS}
          keyTimes={TIMES}
          keySplines={EASE}
        />
      ) : null}
    </g>
  );
}

export function ProductsFigure() {
  return (
    <Figure h={H} className="pg-pr-cube">
      <polygon className="pg-pr-face-l" points={pts(LEFT, FRONT, down(FRONT), down(LEFT))} />
      <polygon className="pg-pr-face-r" points={pts(FRONT, RIGHT, down(RIGHT), down(FRONT))} />
      <polygon className="pg-pr-face-t" points={pts([TOP.x, TOP.y], RIGHT, FRONT, LEFT)} />
      <Line d={GRID} weight="faint" i={2} />
      {PILLARS.map(({ key, x, foot, top }) => (
        <g key={key}>
          <polygon
            className="pg-pr-side-l"
            points={pts(
              [x - HALF, top],
              [x, top + HALF / 2],
              [x, foot + HALF / 2],
              [x - HALF, foot],
            )}
          />
          <polygon
            className="pg-pr-side-r"
            points={pts(
              [x, top + HALF / 2],
              [x + HALF, top],
              [x + HALF, foot],
              [x, foot + HALF / 2],
            )}
          />
          <polygon
            className="pg-pr-cap"
            points={pts([x, top - HALF / 2], [x + HALF, top], [x, top + HALF / 2], [x - HALF, top])}
          />
        </g>
      ))}
      <Line d={ROUTE.slice(0, ROUTE.lastIndexOf(" L "))} weight="strong" dotted i={8} />
      <Line d={OUT} weight="mid" i={6} />
      <Pulse d={OUT} dur={8} begin={2} />
      <Agent />
    </Figure>
  );
}
