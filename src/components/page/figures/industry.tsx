import "@/styles/pages/industry.css";
import type { ReactNode } from "react";
import { Beat, Dot, FigLabel, Figure, Line, Pulse, Ring, Ticks } from "../figure";

// The hero figures of the five industry pages, 480 x 420. Each one is that
// industry's own way of drawing money: curves over time, three shapes of
// revenue, a cube, a bar that opens into the next, a product taken apart.
// Labels are words of the page. X0 is where the line comes down to the corner.

const W = 480;
const H = 420;
const X0 = 28;
/**
 * Down from (x, wherever the path is), round the corner and out at the bottom
 * left. Half a unit lower than the box, on the middle of the hero's own line.
 */
const FOOT = H + 0.5;
const out = (x: number) => `V${H - 28}Q${x} ${FOOT} ${x - 28} ${FOOT}${x > X0 ? "H0" : ""}`;
const n1 = (v: number) => Math.round(v * 10) / 10;
const range = (n: number, from = 0) => Array.from({ length: n }, (_, i) => i + from);

/**
 * A filled shape without an outline: the inside of a plate, a cone, a lit part.
 * `dashed` only because such a line fades in instead of drawing itself.
 */
function Area({ d, tone, i = 0 }: { d: string; tone: "faint" | "lit"; i?: number }) {
  return (
    <g className={`pg-ind-area-${tone}`}>
      <Line d={d} i={i} dashed />
    </g>
  );
}

/** A label that runs along a slanted or upright edge. (x, y) is its middle. */
function EdgeLabel({
  x,
  y,
  turn,
  i,
  children,
}: {
  x: number;
  y: number;
  turn: "up" | "down" | "rise";
  i: number;
  children: ReactNode;
}) {
  return (
    <FigLabel x={x} y={y} align="middle" i={i}>
      <span className={`pg-ind-turn pg-ind-turn-${turn}`}>{children}</span>
    </FigLabel>
  );
}

/* ---------- /for/saas ---------- */

// "Plan ARR cohorts, churn, and runway in the same view." One time axis, 22
// months. A cohort starts every third month and thins out after its peak: that
// is churn. The runway ends at month 14 or, "extend runway by 6 months", at 20:
// the seven long ticks between the two ends are those six months.
const BASE = 316;
const STEP = (W - X0) / 22;
const month = (t: number) => X0 + STEP * t;
const HALF_MONTHS = range(45).map((i) => i / 2);

/** What cohort k is worth at month t. */
const cohort = (k: number, t: number) => {
  const u = t - 3 * k;
  return u <= 0 ? 0 : 37 * Math.min(1, u / 1.5) * Math.exp(-0.05 * u);
};
const stacked = (k: number, t: number) =>
  BASE - range(k + 1).reduce((sum, j) => sum + cohort(j, t), 0);
const curve = (k: number) =>
  HALF_MONTHS.filter((t) => t >= 3 * k)
    .map((t, i) => `${i ? "L" : "M"}${n1(month(t))} ${n1(stacked(k, t))}`)
    .join("");
const ARR = HALF_MONTHS.map((t, i) => `${i ? "L" : "M"}${n1(month(t))} ${n1(stacked(7, t))}`).join(
  "",
);

export function SaasFigure() {
  const before = `M${X0} 52Q196 84 ${n1(month(14))} ${BASE}`;
  const after = `M${X0} 52Q286 78 ${n1(month(20))} ${BASE}`;
  const churn = { x: n1(month(12.5)), y: n1(stacked(0, 12.5)) };
  return (
    <Figure
      h={H}
      className="pg-ind-fig"
      labels={
        <>
          <FigLabel x={X0 + 14} y={24} i={16}>
            <b className="pg-ind-bone-lab">runway</b>
          </FigLabel>
          <FigLabel x={W} y={106} align="end" tone="accent" i={10}>
            ARR cohorts
          </FigLabel>
          <FigLabel x={churn.x - 18} y={BASE + 22} align="end" i={14}>
            churn
          </FigLabel>
        </>
      }
    >
      <Ticks d={`M${X0} ${BASE + 4}H${W}`} n={22} size={8} weight="mid" />
      {range(7).map((k) => (
        <Line key={k} d={curve(k)} weight={k > 3 ? "mid" : "soft"} i={k * 2} />
      ))}
      <Line d={ARR} weight="strong" i={2} />
      <Line d={`M${X0} ${BASE}H${W}`} weight="mid" i={0} />
      <g className="pg-ind-bone">
        <Line d={before} dashed weight="mid" i={14} />
        <Line d={after} weight="strong" i={16} />
        {range(7, 14).map((t) => (
          <Line key={t} d={`M${n1(month(t))} ${BASE}v15`} weight="strong" i={18 + t - 14} />
        ))}
        <Dot x={X0} y={52} r={3} i={14} />
        <Ring x={n1(month(14))} y={BASE} r={4.5} i={18} />
        <Dot x={n1(month(20))} y={BASE} r={5} i={24} />
      </g>
      <Dot x={churn.x} y={churn.y} r={3} i={14} />
      <Line d={`M${churn.x} ${churn.y}V${BASE + 30}h-12`} weight="mid" i={14} />
      <Line d={`M${X0} ${BASE}${out(X0)}`} weight="mid" i={20} />
      <Ring x={X0} y={BASE} i={20} />
      <Pulse d={ARR} dur={11} begin={2} stay />
      {/* down the longer runway, back along the time axis and on into the page */}
      <g className="pg-ind-bone">
        <Pulse d={`${after}H${X0}${out(X0)}`} dur={13} begin={6} />
      </g>
    </Figure>
  );
}

/* ---------- /for/services ---------- */

// "Recurring + project + bill-on-completion, in one plan." Three shapes of
// revenue: even, humped, and nothing until the end. Each falls into its own
// place in one curve, and that curve is the plan.
const LANES = [X0, 184, 340];
const LANE = 120;
const FLOOR = 142;
const PLAN = 316;
const STEPS_UP = 438;

export function ServicesFigure() {
  const hump = (x: number, y: number, top: number) =>
    `C${x + 26} ${y} ${x + 36} ${top} ${x + 60} ${top}S${x + 94} ${y} ${x + LANE} ${y}`;
  const back = `M${W} 208H${STEPS_UP}V${PLAN}H304C258 ${PLAN} 268 254 244 254S230 ${PLAN} 184 ${PLAN}H${X0}`;
  const plan = `M${X0} ${PLAN}H184C230 ${PLAN} 220 254 244 254S258 ${PLAN} 304 ${PLAN}H${STEPS_UP}V208H${W}`;
  /** The height of the plan at x, for the hatching below it. */
  const at = (x: number) => {
    if (x >= STEPS_UP) return 208;
    const u = Math.abs(x - 244) / 60;
    return u >= 1 ? PLAN : PLAN - 62 * (1 - u * u * (3 - 2 * u));
  };
  const drops = [
    `M88 ${FLOOR + 12}V${PLAN - 6}`,
    `M244 ${FLOOR + 12}V248`,
    `M438 ${FLOOR + 12}V202`,
  ];
  return (
    <Figure
      h={H}
      className="pg-ind-fig"
      labels={
        <>
          <FigLabel x={X0} y={76} i={4}>
            Recurring
          </FigLabel>
          <FigLabel x={244} y={42} align="middle" i={8}>
            project
          </FigLabel>
          <FigLabel x={W} y={8} align="end" i={12}>
            bill-on-completion
          </FigLabel>
          {[166, 322].map((x) => (
            <FigLabel key={x} x={x} y={100} align="middle" i={x / 30}>
              <b className="pg-ind-op">+</b>
            </FigLabel>
          ))}
          <FigLabel x={STEPS_UP - 14} y={226} align="end" tone="accent" i={26}>
            in one plan
          </FigLabel>
        </>
      }
    >
      {LANES.map((x) => (
        <Line key={x} d={`M${x} ${FLOOR}h${LANE}`} weight="soft" i={0} />
      ))}
      {range(6).map((k) => (
        <g key={k}>
          <Line d={`M${X0 + 10 + 20 * k} ${FLOOR}V108`} weight="mid" i={2 + k} />
          <Dot x={X0 + 10 + 20 * k} y={108} i={2 + k} />
        </g>
      ))}
      <Line d={`M184 ${FLOOR}${hump(184, FLOOR, 72)}`} weight="mid" i={6} />
      <Line d={`M340 ${FLOOR}H438V40H460`} weight="mid" i={10} />
      <Dot x={438} y={40} r={3} i={14} />
      {drops.map((d, k) => (
        <Line key={d} d={d} weight="mid" dashed i={14 + k * 3} />
      ))}
      {range(37)
        .map((k) => 40 + 12 * k)
        .filter((x) => x < W)
        .map((x) => (
          <Line key={x} d={`M${x} ${PLAN + 30}V${n1(at(x))}`} weight="faint" i={16 + x / 40} />
        ))}
      <Line d={`M${X0} ${PLAN + 30}H${W}M${X0} ${PLAN}H${W}`} weight="faint" i={14} />
      <Line d={plan} weight="strong" i={18} />
      <Dot x={88} y={PLAN} r={3} i={20} />
      <Dot x={244} y={254} r={3} i={23} />
      <Dot x={438} y={208} r={3} i={26} />
      <Line d={`M${X0} ${PLAN}${out(X0)}`} weight="mid" i={26} />
      <Ring x={X0} y={PLAN} i={24} />
      {drops.map((d, k) => (
        <Beat key={d} d={d} at={[1.6 + k * 0.7, 3 + k * 0.7]} />
      ))}
      <Pulse d={`${back}${out(X0)}`} dur={11} begin={2} />
      <Pulse d={`${back}${out(X0)}`} dur={11} begin={7.5} />
    </Figure>
  );
}

/* ---------- /for/consulting ---------- */

// "Project margin × utilization × bench, in one cube." A cube with its three
// edges named, and one lit point in it: one place in the cube is one value on
// each of the three.
const EDGE = 176;
type V3 = readonly [number, number, number];
const iso = ([x, y, z]: V3) => [n1(274 + 0.866 * (x - y)), n1(188 + 0.5 * (x + y) - z)];
const at3 = (v: V3) => iso(v).join(" ");
const path3 = (...v: V3[]) => `M${v.map(at3).join("L")}`;

export function ConsultingFigure() {
  const E = EDGE;
  const p: V3 = [120, 62, 104];
  const floor: V3 = [p[0], p[1], 0];
  const left: V3 = [0, p[1], p[2]];
  const right: V3 = [p[0], 0, p[2]];
  const onUtil: V3 = [p[0], E, 0];
  const onBench: V3 = [E, p[1], 0];
  const onMargin: V3 = [0, E, p[2]];
  const corner: V3 = [0, E, 0];
  const [cx, cy] = iso(corner);
  const [bx, by] = iso([E, E, 0]);
  const [rx, ry] = iso([E, 0, 0]);
  const top = iso([0, E, E])[1];
  const exit = `H${X0 + 28}Q${X0} ${cy} ${X0} ${cy + 28}${out(X0)}`;
  return (
    <Figure
      h={H}
      className="pg-ind-fig"
      labels={
        <>
          <EdgeLabel x={cx - 15} y={(cy + top) / 2 - 4} turn="up" i={16}>
            Project margin
          </EdgeLabel>
          <EdgeLabel x={(cx + bx) / 2 - 11} y={(cy + by) / 2 + 17} turn="down" i={18}>
            utilization
          </EdgeLabel>
          <EdgeLabel x={(bx + rx) / 2 + 11} y={(by + ry) / 2 + 17} turn="rise" i={20}>
            bench
          </EdgeLabel>
        </>
      }
    >
      {range(3, 1).map((k) => {
        const g = (E * k) / 4;
        const walls = [
          path3([g, 0, 0], [g, E, 0]),
          path3([0, g, 0], [E, g, 0]),
          path3([0, g, 0], [0, g, E]),
          path3([0, 0, g], [0, E, g]),
          path3([g, 0, 0], [g, 0, E]),
          path3([0, 0, g], [E, 0, g]),
        ];
        return walls.map((d) => <Line key={d} d={d} weight="faint" i={k * 2} />);
      })}
      {[path3([0, 0, 0], [E, 0, 0]), path3([0, 0, 0], corner), path3([0, 0, 0], [0, 0, E])].map(
        (d) => (
          <Line key={d} d={d} weight="soft" i={0} />
        ),
      )}
      <Line
        d={`${path3([0, 0, E], [E, 0, E], [E, 0, 0], [E, E, 0], corner, [0, E, E])}Z`}
        weight="mid"
        i={2}
      />
      {[floor, left, right].map((v) => (
        <Line key={v.join()} d={path3(p, v)} weight="strong" dashed i={14} />
      ))}
      <Line d={path3(floor, onUtil)} weight="mid" i={18} />
      <Line d={path3(floor, onBench)} weight="mid" i={18} />
      <Line d={path3(left, onMargin)} weight="mid" i={18} />
      {[floor, left, right].map((v) => (
        <Ring key={v.join()} x={iso(v)[0]} y={iso(v)[1]} r={4} weight="mid" i={17} />
      ))}
      {[onUtil, onBench, onMargin].map((v) => (
        <Dot key={v.join()} x={iso(v)[0]} y={iso(v)[1]} r={3.5} i={22} />
      ))}
      <Ring x={iso(p)[0]} y={iso(p)[1]} r={12} weight="soft" i={12} />
      <Dot x={iso(p)[0]} y={iso(p)[1]} r={5.5} i={12} />
      <Line d={`M${cx} ${cy}${exit}`} weight="mid" i={22} />
      <Ring x={cx} y={cy} i={22} />
      <Pulse d={`${path3(p, floor, onUtil, corner)}${exit}`} dur={10} begin={1} />
      <Pulse d={`${path3(p, left, onMargin, corner)}${exit}`} dur={10} begin={6} />
    </Figure>
  );
}

/* ---------- /for/manufacturing ---------- */

// "Unit economics, BOM, COGS: drilled all the way down." One part of a bar
// opens into the next bar, and one part of that into the next. No percentages:
// the page gives none.
const BARS = [
  { y: 44, parts: 4, lit: 2, name: "Unit economics", label: 18 },
  { y: 164, parts: 9, lit: 3, name: "BOM", label: 116 },
  { y: 284, parts: 23, lit: 5, name: "COGS", label: 232 },
];
const BAR = 28;

export function ManufacturingFigure() {
  const span = (b: (typeof BARS)[number]) => {
    const w = W / b.parts;
    return [n1(w * b.lit), n1(w * (b.lit + 1))] as const;
  };
  const mid = BARS.map((b) => {
    const [from, to] = span(b);
    return [n1((from + to) / 2), b.y + BAR / 2] as const;
  });
  const drill = `M${mid.map((m) => m.join(" ")).join("L")}`;
  const last = mid[2];
  return (
    <Figure
      h={H}
      className="pg-ind-fig"
      labels={BARS.map((b, k) => (
        <FigLabel key={b.name} x={0} y={b.label} i={k * 8}>
          {b.name}
        </FigLabel>
      ))}
    >
      {BARS.map((b, k) => {
        const [from, to] = span(b);
        const next = BARS[k + 1];
        const i = k * 8;
        const foot = b.y + BAR;
        return (
          <g key={b.name}>
            {next ? (
              <>
                <Area
                  d={`M${from} ${foot}L0 ${next.y}H${W}L${to} ${foot}Z`}
                  tone="faint"
                  i={i + 5}
                />
                <Line d={`M${from} ${foot}L0 ${next.y}`} weight="soft" i={i + 5} />
                <Line d={`M${to} ${foot}L${W} ${next.y}`} weight="soft" i={i + 5} />
              </>
            ) : null}
            <Line d={`M0 ${b.y}H${W}V${foot}H0Z`} weight="mid" i={i} />
            {range(b.parts - 1, 1).map((c) => (
              <Line
                key={c}
                d={`M${n1((W / b.parts) * c)} ${b.y}v${BAR}`}
                weight="soft"
                i={i + 2 + c / 6}
              />
            ))}
            <Area d={`M${from} ${b.y}H${to}V${foot}H${from}Z`} tone="lit" i={i + 4} />
            <Line d={`M${from} ${b.y}H${to}V${foot}H${from}Z`} weight="strong" i={i + 4} />
          </g>
        );
      })}
      <Line d={drill} weight="strong" i={22} />
      <Line d={`M${last.join(" ")}${out(last[0])}`} weight="mid" i={26} />
      {mid.map((m, k) => (
        <Ring key={m[1]} x={m[0]} y={m[1]} i={20 + k * 2} />
      ))}
      <Pulse d={`${drill}${out(last[0])}`} dur={9} begin={1} />
      <Pulse d={`${drill}${out(last[0])}`} dur={9} begin={5.5} />
    </Figure>
  );
}

/* ---------- /for/hardware ---------- */

// "BOM × supplier prices × yield × volume, with what-if at every layer." The
// product taken apart the way hardware people draw it: four layers on one axis,
// and a slider lying on every one of them.
const LAYERS = [
  { y: 52, name: "BOM", knob: 0.34 },
  { y: 140, name: "supplier prices", knob: 0.55 },
  { y: 228, name: "yield", knob: 0.22 },
  { y: 316, name: "volume", knob: 0.42 },
];

export function HardwareFigure() {
  const w = 142;
  const h = 37;
  const cx = w;
  const axis = `M${cx} 4V${LAYERS[3].y}`;
  return (
    <Figure
      h={H}
      className="pg-ind-fig pg-ind-layers"
      labels={
        <>
          {LAYERS.map((l, k) => (
            <FigLabel key={l.name} x={2 * w + 18} y={l.y - 9} i={4 + k * 4}>
              <span className="pg-ind-layer">{l.name}</span>
            </FigLabel>
          ))}
          {LAYERS.slice(1).map((l, k) => (
            <FigLabel key={l.name} x={2 * w + 18} y={l.y - 53} i={6 + k * 4}>
              ×
            </FigLabel>
          ))}
        </>
      }
    >
      <Line d={`M0 ${LAYERS[0].y}V${LAYERS[3].y}`} weight="soft" dashed i={2} />
      <Line d={`M${2 * w} ${LAYERS[0].y}V${LAYERS[3].y}`} weight="soft" dashed i={2} />
      <Line d={axis} weight="mid" i={0} />
      {LAYERS.map(({ y, name, knob }, k) => {
        const plate = `M0 ${y}L${cx} ${y - h}L${2 * w} ${y}L${cx} ${y + h}Z`;
        // The slider runs parallel to the plate's lower left edge.
        const from = [cx - 84, y - 9];
        const run = [112, 29.2];
        return (
          <g key={name}>
            <Area d={plate} tone="faint" i={2 + k * 4} />
            <Line d={plate} weight="mid" i={2 + k * 4} />
            <Line d={`M0 ${y}v7L${cx} ${y + h + 7}L${2 * w} ${y + 7}v-7`} i={3 + k * 4} />
            <Line d={`M${2 * w} ${y}h10`} weight="soft" i={4 + k * 4} />
            <Line d={`M${from[0]} ${from[1]}l${run[0]} ${run[1]}`} weight="mid" i={4 + k * 4} />
            <Dot x={cx} y={y} r={3} i={3 + k * 4} />
            <g className={`pg-ind-knob pg-ind-knob-${k}`}>
              <Ring
                x={n1(from[0] + run[0] * knob)}
                y={n1(from[1] + run[1] * knob)}
                r={5.5}
                i={6 + k * 4}
              />
            </g>
          </g>
        );
      })}
      <Line d={`M${cx} ${LAYERS[3].y}${out(cx)}`} weight="mid" i={18} />
      <Ring x={cx} y={LAYERS[3].y} i={18} />
      <Pulse d={`${axis}${out(cx)}`} dur={9} begin={1} />
      <Pulse d={`${axis}${out(cx)}`} dur={9} begin={5.5} />
    </Figure>
  );
}
