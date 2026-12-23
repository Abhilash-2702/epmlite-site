import { Dot, FigLabel, Figure, Line, Pulse, Ring, Sheet } from "../figure";
import { range } from "./shapes";

// /financial-close-software: the month-end close, run as a system. One line passes the five
// stations of a close run, and at each of them it takes the shape of the work: many sources
// become one line, two sides are matched, leaves roll up, a person looks, a report leaves.
const W = 480;
const H = 420;
const X = W / 2;
/** Where the stations stand, and the column of their names. */
const [COLLECT, RECONCILE, CALCULATE, REVIEW, REPORT] = range(5, 124, 60);
const NAMES = X + 46;

const SOURCES = range(9, 8, 58);
const fall = (x: number) =>
  x === X ? `M ${x} 20 V ${COLLECT}` : `M ${x} 20 V 32 C ${x} 90 ${X} 78 ${X} ${COLLECT}`;

/** One of the two sides that are reconciled: left (-1) or right (1). */
const SIDE = 20;
const side = (k: number) =>
  `V ${COLLECT + 14} C ${X} ${COLLECT + 30} ${X + k * SIDE} ${COLLECT + 22} ${X + k * SIDE} ${COLLECT + 38}` +
  ` V ${RECONCILE + 22} C ${X + k * SIDE} ${RECONCILE + 38} ${X} ${RECONCILE + 30} ${X} ${RECONCILE + 46}`;
const OUT = `V ${H - 24} Q ${X} ${H} ${X - 24} ${H} L 0 ${H}`;

export function CloseFigure() {
  return (
    <Figure
      w={W}
      h={H}
      labels={
        <>
          {["collect", "reconcile", "calculate", "review", "report"].map((name, i) => (
            <FigLabel key={name} x={NAMES} y={COLLECT + i * 60} level i={10 + i * 4}>
              {name}
            </FigLabel>
          ))}
          <FigLabel x={0} y={H - 56} size="big" tone="accent" i={30}>
            One run
          </FigLabel>
        </>
      }
    >
      {SOURCES.map((x, i) => (
        <g key={x}>
          <Dot x={x} y={20} r={2.5} weight="mid" i={i} />
          <Line d={fall(x)} weight={x === X ? "strong" : "soft"} i={i} />
        </g>
      ))}

      {[-1, 1].map((k) => (
        <Line key={k} d={`M ${X} ${COLLECT} ${side(k)}`} weight="strong" i={11} />
      ))}
      {range(5, RECONCILE - 22, 11).map((y, i) => (
        <g key={y}>
          <Line d={`M ${X - SIDE} ${y} H ${X + SIDE}`} weight="mid" i={13 + i} />
          <Dot x={X - SIDE} y={y} r={2.2} i={13 + i} />
          <Dot x={X + SIDE} y={y} r={2.2} i={13 + i} />
        </g>
      ))}

      <Line
        d={`M ${X} ${RECONCILE + 46} V ${REVIEW - 14} M ${X} ${REVIEW + 14} V ${REPORT - 22} M ${X} ${REPORT + 22} ${OUT}`}
        weight="strong"
        i={18}
      />
      {[-21, 7].map((dy) => (
        <Line
          key={dy}
          d={`M ${X - 100} ${CALCULATE + dy} H ${X - 68} V ${CALCULATE + dy + 14} H ${X - 100}`}
          weight="mid"
          i={18}
        />
      ))}
      <Line
        d={`M ${X - 68} ${CALCULATE - 14} H ${X - 36} V ${CALCULATE + 14} H ${X - 68} M ${X - 36} ${CALCULATE} H ${X}`}
        weight="mid"
        i={20}
      />

      <Pulse d={`${fall(SOURCES[1])} ${side(-1)} ${OUT}`} dur={9} begin={1} />
      <Pulse d={`${fall(SOURCES[5])} ${side(1)} ${OUT}`} dur={10} begin={5} />
      <Pulse d={`${fall(SOURCES[7])} ${side(-1)} ${OUT}`} dur={11} begin={9} />

      <Dot x={X} y={COLLECT} r={5} i={10} />
      <Dot x={X} y={CALCULATE} r={5} i={22} />
      <Ring x={X} y={REVIEW} r={14} i={24} />
      <Sheet x={X - 27} y={REPORT - 22} w={54} h={44} r={4} weight="strong" i={26} />
      <Line
        d={`M ${X - 16} ${REPORT - 10} h 20 M ${X - 16} ${REPORT} h 32 M ${X - 16} ${REPORT + 10} h 26`}
        weight="mid"
        i={27}
      />
    </Figure>
  );
}
