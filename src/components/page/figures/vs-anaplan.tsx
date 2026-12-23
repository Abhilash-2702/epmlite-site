import "@/styles/pages/compare.css";
import { Dot, FigLabel, Figure, Line, Pulse, Ring } from "../figure";

// /vs/anaplan: "Hours" against "6–9 months", both on one scale of months, so the
// distance between them is the message. Anaplan's line is dashed while it is being
// built, shaded where it may arrive, and works only after that. The line of NashOS
// works from the start, and it is the one that runs on down the page.
const H = 440;
const X0 = 24;
const month = (m: number) => Math.round((X0 + 45.6 * m) * 10) / 10;
const A = 128;
const N = 348;
/** Marks under a line, 8 apart: the line is working. */
const working = (y: number, n: number, from: number) =>
  Array.from({ length: n }, (_, i) => `M ${from + 8 * i} ${y + 7} V ${y + 21}`).join("");
const OUT = `V ${H - 24} Q ${X0} ${H} 0 ${H}`;

export function AnaplanFigure() {
  return (
    <Figure
      h={H}
      className="pg-vf"
      labels={
        <>
          <FigLabel x={X0} y={84}>
            Anaplan
          </FigLabel>
          <FigLabel x={480} y={86} size="big" align="end" i={14}>
            6–9 months
          </FigLabel>
          <FigLabel x={X0} y={262} i={2}>
            NashOS
          </FigLabel>
          <FigLabel x={X0} y={325} size="big" tone="accent" i={4}>
            Hours
          </FigLabel>
        </>
      }
    >
      {Array.from({ length: 10 }, (_, m) => (
        <Line
          key={m}
          d={`M ${month(m)} 102 V 390`}
          weight={m === 6 || m === 9 ? "soft" : "faint"}
          i={m}
        />
      ))}
      <rect
        className="pg-vf-tint pg-l-fade"
        x={month(6)}
        y={A - 7}
        width={month(9) - month(6)}
        height={14}
      />
      <Line d={`M ${X0} ${A} H ${month(9)}`} weight="mid" dashed i={2} />
      <Line d={`M ${month(9)} ${A} H 480`} weight="mid" i={18} />
      <Line d={working(A, 6, 440)} weight="soft" i={20} />
      <Ring x={X0} y={A} r={4} weight="mid" />
      <Ring x={month(6)} y={A} r={4} weight="mid" i={12} />
      <Ring x={month(9)} y={A} r={4} weight="mid" i={16} />

      <Line d={working(N, 56, 32)} weight="soft" i={8} />
      <Line d={`M ${X0} ${N} H 480`} weight="strong" i={2} />
      {Array.from({ length: 9 }, (_, i) => (
        <Dot key={i} x={month(i + 1)} y={N} i={4 + i} />
      ))}
      <Line d={`M ${X0} ${N} ${OUT}`} weight="mid" i={10} />
      <Pulse d={`M ${X0} ${A} H ${month(6)}`} dur={18} stay />
      <Pulse d={`M ${X0} ${N} H 480`} dur={9} stay />
      <Pulse d={`M ${X0} ${N} H 480`} dur={9} begin={4.5} stay />
      <Pulse d={`M ${X0} ${N} ${OUT}`} dur={9} begin={2} />
      <Ring x={X0} y={N} r={6} />
    </Figure>
  );
}
