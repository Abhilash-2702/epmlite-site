import "@/styles/pages/inside.css";
import { Dot, FigLabel, Figure, Line, Pulse, Sheet } from "../figure";

// /inside-nash: "Six systems. One operating model." Six rows, one per system,
// and the same three threads through every one of them: one model, one set of
// dimensions, one audit trail. The three leave as one line.
const SYSTEMS = [
  "Decision System",
  "Continuous Planning",
  "Agentic Execution",
  "Audit & Control",
  "Data Foundation",
  "Integrations",
];
/** Where a thread runs and where it begins: its name stands right above. The middle one
    begins higher, so that the three names have room on a phone too. */
const THREADS = [
  { x: 270, label: "one model", from: 40, time: 7 },
  { x: 364, label: "one set of dimensions", from: 12, time: 8.3 },
  { x: 458, label: "one audit trail", from: 40, time: 9.6 },
];
const row = (i: number) => 50 + i * 48;
const ONE = THREADS[1].x;
const down = (x: number, from: number) => `M ${x} ${from} V 330 C ${x} 366 ${ONE} 348 ${ONE} 384`;
const OUT = `V 392 Q ${ONE} 420 ${ONE - 28} 420 L 0 420`;

export function InsideNashFigure() {
  return (
    <Figure
      w={520}
      h={420}
      className="pg-ins-fig"
      labels={
        <>
          {SYSTEMS.map((name, i) => (
            <FigLabel key={name} x={16} y={row(i) + 19} i={i + 2}>
              {name}
            </FigLabel>
          ))}
          {THREADS.map((t, i) => (
            <FigLabel key={t.label} x={t.x} y={t.from} align="middle" tone="accent" i={i * 2 + 8}>
              {t.label}
            </FigLabel>
          ))}
        </>
      }
    >
      {SYSTEMS.map((name, i) => (
        <Sheet key={name} x={0.5} y={row(i)} w={519} h={38} r={6} weight="mid" i={i} />
      ))}
      {THREADS.map(({ x, from }, i) => (
        <Line key={x} d={down(x, from)} weight="strong" i={i * 3 + 8} />
      ))}
      <Line d={`M ${ONE} 384 ${OUT}`} weight="mid" i={24} />
      {THREADS.map(({ x, from, time }, i) => (
        <Pulse key={x} d={`${down(x, from)} ${OUT}`} dur={time} begin={i * 3} />
      ))}
      {THREADS.map(({ x }, i) =>
        SYSTEMS.map((name, k) => (
          <Dot key={`${x}-${name}`} x={x} y={row(k) + 19} r={3} i={i * 3 + k + 9} />
        )),
      )}
    </Figure>
  );
}
