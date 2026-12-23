import { Dot, FigLabel, Figure, Line, Pulse, Ring, Sheet } from "../figure";
import { range, ticksX } from "./shapes";

// /resources: a pack of four sheets, "ready to drop your trial balance into".
// The line is the trial balance. It drops through the pack and leaves from the
// front sheet. Each sheet shows its own signature on the strip that stays
// visible: twelve periods, cash to an ending balance, months of runway, budget
// against actual.
const W = 270;
const H = 132;
const S = [
  { x: 236, y: 44, label: "Variance" },
  { x: 192, y: 122, label: "Runway" },
  { x: 148, y: 200, label: "Cash Flow" },
  { x: 104, y: 278, label: "P&L" },
];

function Signature({ k, x, y }: { k: number; x: number; y: number }) {
  // The strip to draw in: right part of the sheet, 78 high.
  const a = x + 122;
  const b = y + 60;
  if (k === 3)
    return (
      <>
        {/* P&L: twelve periods */}
        <Line d={ticksX(range(12, a, 12), b - 26, b)} weight="mid" i={6} />
        <Line d={`M${a - 6} ${b}H${a + 138}`} weight="soft" i={5} />
        <Line
          d={`M${x + 16} ${b + 26}H${a + 138}M${x + 16} ${b + 44}H${a + 138}`}
          weight="faint"
          i={5}
        />
      </>
    );
  if (k === 2)
    return (
      <>
        {/* Cash Flow: steps to one ending balance */}
        <Line d={`M${a - 6} ${b - 4}h22v-14h24v22h26v-30h24v12h28`} weight="mid" i={10} />
        <Dot x={a + 118} y={b - 14} r={4} i={13} />
      </>
    );
  if (k === 1)
    return (
      <>
        {/* Runway: cash falling to zero, month by month */}
        <Line
          d={`M${a - 6} ${b}H${a + 138}${ticksX(range(12, a, 12), b, b + 5)}`}
          weight="soft"
          i={14}
        />
        <Line d={`M${a - 6} ${b - 32}L${a + 96} ${b}`} weight="mid" i={15} />
        <Dot x={a + 96} y={b} r={3.5} i={17} />
      </>
    );
  return (
    <>
      {/* Variance: budget against actual, side by side */}
      <Line d={ticksX(range(6, a, 24), b - 28, b)} weight="soft" i={18} />
      <Line
        d={[-20, -31, -24, -34, -18, -29].map((v, n) => `M${a + 7 + n * 24} ${b}v${v}`).join("")}
        weight="strong"
        i={19}
      />
      <Line d={`M${a - 6} ${b}H${a + 138}`} weight="soft" i={18} />
    </>
  );
}

export function ResourcesFigure() {
  const drop = "M84 0V390Q84 420 54 420H0";
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          <FigLabel x={102} y={8} tone="accent">
            trial balance
          </FigLabel>
          {S.map((s, k) => (
            <FigLabel key={s.label} x={s.x + 16} y={s.y + 14} i={6 + (3 - k) * 4}>
              {s.label}
            </FigLabel>
          ))}
        </>
      }
    >
      {S.map((s, k) => (
        <g key={s.label}>
          <Sheet x={s.x} y={s.y} w={W} h={H} weight={k === 3 ? "strong" : "mid"} i={18 - k * 4} />
          <Signature k={k} x={s.x} y={s.y} />
        </g>
      ))}
      <Line d={drop} weight="strong" i={0} />
      {S.map((s, k) => (
        <g key={s.y}>
          <Line d={`M84 ${s.y + 21}H${s.x}`} weight="mid" i={5 + k * 4} />
          <Ring x={84} y={s.y + 21} r={4.5} i={4 + k * 4} />
        </g>
      ))}
      <Pulse d={drop} dur={7} begin={1} />
      <Pulse d={drop} dur={7} begin={4.5} />
    </Figure>
  );
}
