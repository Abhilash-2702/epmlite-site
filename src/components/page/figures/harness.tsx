import { Beat, Dot, FigLabel, Figure, Line, Ring } from "../figure";

// /pricing: "Pilot on your own numbers. Scale with confidence." Your numbers stand on
// the line, and the line takes them into the pilot. From there it goes on as three
// lines, then nine, and every one of them starts in the first.
const H = 420;
const STEP = 46;
const R = 14;
const PILOT = 78;
const OPERATE = 270;
const ENTERPRISE = 506;
const FIRST = 158;
const SECOND = 338;
/** Your numbers: how high each one stands, 8 apart. */
const NUMBERS = [12, 20, 15, 26, 18, 30, 23];

const row = (k: number) => H - k * STEP;
/** A square turn: along `from` to the riser at x, up to `to`, on to `end`. */
const climb = (start: number, x: number, from: number, to: number, end: number) =>
  `M ${start} ${from} H ${x - R} q ${R} 0 ${R} ${-R} V ${to + R} q 0 ${-R} ${R} ${-R} H ${end}`;

const THREE = [0, 3, 6];
const NINE = THREE.flatMap((k) => [0, 1, 2].map((m) => [k, k + m] as const));

export function HarnessFigure({
  start,
  stages,
}: {
  /** What the pilot starts from, in two lines: it has to fit before the first turn at 320 px. */
  start: [string, string];
  stages: [string, string, string];
}) {
  return (
    <Figure
      w={520}
      h={H}
      labels={
        <>
          <FigLabel x={6} y={H - 66} level i={2}>
            {start[0]}
            <br />
            {start[1]}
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
      {NUMBERS.map((n, k) => (
        <Line key={k} d={`M ${6 + k * 8} ${H} v ${-n}`} weight="strong" i={1 + k * 0.4} />
      ))}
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

      <Beat d={`M 0 ${H} H ${PILOT}`} at={[0.9, 1.5]} />
      {THREE.map((k) => (
        <Beat
          key={k}
          d={k ? climb(PILOT, FIRST, H, row(k), OPERATE) : `M ${PILOT} ${H} H ${OPERATE}`}
          at={[1.7, 2.7]}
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
          at={[2.9, 4.2]}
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
