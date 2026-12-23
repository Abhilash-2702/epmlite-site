import "@/styles/pages/leaders.css";
import { Beat, Dot, FigLabel, Figure, Line, Ring, Sheet } from "../figure";

// /for-leaders: "Same system, three lenses". One unbroken line runs through three
// frames and shows something else in each: the entries behind every step of it
// (CFO), the ways it can go on (FP&A), the point where it reaches zero (Founder).
const H = 398;
const W = 138;
const TOP = 34;
const TALL = 294;
const X = [42, 192, 342];
const Y = 156; // the height at which the line passes from frame to frame
const BASE = 276;

const LENSES = [
  ["CFO", "Control +", "Audit"],
  ["FP&A", "Continuous", "Planning"],
  ["Founder", "Real-time", "clarity"],
];

// CFO: five steps, each standing on its own entry.
const STEPS = [25, 45, 66, 87, 108].map((x) => X[0] + x);
const LEVELS = [118, 182, 84, 135, Y];
const stairs = STEPS.map((x, i) => `H ${x} V ${LEVELS[i]}`).join(" ");

// FP&A: six other futures around the one that goes on.
const SPLIT = X[1] + 28;
const ENDS = X[1] + 125;
const FUTURES = [-99, -66, -33, 33, 66, 99];

// Founder: how long it lasts.
const FROM = X[2] + 17;
const ZERO = X[2] + 115;

const LINE =
  `M 0 ${H} H 2 Q 26 ${H} 26 ${H - 24} V ${Y + 18} Q 26 ${Y} 44 ${Y} ${stairs} ` +
  `H ${FROM} C ${FROM + 28} ${Y} ${ZERO - 38} ${BASE - 32} ${ZERO} ${BASE}`;

export function LeadersFigure() {
  return (
    <Figure
      h={H}
      className="pg-ld-fig"
      labels={LENSES.map(([role, a, b], i) => (
        <span key={role}>
          <FigLabel x={X[i]} y={4} tone="accent" i={i * 6}>
            {role}
          </FigLabel>
          <FigLabel x={X[i]} y={TOP + TALL + 11} i={i * 6 + 3}>
            {a}
            <br />
            {b}
          </FigLabel>
        </span>
      ))}
    >
      {X.map((x, i) => (
        <Sheet key={x} x={x} y={TOP} w={W} h={TALL} r={8} i={i * 6} />
      ))}

      <Line d={`M ${X[0] + 11} ${BASE} H ${X[0] + W - 11}`} weight="faint" i={3} />
      {STEPS.map((x, i) => (
        <g key={x}>
          <Line
            d={`M ${x} ${Math.max(LEVELS[i], LEVELS[i - 1] ?? Y)} V ${BASE}`}
            weight="faint"
            i={4 + i}
          />
          <rect
            className="pg-d pg-d-strong pg-l-fade"
            x={x - 3}
            y={BASE - 3}
            width={6}
            height={6}
          />
        </g>
      ))}

      {FUTURES.map((d, i) => (
        <g key={d}>
          <Line
            d={`M ${SPLIT} ${Y} C ${SPLIT + 44} ${Y} ${SPLIT + 34} ${Y + d} ${ENDS - 21} ${Y + d} H ${ENDS}`}
            i={10 + i}
          />
          <Dot x={ENDS} y={Y + d} r={2.3} weight="soft" i={14 + i} />
        </g>
      ))}

      <Line d={`M ${X[2] + 11} ${BASE} H ${X[2] + W - 11}`} weight="faint" i={16} />
      <Line
        d={`M ${FROM} ${BASE + 17} H ${ZERO} M ${FROM} ${BASE + 12} V ${BASE + 22} M ${ZERO} ${BASE + 12} V ${BASE + 22}`}
        weight="mid"
        i={22}
      />

      <Line d={LINE} weight="strong" i={2} />
      <Beat d={LINE} at={[1, 5.8]} r={3} />
      <Ring x={SPLIT} y={Y} r={4.5} i={10} />
      <Dot x={ENDS} y={Y} r={3} i={14} />
      <Ring x={ZERO} y={BASE} i={20} />
    </Figure>
  );
}
