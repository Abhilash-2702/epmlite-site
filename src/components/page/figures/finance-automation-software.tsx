import "@/styles/pages/automation.css";
import type { CSSProperties } from "react";
import { Dot, FigLabel, Figure, Line, Pulse, Ring, Sheet } from "../figure";

// /finance-automation-software: automation at two layers. Above, a script clicks
// its way through three screens, from right to left. The layout of the last one
// changes: it moves down, and the field is no longer where the script looks for it.
// Below, the agent's line runs straight through the data layer and on into the page.
const H = 350;
const SCREEN = { w: 126, h: 92, bar: 16 };
const TOP = 32;
const FIELD = { x: 84, y: 40, w: 34, h: 20 }; // in its screen
const CLICK = { x: FIELD.x + FIELD.w / 2, y: TOP + FIELD.y + FIELD.h / 2 };
const MOVED = 42; // now the script hits the title bar
const XS = [0, 177, 354]; // the screens, left to right

const LAYER = { y: 236, h: 56 };
const FLOW = LAYER.y + LAYER.h / 2;
const AGENT = `M 480 ${FLOW} H 58 Q 30 ${FLOW} 30 ${FLOW + 28} V ${H - 28} Q 30 ${H} 2 ${H} H 0`;

function Screen({ x, y, i }: { x: number; y: number; i: number }) {
  const { w, h, bar } = SCREEN;
  return (
    <g className="pg-l-fade" style={{ "--i": i } as CSSProperties}>
      <Sheet x={x} y={y} w={w} h={h} i={i} />
      <Line
        d={
          `M ${x} ${y + bar} h ${w}` +
          ` M ${x + 10} ${y + 33} h 54 M ${x + 10} ${y + 67} h 42 M ${x + 10} ${y + 79} h 50`
        }
        weight="faint"
        still
      />
      <Sheet {...FIELD} x={x + FIELD.x} y={y + FIELD.y} r={3} i={i} />
    </g>
  );
}

export function FinanceAutomationFigure() {
  const [first, second, third] = XS;
  const [miss, y] = [first + CLICK.x, CLICK.y];
  return (
    <Figure
      h={H}
      className="pg-fa-fig"
      labels={
        <>
          <FigLabel x={0} y={0} i={14}>
            <span className="pg-fa-moved">the layout changes</span>
          </FigLabel>
          <FigLabel x={480} y={0} align="end" i={2}>
            RPA
          </FigLabel>
          <FigLabel x={0} y={LAYER.y - 26} i={18}>
            data layer
          </FigLabel>
          <FigLabel x={480} y={LAYER.y - 26} align="end" tone="accent" i={18}>
            Agentic
          </FigLabel>
        </>
      }
    >
      <Screen x={third} y={TOP} i={0} />
      <Screen x={second} y={TOP} i={3} />
      {/* Where the last screen used to be. */}
      <Sheet {...SCREEN} x={first} y={TOP} dashed weight="faint" i={12} />
      <g className="pg-fa-slips">
        <Screen x={first} y={TOP + MOVED} i={6} />
      </g>

      <Line d={`M ${third + CLICK.x} ${y} H ${second}`} weight="mid" i={4} />
      <Dot x={third + CLICK.x} y={y} r={3} weight="mid" i={4} />
      <Dot x={second + CLICK.x} y={y} r={3} weight="mid" i={10} />
      <Line d={`M ${second} ${y} H ${miss + 10}`} weight="alarm" dashed i={18} />
      <Line
        d={`M ${miss - 4} ${y - 4} l 8 8 M ${miss + 4} ${y - 4} l -8 8`}
        weight="alarm"
        i={22}
      />

      <rect x="0" y={LAYER.y} width="480" height={LAYER.h} className="pg-fa-layer" />
      <Line d={`M 0 ${LAYER.y} H 480`} weight="faint" still />
      <Line d={`M 0 ${LAYER.y + LAYER.h} H 480`} weight="faint" still />
      <Line d={AGENT} weight="strong" i={18} />

      <Pulse d={`M ${third + CLICK.x} ${y} H ${second}`} dur={4} begin={1} stay />
      <Pulse d={AGENT} dur={8} begin={1} />
      <Pulse d={AGENT} dur={8} begin={5} />
      {XS.map((x, i) => (
        <Ring key={x} x={x + CLICK.x} y={FLOW} i={26 - i * 3} />
      ))}
    </Figure>
  );
}
