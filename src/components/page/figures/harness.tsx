import { Beat, Dot, FigLabel, Figure, Line, Ring } from "../figure";

// /pricing: one entity, then many. One line, three lines, nine lines, and every
// one of them starts in the first. Read from left to right it is the rollout the
// page sells: a pilot on a single entity, then Operate, then Enterprise.
const H = 420;
const STEP = 46;
const R = 14;
const PILOT = 92;
const OPERATE = 270;
const ENTERPRISE = 506;
const FIRST = 158;
const SECOND = 338;
const LOOP = 7;

const row = (k: number) => H - k * STEP;
/** A square turn: along `from` to the riser at x, up to `to`, on to `end`. */
const climb = (start: number, x: number, from: number, to: number, end: number) =>
  `M ${start} ${from} H ${x - R} q ${R} 0 ${R} ${-R} V ${to + R} q 0 ${-R} ${R} ${-R} H ${end}`;

const THREE = [0, 3, 6];
const NINE = THREE.flatMap((k) => [0, 1, 2].map((m) => [k, k + m] as const));

export function HarnessFigure({
  first,
  stages,
}: {
  first: string;
  stages: [string, string, string];
}) {
  return (
    <Figure
      w={520}
      h={H}
      labels={
        <>
          <FigLabel x={PILOT} y={H - 38} align="middle" i={4}>
            {first}
          </FigLabel>
          <FigLabel x={PILOT} y={H + 15} align="middle" tone="accent" i={4}>
            {stages[0]}
          </FigLabel>
          <FigLabel x={OPERATE} y={H + 15} align="middle" tone="accent" i={12}>
            {stages[1]}
          </FigLabel>
          <FigLabel x={ENTERPRISE + 6} y={H + 15} align="end" tone="accent" i={20}>
            {stages[2]}
          </FigLabel>
        </>
      }
    >
      <Line d={`M 0 ${H} H ${ENTERPRISE}`} weight="strong" i={0} />
      {[3, 6].map((k) => (
        <Line
          key={k}
          d={climb(FIRST - R, FIRST, H, row(k), ENTERPRISE)}
          weight="mid"
          i={6 + k / 3}
        />
      ))}
      {NINE.filter(([a, b]) => a !== b).map(([a, b]) => (
        <Line key={b} d={climb(SECOND - R, SECOND, row(a), row(b), ENTERPRISE)} i={13 + b * 0.6} />
      ))}

      <Beat d={`M 0 ${H} H ${PILOT}`} dur={LOOP} at={[1.6, 2.4]} />
      {THREE.map((k) => (
        <Beat
          key={k}
          d={k ? climb(PILOT, FIRST, H, row(k), OPERATE) : `M ${PILOT} ${H} H ${OPERATE}`}
          dur={LOOP}
          at={[2.8, 3.9]}
        />
      ))}
      {NINE.map(([a, b]) => (
        <Beat
          key={b}
          d={
            a === b
              ? `M ${OPERATE} ${row(a)} H ${ENTERPRISE}`
              : climb(OPERATE, SECOND, row(a), row(b), ENTERPRISE)
          }
          dur={LOOP}
          at={[4.3, 5.5]}
        />
      ))}

      <Ring x={PILOT} y={H} r={6} i={4} />
      {THREE.map((k) => (
        <Dot key={k} x={OPERATE} y={row(k)} r={4.5} i={12} />
      ))}
      {NINE.map(([, b]) => (
        <Dot key={b} x={ENTERPRISE} y={row(b)} r={3.5} i={20} />
      ))}
    </Figure>
  );
}
