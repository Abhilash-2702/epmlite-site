import "@/styles/pages/compare.css";
import { Dot, FigLabel, Figure, Line, Pulse, Ring } from "../figure";

// /vs/excel: "one bad =SUM() ruins the variance pack". Five cells feed one formula,
// and every cell that depends on it goes with it. Under the sheet the same on the
// line of NashOS: five go into the cube, and five come out. Nothing in the sheet
// moves: it is broken.
const H = 416;
const ROW = 38;
const col = (c: number) => 24 + 55 * c;
const row = (r: number) => 32 + ROW * r;
const mid = (c: number, r: number) => [col(c) + 27.5, row(r) + ROW / 2] as const;
const SUM = row(3) + ROW / 2;
const N = 352;
const HUB = 79;
const CUBE = col(4);
/** Five on each side of the cube, at the same distance. */
const FIVE = [45, 69, 93, 117, 141];
const OUT = `H 52 Q 24 ${N} 24 ${N + 28} V ${H - 24} Q 24 ${H} 0 ${H}`;
const FEEDS = [mid(1, 1), mid(1, 2), mid(2, 4), mid(1, 5), mid(2, 6)];
const GONE = [
  [6, 1],
  [7, 2],
  [6, 3],
  [7, 5],
  [6, 6],
];

export function ExcelFigure() {
  return (
    <Figure
      h={H}
      className="pg-vf"
      labels={
        <>
          <FigLabel x={col(4)} y={SUM} align="middle" tone="alarm" i={12}>
            =SUM()
          </FigLabel>
          <FigLabel x={HUB} y={N - 12} i={6}>
            NashOS
          </FigLabel>
        </>
      }
    >
      <Line d="M 40 20 V 12 H 480 V 278 H 472" weight="faint" />
      <Line d="M 32 26 V 22 H 472 V 288 H 464" weight="faint" />
      {Array.from({ length: 9 }, (_, c) => (
        <Line
          key={c}
          d={`M ${col(c)} 32 V 298`}
          weight={c < 2 || c === 8 ? "soft" : "faint"}
          i={c}
        />
      ))}
      {Array.from({ length: 8 }, (_, r) => (
        <Line
          key={r}
          d={`M 24 ${row(r)} H 464`}
          weight={r < 2 || r === 7 ? "soft" : "faint"}
          i={r}
        />
      ))}
      {FEEDS.map(([x, y], i) => (
        <g key={i}>
          <Line d={`M ${x} ${y} L ${col(3)} ${SUM}`} weight="mid" i={6 + i} />
          <Dot x={x} y={y} r={3} i={6 + i} />
        </g>
      ))}
      {GONE.map(([c, r], i) => {
        const [x, y] = mid(c, r);
        return (
          <g key={i}>
            <rect
              className="pg-vf-gone pg-l-fade"
              style={{ animationDelay: `${1.1 + i * 0.12}s` }}
              x={col(c)}
              y={row(r)}
              width={55}
              height={ROW}
            />
            <Line d={`M ${col(5)} ${SUM} L ${x} ${y}`} weight="alarm" dashed i={18 + i * 2} />
            <Ring x={x} y={y} r={3.5} weight="alarm" i={18 + i * 2} />
          </g>
        );
      })}
      <rect
        className="pg-l pg-l-alarm pg-vf-sum pg-l-fade"
        style={{ animationDelay: "0.72s" }}
        x={col(3)}
        y={row(3)}
        width={110}
        height={ROW}
      />
      <Line d={`M ${HUB} ${N} H 480`} weight="strong" i={4} />
      {FIVE.map((dx, i) => (
        <g key={dx}>
          <Dot x={CUBE - dx} y={N} r={3} i={9 - i} />
          <Dot x={CUBE + dx} y={N} r={4.5} i={12 + i} />
        </g>
      ))}
      <g className="pg-l-fade" style={{ animationDelay: "0.6s" }}>
        <path
          className="pg-l pg-l-strong pg-vf-box"
          d={`M ${CUBE} ${N - 17} l 15 8.5 v 17 l -15 8.5 l -15 -8.5 v -17 z`}
        />
        <path
          className="pg-l pg-l-strong"
          d={`M ${CUBE - 15} ${N - 8.5} l 15 8.5 l 15 -8.5 M ${CUBE} ${N} v 17`}
        />
      </g>
      <Line d={`M ${HUB} ${N} ${OUT}`} weight="mid" i={14} />
      <Pulse d={`M ${HUB} ${N} H 480`} dur={11} stay />
      <Pulse d={`M ${HUB} ${N} H 480`} dur={11} begin={5.5} stay />
      <Pulse d={`M ${HUB} ${N} ${OUT}`} dur={11} begin={2} />
      <Ring x={HUB} y={N} i={4} />
    </Figure>
  );
}
