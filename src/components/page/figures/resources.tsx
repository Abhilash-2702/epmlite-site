import { Dot, FigLabel, Figure, Line, Pulse, Ring, Sheet } from "../figure";
import { range, ticksX } from "./shapes";

// /resources: a pack of four sheets, "ready to drop your trial balance into".
// The line is the trial balance. It drops past the pack and feeds every sheet.
// Each sheet shows its name and, under it, its own signature on the strip that
// stays visible: twelve periods, cash to an ending balance, months of runway,
// budget against actual.
const W = 270;
const H = 132;
const S = [
  { x: 236, y: 44, label: "Variance" },
  { x: 192, y: 122, label: "Runway" },
  { x: 148, y: 200, label: "Cash Flow" },
  { x: 104, y: 278, label: "P&L" },
];

function Signature({ k, x, y }: { k: number; x: number; y: number }) {
  // The strip is 78 high and the name needs up to 36 of it on a small phone.
  const a = x + 16;
  const b = y + 67;
  const end = x + W - 16;
  const months = range(12, a, 20.5);
  if (k === 3)
    return (
      <>
        {/* P&L: twelve periods, line by line, over a total */}
        <Line
          d={[0, 14, 28].map((v) => months.map((m) => `M${m} ${b - 18 + v}h12`).join("")).join("")}
          weight="soft"
          i={5}
        />
        <Line d={`M${a} ${b + 24}H${end}`} weight="soft" i={5} />
        <Line d={months.map((m) => `M${m} ${b + 38}h12`).join("")} weight="strong" i={6} />
      </>
    );
  if (k === 2)
    return (
      <>
        {/* Cash Flow: steps to one ending balance */}
        <Line d={`M${a} ${b}h42v-14h44v-10h42v18h44v-12h52`} weight="mid" i={10} />
        <Dot x={end - 14} y={b - 18} r={4} i={13} />
      </>
    );
  if (k === 1)
    return (
      <>
        {/* Runway: cash falling to zero, month by month */}
        <Line d={`M${a} ${b}H${end}${ticksX(months, b - 5, b)}`} weight="soft" i={14} />
        <Line d={`M${a} ${b - 27}L${months[9]} ${b}`} weight="mid" i={15} />
        <Dot x={months[9]} y={b} r={4} i={17} />
      </>
    );
  return (
    <>
      {/* Variance: budget against actual, side by side */}
      <Line d={ticksX(range(6, a + 10, 42), b - 18, b)} weight="soft" i={18} />
      <Line
        d={[-12, -22, -15, -23, -10, -20].map((v, n) => `M${a + 18 + n * 42} ${b}v${v}`).join("")}
        weight="strong"
        i={19}
      />
      <Line d={`M${a} ${b}H${end}`} weight="soft" i={18} />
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
            <FigLabel key={s.label} x={s.x + 16} y={s.y + 12} i={6 + (3 - k) * 4}>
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
