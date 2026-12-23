import "@/styles/pages/system.css";
import type { CSSProperties } from "react";
import { Figure, Line, Pulse, Sheet } from "../figure";

// /system: "From eight modules. To one system." Eight copies of the same sheet
// that never line up: no two hold the same lines, and each drifts on its own
// time. All eight lead into one, and that one stands still.
type CssVars = CSSProperties & Record<`--${string}`, string | number>;

/** x and y of a copy, the lengths of its three lines, and the seconds of one drift. */
const COPIES: { x: number; y: number; rows: [number, number, number]; time: number }[] = [
  { x: 32, y: 112, rows: [14, 9, 12], time: 6.4 },
  { x: 97, y: 58, rows: [14, 13, 7], time: 7.6 },
  { x: 162, y: 146, rows: [10, 9, 14], time: 5.8 },
  { x: 227, y: 84, rows: [14, 7, 12], time: 8.2 },
  { x: 293, y: 160, rows: [8, 9, 12], time: 6.9 },
  { x: 358, y: 68, rows: [14, 9, 6], time: 7.2 },
  { x: 423, y: 128, rows: [12, 14, 12], time: 5.5 },
  { x: 488, y: 94, rows: [14, 5, 12], time: 8.6 },
];
const ONE = 260;
const down = (x: number) => `M ${x} 0 V 196 C ${x} 268 ${ONE} 246 ${ONE} 318`;
const OUT = `V 390 Q ${ONE} 420 ${ONE - 30} 420 L 0 420`;

export function SystemFigure() {
  return (
    <Figure h={420} w={520}>
      <defs>
        {/* The lines come from nowhere in particular: above the copies they fade out. */}
        <linearGradient
          id="pg-sys-fade"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="0"
          y2="56"
        >
          <stop offset="0" stopColor="#B5D4F8" stopOpacity="0" />
          <stop offset="1" stopColor="#B5D4F8" stopOpacity=".38" />
        </linearGradient>
      </defs>
      {COPIES.map(({ x }, i) => {
        const order: CssVars = { "--i": i };
        return (
          <path
            key={x}
            className="pg-l pg-l-draw"
            stroke="url(#pg-sys-fade)"
            pathLength={1}
            style={order}
            d={down(x)}
          />
        );
      })}
      <Line d={`M ${ONE} 318 ${OUT}`} weight="mid" i={16} />
      <Pulse d={`${down(97)} ${OUT}`} dur={9} begin={2} />
      <Pulse d={`${down(293)} ${OUT}`} dur={8} begin={6} />
      <Pulse d={`${down(423)} ${OUT}`} dur={10} begin={4} />
      {COPIES.map(({ x, y, rows, time }, i) => {
        const drift: CssVars = { "--time": `${time}s`, "--by": `${i % 2 ? 6 : -6}px` };
        return (
          <g key={x} className="pg-sys-drift" style={drift}>
            <Sheet x={x - 16} y={y - 16} w={32} h={32} r={4} weight="mid" i={i} />
            {rows.map((w, k) => (
              <Line key={k} d={`M ${x - 7} ${y - 7 + k * 7} h ${w}`} weight="mid" i={i + 3} />
            ))}
          </g>
        );
      })}
      <g className="pg-sys-one">
        <Sheet x={ONE - 30} y={318} w={60} h={60} r={6} weight="strong" i={14} />
        {[28, 18, 24].map((w, k) => (
          <Line key={k} d={`M ${ONE - 14} ${335 + k * 13} h ${w}`} weight="strong" i={17 + k} />
        ))}
      </g>
    </Figure>
  );
}
