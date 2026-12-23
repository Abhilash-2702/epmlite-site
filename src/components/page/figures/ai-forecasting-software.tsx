import "@/styles/pages/automation.css";
import { Dot, FigLabel, Figure, Line, Pulse, Ring } from "../figure";

// /ai-forecasting-software: the bake-off. One history on the left. Fifteen
// algorithms go on from its end across the holdout window, whose real values
// (the dots) they never saw. What really happened is white, what a model says is
// blue. On the right the scoreboard: how far each one missed. The one that followed
// the dots has no miss, and its line is the one that leaves.
const H = 350;
const W = 480;
const HISTORY = 14; // months known to the models
const HOLDOUT = 8; // months held back
const STEP = 15.6;
const X0 = 2;
const ALGORITHMS = 15;
const WINNER = 6; // its place on the board, counted from the top
const ROW = 17.9;
const BOARD = 377;
const MISS = 72; // the longest miss
const EDGE = 479; // where the winning line turns down

const r1 = (v: number) => Math.round(v * 10) / 10;
const px = (t: number) => r1(X0 + t * STEP);
const season = (t: number) => Math.sin((t / 12) * Math.PI * 2 + 0.9);
const NOISE = [
  0.1, -0.5, 0.3, 0.6, -0.2, -0.6, 0.2, 0.5, -0.4, 0.1, 0.4, -0.3, -0.1, 0, 0.35, -0.3, 0.25, -0.2,
  0.3, -0.25, 0.2, 0,
];
const actual = (t: number) => r1(143 + 1.43 * (40 - 2.9 * t - 17 * season(t) + 3.4 * NOISE[t]));

const T0 = HISTORY - 1;
const T1 = T0 + HOLDOUT;
const START = actual(T0);
const END = actual(T1);
const TOP = END - ROW * WINNER - 12;
const BOTTOM = END + ROW * (ALGORITHMS - 1 - WINNER) + 12;
const holdout = Array.from({ length: HOLDOUT }, (_, k) => T0 + 1 + k);

const history = Array.from(
  { length: HISTORY },
  (_, t) => `${t ? "L" : "M"} ${px(t)} ${actual(t)}`,
).join(" ");

/** A losing algorithm: ends in row `k`, catches a different share of the season on the way. */
function candidate(k: number) {
  const end = END + (k - WINNER) * ROW;
  const share = ((k * 7) % 5) / 4;
  const bend = (((k * 5) % 7) - 3) * 0.16;
  const d = holdout.map((t) => {
    const u = (t - T0) / HOLDOUT;
    const base = START + (end - START) * (u + bend * u * (1 - u) * 2);
    const flat = season(T0) + (season(T1) - season(T0)) * u;
    return `L ${px(t)} ${r1(base - 19.4 * share * (season(t) - flat))}`;
  });
  return `M ${px(T0)} ${START} ${d.join(" ")}`;
}

const OFF = [2, -2, 1.5, -1.5, 1.5, -1.5, 1.5, 0];
const best = `M ${px(T0)} ${START} ${holdout
  .map((t, k) => `L ${px(t)} ${r1(actual(t) + OFF[k])}`)
  .join(" ")}`;
const OUT =
  `H ${EDGE - 28} Q ${EDGE} ${END} ${EDGE} ${END + 28} V ${H - 28}` +
  ` Q ${EDGE} ${H} ${EDGE - 28} ${H} H 0`;

export function ForecastingFigure() {
  return (
    <Figure
      h={H}
      labels={
        <>
          <FigLabel x={(px(T0) + px(T1)) / 2} y={BOTTOM + 9} align="middle" i={8}>
            holdout window
          </FigLabel>
          <FigLabel x={W} y={TOP - 24} align="end" i={14}>
            15 algorithms
          </FigLabel>
        </>
      }
    >
      <rect
        x={px(T0)}
        y={TOP}
        width={px(T1) - px(T0)}
        height={BOTTOM - TOP}
        className="pg-fc-window"
      />
      <Line
        d={`M ${px(T0)} ${TOP} V ${BOTTOM} M ${px(T1)} ${TOP} V ${BOTTOM}`}
        dashed
        weight="soft"
        i={6}
      />
      <g className="pg-fc-actual">
        <Line d={history} weight="strong" />
      </g>
      {Array.from({ length: ALGORITHMS }, (_, k) => {
        if (k === WINNER) return null;
        const y = r1(END + (k - WINNER) * ROW);
        const miss = Math.abs(k - WINNER) / (ALGORITHMS - 1 - WINNER);
        return (
          <g key={k}>
            <Line d={candidate(k)} weight="faint" i={8 + k / 2} />
            <g className="pg-fc-miss">
              <Line d={`M ${BOARD} ${y} H ${r1(BOARD + 9 + miss * (MISS - 9))}`} i={16 + k / 2} />
            </g>
          </g>
        );
      })}
      <Line d={best} weight="strong" i={18} />
      <Line d={`M ${px(T1)} ${END} ${OUT}`} weight="strong" i={24} />
      <g className="pg-fc-actual">
        {holdout.map((t, k) => (
          <Dot key={t} x={px(t)} y={actual(t)} r={3} i={9 + k} />
        ))}
      </g>
      <Pulse d={`${history} ${best.replace("M", "L")} ${OUT}`} dur={11} begin={1} />
      <Pulse d={`${history} ${best.replace("M", "L")} ${OUT}`} dur={11} begin={6.5} />
      <Ring x={BOARD + 6} y={END} r={5.5} i={26} />
    </Figure>
  );
}
