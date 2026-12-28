import "@/styles/pages/act.css";
import type { CSSProperties, ReactNode } from "react";
import { Beat, FigLabel, Figure, Line, Ring, Sheet } from "../figure";

// /demo: four small drawings, one for each thing you will see, each in the form its
// sentence describes; and the closing one, a file whose rows become a workspace.
// All of it is drawn with the band's tokens.

function Small({ children, labels }: { children: ReactNode; labels?: ReactNode }) {
  return (
    <Figure w={300} h={104} className="pg-small" labels={labels}>
      {children}
    </Figure>
  );
}

/** Where bars, tracks and the forecasts start: the same line down all the rows. */
const FROM = 120;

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
        <FigLabel key={n} x={0} y={13.5 + i * 25} level i={i * 2}>
          {n}
        </FigLabel>
      ))}
    >
      {bars.map(([actual, budget], i) => (
        <g key={i}>
          <rect className="pg-fill" x={FROM} y={8 + i * 25} width={actual} height={11} rx={2} />
          <path className="pg-mark" d={`M ${FROM + budget} ${3 + i * 25} v 21`} />
        </g>
      ))}
    </Small>
  );
}

/** "45+ tools": forty-five marks on one line; a question lights the few it needs. */
export function ToolsFigure({ tools }: { tools: number }) {
  const x = (i: number) => Math.round((3 + (i * 294) / (tools - 1)) * 10) / 10;
  const used = [4, 13, 26, 37];
  return (
    <Small>
      <path className="pg-l pg-l-mid" d="M 0 82 H 300" />
      {Array.from({ length: tools }, (_, i) =>
        used.includes(i) ? (
          <g key={i}>
            <path className="pg-l pg-l-strong" d={`M ${x(i)} 82 V 32`} />
            <circle className="pg-d pg-d-strong" cx={x(i)} cy={28} r={4} />
          </g>
        ) : (
          <path key={i} className="pg-l pg-l-mid" d={`M ${x(i)} 82 V 62`} />
        ),
      )}
      <Beat d="M 0 82 H 300" at={[0.4, 3]} />
    </Small>
  );
}

/** "Change revenue or hiring, see EBITDA + runway recompute": two knobs, and what they added. */
export function KnobFigure({
  sliders,
  results,
}: {
  sliders: [string, string];
  results: [string, string];
}) {
  const knobs = [248, 162];
  const bars = [
    [104, 46],
    [88, 30],
  ];
  return (
    <Small
      labels={[...sliders, ...results].map((n, i) => (
        <FigLabel key={n} x={0} y={13.5 + i * 25} level i={i * 2}>
          {n}
        </FigLabel>
      ))}
    >
      {knobs.map((x, i) => (
        <g key={x}>
          <path className="pg-l pg-l-soft" d={`M ${FROM} ${13.5 + i * 25} H 296`} />
          <path
            className="pg-l pg-l-strong pg-thick"
            d={`M ${FROM + 1.5} ${13.5 + i * 25} H ${x}`}
          />
          <circle className="pg-knob" cx={x} cy={13.5 + i * 25} r={8} />
        </g>
      ))}
      {bars.map(([before, more], i) => (
        <g key={before}>
          <rect
            className="pg-fill pg-fill-soft"
            x={FROM}
            y={58 + i * 25}
            width={before}
            height={11}
            rx={2}
          />
          <rect
            className="pg-fill"
            x={FROM + before}
            y={58 + i * 25}
            width={more}
            height={11}
            rx={2}
          />
        </g>
      ))}
    </Small>
  );
}

/** "Run 5 algorithms side-by-side on the same series": five ways on, the best one strong. */
export function FiveFigure() {
  const ends = [10, 26, 40, 62, 84];
  return (
    <Small>
      <path className="pg-l pg-l-soft" d={`M ${FROM} 4 V 100`} />
      {ends.map((y) => (
        <path
          key={y}
          className={`pg-l ${y === 40 ? "pg-l-strong pg-thick" : "pg-l-mid"}`}
          d={`M ${FROM} 46 C 174 46 222 ${y} 288 ${y}`}
        />
      ))}
      <path
        className="pg-l pg-l-strong"
        d={`M 0 74 L 24 66 L 47 71 L 71 56 L 94 61 L ${FROM} 46`}
      />
      <circle className="pg-d pg-d-strong" cx={290} cy={40} r={5} />
    </Small>
  );
}

/** The rows of the file: their names, their amounts, and which account each one belongs to. */
const ROWS = [
  { name: 38, amount: 26, to: 1 },
  { name: 28, amount: 34, to: 0 },
  { name: 44, amount: 20, to: 2 },
  { name: 32, amount: 30, to: 4 },
  { name: 40, amount: 23, to: 3 },
];
/** What is built from each account: how far its bar reaches. */
const BUILT = [136, 98, 120, 64, 82];
const FILE = 106;
const ACCOUNT = 292;
const SPACE = 344;
const row = (i: number) => 46 + i * 20;

/**
 * "A guided set-up takes your file, maps your accounts and builds your workspace":
 * the rows of a sheet, each led to its account, and from there into the workspace.
 */
export function SetUpFigure({
  parts,
}: {
  parts: [file: string, accounts: string, workspace: string];
}) {
  return (
    <Figure
      w={520}
      h={184}
      labels={
        <>
          <FigLabel x={0} y={156} tone="accent">
            {parts[0]}
          </FigLabel>
          <FigLabel x={(FILE + SPACE) / 2} y={156} align="middle" tone="accent" i={6}>
            {parts[1]}
          </FigLabel>
          <FigLabel x={520} y={156} align="end" tone="accent" i={14}>
            {parts[2]}
          </FigLabel>
        </>
      }
    >
      <Sheet x={1} y={26} w={FILE - 1} h={118} weight="mid" />
      <Sheet x={SPACE} y={6} w={175} h={138} r={8} weight="strong" i={12} />
      <Line d={`M ${SPACE} 26 H 519`} weight="mid" i={12} />
      {ROWS.map(({ name, amount, to }, i) => {
        const [y, z] = [row(i), row(to)];
        const map = `M ${FILE} ${y} C 194 ${y} 204 ${z} ${ACCOUNT} ${z}`;
        return (
          <g key={to}>
            <Line d={`M 12 ${y} h ${name} M ${FILE - 11} ${y} h ${-amount}`} weight="mid" i={i} />
            <Line d={map} weight="mid" i={4 + i} />
            <Line d={`M ${ACCOUNT} ${z} H ${SPACE + 16}`} weight="mid" i={10 + to} />
            <path
              className="pg-l pg-l-strong pg-l-draw pg-thick"
              d={`M ${SPACE + 16} ${z} h ${BUILT[to]}`}
              pathLength={1}
              style={{ "--i": 22 + to } as CSSProperties}
            />
            <Ring x={ACCOUNT} y={z} r={4.5} i={9 + to} />
            <Beat d={`${map} H ${SPACE + 16 + BUILT[to]}`} at={[0.6 + i * 0.3, 2.8 + i * 0.3]} />
          </g>
        );
      })}
    </Figure>
  );
}
