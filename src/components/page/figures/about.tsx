import "@/styles/pages/company.css";
import { Dot, FigLabel, Figure, Line, Pulse, Ring } from "../figure";

// /about: "The tools we evaluated each fixed one thing and broke two others.
// Nothing on the market did all three. So we built it."
// Three lines that hold at one place and break at two, and a fourth that is
// whole: it turns down, passes the three things that were wanted, and leaves.
// The places on the tools' lines have no names, because the page does not say
// which tool fixed what. Those on ours carry the names the text above gives them.
const TOOLS = [
  { name: "Excel", y: 28 },
  { name: "Anaplan", y: 66 },
  { name: "Adaptive", y: 104 },
];
const PLACES = [266, 358, 450];
const GAP = 13;
// The names end here, so each stands right at its line however small the figure gets.
const NAME_END = 194;
const WANTED = [
  { y: 262, what: ["the close"] },
  { y: 342, what: ["the variance pack"] },
  { y: 422, what: ["an AI agent that read", "AND wrote the cube safely"] },
];
const OURS = "M510 180H112Q84 180 84 208V490Q84 520 54 520H0";

function Tool({ y, holds, i }: { y: number; holds: number; i: number }) {
  // The line runs from its name to the right and stops short of every place it does not pass.
  const parts: [number, number][] = [];
  let x = NAME_END + 14;
  PLACES.forEach((p, k) => {
    if (k === holds) return;
    parts.push([x, p - GAP]);
    x = p + GAP;
  });
  parts.push([x, 510]);
  return (
    <g>
      {parts.map(([a, b], k) => (
        <Line key={k} d={`M${a} ${y}H${b}`} weight="mid" i={i + k * 2} />
      ))}
      {PLACES.map((p, k) =>
        k === holds ? (
          <Dot key={k} x={p} y={y} r={5} i={i + 1 + k * 2} />
        ) : (
          <Line
            key={k}
            d={`M${p - GAP} ${y - 9}v18M${p + GAP} ${y - 9}v18`}
            weight="alarm"
            i={i + 1 + k * 2}
          />
        ),
      )}
    </g>
  );
}

export function AboutFigure() {
  return (
    <Figure
      w={520}
      h={520}
      className="pg-fig-level pg-fig-about"
      labels={
        <>
          {TOOLS.map((t, k) => (
            <FigLabel key={t.name} x={NAME_END} y={t.y} align="end" i={k * 2}>
              {t.name}
            </FigLabel>
          ))}
          {WANTED.map((w, k) => (
            <FigLabel key={w.y} x={112} y={w.y} tone="accent" i={19 + k * 4}>
              {w.what[0]}
              {w.what[1] ? <br /> : null}
              {w.what[1]}
            </FigLabel>
          ))}
        </>
      }
    >
      {TOOLS.map((t, k) => (
        <Tool key={t.name} y={t.y} holds={k} i={2 + k * 2} />
      ))}
      <Line d={OURS} weight="strong" i={12} />
      {WANTED.map((w, k) => (
        <g key={w.y}>
          <Ring x={84} y={w.y} r={7} i={18 + k * 4} />
          <Dot x={84} y={w.y} r={3} i={18 + k * 4} />
        </g>
      ))}
      <Pulse d={OURS} dur={9} begin={1} />
      <Pulse d={OURS} dur={9} begin={5.5} />
    </Figure>
  );
}
