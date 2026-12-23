import { Dot, FigLabel, Figure, Line, Pulse, Ring } from "../figure";
import { OUT } from "./shapes";

// /about: "The tools we evaluated each fixed one thing and broke two others.
// Nothing on the market did all three. So we built it."
// Three levels to pass. Each of the three tools passes one and breaks at two;
// the fourth line passes all three and leaves. The tools are labelled as a
// group: the page does not say which one fixed what, so neither may the figure.
const LEVEL = [116, 212, 308];
const TOOLS = [250, 345, 440];
const GAP = 15;

function Tool({ x, holds, i }: { x: number; holds: number; i: number }) {
  // The line runs from the top and stops short of every level it does not pass.
  const parts: [number, number][] = [];
  let y = 54;
  LEVEL.forEach((l, k) => {
    if (k === holds) return;
    parts.push([y, l - GAP]);
    y = l + GAP;
  });
  parts.push([y, 366]);
  return (
    <g>
      {parts.map(([a, b], k) => (
        <Line
          key={k}
          d={`M${x} ${a}V${b}`}
          weight={k === parts.length - 1 ? "faint" : "mid"}
          i={i + k * 3}
        />
      ))}
      {LEVEL.map((l, k) =>
        k === holds ? (
          <Dot key={k} x={x} y={l} r={4.5} i={i + 2 + k * 3} />
        ) : (
          <Line
            key={k}
            d={`M${x - 10} ${l - GAP}h20M${x - 10} ${l + GAP}h20`}
            weight="alarm"
            i={i + 2 + k * 3}
          />
        ),
      )}
    </g>
  );
}

export function AboutFigure() {
  const ours = "M84 30V388";
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          <FigLabel x={345} y={18} align="middle">
            Excel, Anaplan, Adaptive
          </FigLabel>
          <FigLabel x={106} y={350} tone="accent" i={26}>
            all three
          </FigLabel>
        </>
      }
    >
      {LEVEL.map((y, k) => (
        <Line key={y} d={`M40 ${y}H484`} weight="faint" i={k * 2} />
      ))}
      {TOOLS.map((x, k) => (
        <Tool key={x} x={x} holds={k} i={4 + k * 2} />
      ))}
      <Line d={`${ours}${OUT}`} weight="strong" i={14} />
      {LEVEL.map((y, k) => (
        <Ring key={y} x={84} y={y} r={7} i={18 + k * 3} />
      ))}
      {LEVEL.map((y, k) => (
        <Dot key={y} x={84} y={y} r={3} i={18 + k * 3} />
      ))}
      <Pulse d={`M84 30${OUT}`} dur={7} begin={1} />
      <Pulse d={`M84 30${OUT}`} dur={7} begin={4.5} />
    </Figure>
  );
}
