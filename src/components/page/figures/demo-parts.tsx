import "@/styles/pages/act.css";
import type { ReactNode } from "react";
import { Beat, Dot, FigLabel, Figure, Line } from "../figure";

// /demo: four small drawings, one for each thing to try, each in the form its
// sentence describes; and the closing one, a trial balance that becomes three
// things in fifteen minutes. All of it is drawn with the band's tokens.

function Small({ children, labels }: { children: ReactNode; labels?: ReactNode }) {
  return (
    <Figure w={300} h={104} className="pg-small" labels={labels}>
      {children}
    </Figure>
  );
}

/** "Revenue, Gross Profit, EBITDA, Net Income with variance vs budget": bars against a budget mark. */
export function KpiFigure({ names }: { names: [string, string, string, string] }) {
  const bars = [
    [176, 158],
    [132, 142],
    [92, 74],
    [58, 66],
  ];
  return (
    <Small
      labels={names.map((n, i) => (
        <FigLabel key={n} x={0} y={7 + i * 25} i={i * 2}>
          {n}
        </FigLabel>
      ))}
    >
      {bars.map(([actual, budget], i) => (
        <g key={i}>
          <rect className="pg-fill" x={104} y={8 + i * 25} width={actual} height={11} rx={2} />
          <path className="pg-mark" d={`M ${104 + budget} ${3 + i * 25} v 21`} />
        </g>
      ))}
    </Small>
  );
}

/** "45 tools": forty-five marks on one line; a question lights the few it needs. */
export function ToolsFigure({ tools }: { tools: number }) {
  const x = (i: number) => Math.round((3 + (i * 294) / (tools - 1)) * 10) / 10;
  const used = [4, 13, 26, 37];
  return (
    <Small>
      <path className="pg-l pg-l-soft" d="M 0 82 H 300" />
      {Array.from({ length: tools }, (_, i) =>
        used.includes(i) ? (
          <g key={i}>
            <path className="pg-l pg-l-strong" d={`M ${x(i)} 82 V 32`} />
            <circle className="pg-d pg-d-strong" cx={x(i)} cy={28} r={4} />
          </g>
        ) : (
          <path key={i} className="pg-l pg-l-soft" d={`M ${x(i)} 82 V 62`} />
        ),
      )}
      <Beat d="M 0 82 H 300" at={[0.4, 3]} />
    </Small>
  );
}

/** "Drag the revenue / hiring sliders, see EBITDA + runway recompute": a knob, and what it added. */
export function KnobFigure({ results }: { results: [string, string] }) {
  const bars = [
    [104, 150],
    [88, 118],
  ];
  return (
    <Small
      labels={results.map((r, i) => (
        <FigLabel key={r} x={0} y={55 + i * 27} i={i * 2}>
          {r}
        </FigLabel>
      ))}
    >
      <path className="pg-l pg-l-soft" d="M 2 22 H 298" />
      <path className="pg-l pg-l-strong pg-thick" d="M 2 22 H 176" />
      <circle className="pg-knob" cx={176} cy={22} r={10} />
      {bars.map(([before, after], i) => (
        <g key={i}>
          <rect
            className="pg-fill pg-fill-soft"
            x={104}
            y={55 + i * 27}
            width={before}
            height={12}
            rx={2}
          />
          <rect
            className="pg-fill"
            x={104 + before}
            y={55 + i * 27}
            width={after - before}
            height={12}
            rx={2}
          />
        </g>
      ))}
    </Small>
  );
}

/** "Run 5 algorithms side-by-side on the same series": five ways on, one you trust. */
export function FiveFigure() {
  const ends = [10, 26, 40, 62, 84];
  return (
    <Small>
      <path className="pg-l pg-l-soft" d="M 112 4 V 100" />
      {ends.map((y) => (
        <path
          key={y}
          className={`pg-l ${y === 40 ? "pg-l-strong pg-thick" : "pg-l-soft"}`}
          d={`M 112 46 C 170 46 220 ${y} 288 ${y}`}
        />
      ))}
      <path className="pg-l pg-l-strong" d="M 0 74 L 22 66 L 44 71 L 66 56 L 88 61 L 112 46" />
      <circle className="pg-d pg-d-strong" cx={290} cy={40} r={5} />
    </Small>
  );
}

const START = 20;
const MINUTE = 20;
const MINUTES = 15;
const END = START + MINUTE * MINUTES;
const Y = 95;

/** One line in, a ruler of fifteen minutes, three lines out. */
export function FifteenFigure({
  from,
  after,
  results,
}: {
  from: string;
  after: string;
  results: [string, string, string];
}) {
  const ends = [28, Y, 162];
  const out = (y: number) => `M ${END} ${Y} C ${END + 34} ${Y} 366 ${y} 398 ${y}`;
  return (
    <Figure
      w={520}
      h={190}
      labels={
        <>
          <FigLabel x={0} y={Y + 24}>
            {from}
          </FigLabel>
          <FigLabel x={END} y={Y - 38} align="end" tone="accent" i={10}>
            {after}
          </FigLabel>
          {results.map((r, i) => (
            <FigLabel key={r} x={410} y={ends[i] - 7} i={14 + i}>
              {r}
            </FigLabel>
          ))}
        </>
      }
    >
      <Line d={`M 0 ${Y} H ${END}`} weight="strong" />
      {Array.from({ length: MINUTES }, (_, i) => {
        const x = START + MINUTE * (i + 1);
        const long = (i + 1) % 5 === 0;
        return (
          <path
            key={x}
            className={`pg-l ${long ? "pg-l-strong" : "pg-l-mid"} pg-l-fade`}
            d={`M ${x} ${Y - (long ? 12 : 6)} V ${Y + (long ? 12 : 6)}`}
          />
        );
      })}
      {ends.map((y, i) => (
        <g key={y}>
          <Line d={out(y)} weight="strong" i={12 + i} />
          <Dot x={398} y={y} r={4} i={14 + i} />
          <Beat d={out(y)} at={[3.2, 4]} />
        </g>
      ))}
      <Dot x={4} y={Y} r={5} />
      <Beat d={`M 0 ${Y} H ${END}`} at={[0.6, 3.1]} />
    </Figure>
  );
}
