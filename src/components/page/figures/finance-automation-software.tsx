import "@/styles/pages/automation.css";
import { Dot, FigLabel, Figure, Line, Pulse, Ring, Sheet } from "../figure";

// /finance-automation-software: automation at two layers. Above, a script clicks
// its way through three screens and breaks where the layout has changed: that
// screen has moved down, the field is no longer where the script looks for it.
// Below, the agent's line runs straight through the data layer and on into the page.
const H = 350;
const SCREEN = { w: 118, h: 82 };
const TOP = 32;
const MOVED = 38;
const Y = 76; // where the script clicks: the field of an unmoved screen
const XS = [12, 180, 346]; // the screens, left to right; the script comes from the right
const field = (x: number) => x + 24;

const LAYER = { y: 236, h: 56 };
const FLOW = LAYER.y + LAYER.h / 2;
const AGENT = `M 480 ${FLOW} H 58 Q 30 ${FLOW} 30 ${FLOW + 28} V ${H - 28} Q 30 ${H} 2 ${H} H 0`;

function Screen({ x, y, i }: { x: number; y: number; i: number }) {
  const { w, h } = SCREEN;
  return (
    <g>
      <Sheet x={x} y={y} w={w} h={h} i={i} />
      <Line d={`M ${x} ${y + 15} H ${x + w}`} i={i} still />
      <Line
        d={`M ${x + 62} ${y + 30} H ${x + w - 10} M ${x + 62} ${y + 44} H ${x + w - 22} M ${x + 62} ${y + 58} H ${x + w - 14}`}
        weight="faint"
        i={i}
        still
      />
      <Sheet x={x + 9} y={y + 35} w={31} h={18} r={3} i={i} />
    </g>
  );
}

export function FinanceAutomationFigure() {
  const [first, second, third] = XS;
  const stop = first + SCREEN.w + 8;
  return (
    <Figure
      h={H}
      className="pg-fa-fig"
      labels={
        <>
          <FigLabel x={first} y={0} i={16}>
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
      {/* Where the screen used to be. */}
      <Sheet {...SCREEN} x={first} y={TOP} dashed weight="faint" />
      <Screen x={third} y={TOP} i={0} />
      <Screen x={second} y={TOP} i={3} />
      <Screen x={first} y={TOP + MOVED} i={6} />

      <Line d={`M 480 ${Y} H ${stop}`} weight="mid" i={4} />
      <Dot x={field(third)} y={Y} r={3} weight="mid" i={6} />
      <Dot x={field(second)} y={Y} r={3} weight="mid" i={10} />
      <Line d={`M ${stop} ${Y} H ${field(first) + 6}`} weight="alarm" dashed i={16} />
      <Line
        d={`M ${field(first) - 4} ${Y - 4} l 8 8 M ${field(first) + 4} ${Y - 4} l -8 8`}
        weight="alarm"
        still
      />

      <rect x="0" y={LAYER.y} width="480" height={LAYER.h} className="pg-fa-layer" />
      <Line d={`M 0 ${LAYER.y} H 480`} weight="faint" still />
      <Line d={`M 0 ${LAYER.y + LAYER.h} H 480`} weight="faint" still />
      <Line d={AGENT} weight="strong" i={18} />

      <Pulse d={`M 480 ${Y} H ${stop}`} dur={4} begin={1} stay />
      <Pulse d={AGENT} dur={8} begin={1} />
      <Pulse d={AGENT} dur={8} begin={5} />
      {XS.map((x, i) => (
        <Ring key={x} x={field(x) + (i ? 0 : 42)} y={FLOW} i={26 - i * 3} />
      ))}
    </Figure>
  );
}
