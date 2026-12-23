import "@/styles/pages/industry.css";
import type { ReactNode } from "react";
import { Dot, FigLabel, Figure, Line, Ring } from "../figure";
import { usePlayOnce } from "../play-once";

// The small drawings inside the bands of the industry pages. Each one shows what
// the sentence beside it says; the labels are words of that sentence. They are
// drawn with the kit's own parts, so they draw themselves when they come into
// view and stand still for everyone who asked for no motion.

const range = (n: number, from = 0) => Array.from({ length: n }, (_, i) => i + from);

/** `wide` is for the broad cells: a longer box, with heavier strokes on a phone. */
function Drawing({
  h,
  wide = false,
  labels,
  children,
}: {
  h: number;
  wide?: boolean;
  labels?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Figure
      w={wide ? 560 : 420}
      h={h}
      labels={labels}
      className={wide ? "pg-ind-draw pg-ind-draw-wide" : "pg-ind-draw"}
    >
      {children}
    </Figure>
  );
}

/** A filled block: an amount. `tint` is the quieter of two. */
function Block({
  x,
  y,
  w,
  h,
  tint = false,
  i = 0,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tint?: boolean;
  i?: number;
}) {
  // A line as thick as the block is high: it grows from left to right like the other lines.
  return (
    <g className={tint ? "pg-ind-block pg-ind-tint" : "pg-ind-block"} style={{ strokeWidth: h }}>
      <Line d={`M${x} ${y + h / 2}h${w}`} i={i} />
    </g>
  );
}

/** A cube seen from above a corner. */
function Cube({ x, y, s, i }: { x: number; y: number; s: number; i: number }) {
  const w = Math.round(s * 8.66) / 10;
  const h = s / 2;
  return (
    <>
      <Line
        d={`M${x} ${y - s}L${x + w} ${y - h}V${y + h}L${x} ${y + s}L${x - w} ${y + h}V${y - h}Z`}
        weight="strong"
        i={i}
      />
      <Line
        d={`M${x} ${y}V${y + s}M${x} ${y}L${x + w} ${y - h}M${x} ${y}L${x - w} ${y - h}`}
        weight="strong"
        i={i + 4}
      />
    </>
  );
}

/* ---------- /for/saas ---------- */

/** "it stress-tests headcount + S&M + churn assumptions": each one pushed both ways. */
export function StressTest() {
  const rows = [
    { name: "headcount", from: 152, to: 318, now: 246 },
    { name: "S&M", from: 184, to: 386, now: 286 },
    { name: "churn", from: 160, to: 346, now: 206 },
  ];
  const y = (k: number) => 14 + k * 34;
  return (
    <Drawing
      h={96}
      labels={rows.map((r, k) => (
        <FigLabel key={r.name} x={0} y={y(k)} i={k * 3}>
          <span className="pg-ind-mid">{r.name}</span>
        </FigLabel>
      ))}
    >
      {rows.map((r, k) => (
        <g key={r.name}>
          <Line d={`M136 ${y(k)}H420`} weight="faint" i={k * 3} />
          <Line d={`M${r.now} ${y(k)}H${r.from}`} weight="strong" i={3 + k * 3} />
          <Line d={`M${r.now} ${y(k)}H${r.to}`} weight="strong" i={3 + k * 3} />
          <Line
            d={`M${r.from} ${y(k) - 7}v14M${r.to} ${y(k) - 7}v14`}
            weight="strong"
            i={12 + k * 3}
          />
          <Ring x={r.now} y={y(k)} i={k * 3} />
        </g>
      ))}
    </Drawing>
  );
}

/**
 * One invoice becomes twelve service periods, to scale: the twelve blocks add up
 * to the invoice (12 x 18 x 22 is 44 x 108).
 */
export function InvoiceToPeriods() {
  return (
    <Drawing h={112}>
      <Block x={0} y={2} w={44} h={108} />
      <Line d="M58 56H102M94 49L102 56L94 63" weight="strong" i={6} />
      {range(12).map((k) => (
        <Block key={k} x={120 + k * 25.6} y={88} w={18} h={22} i={10 + k * 2} />
      ))}
      <Line d="M0 110.5H420" weight="soft" i={0} />
    </Drawing>
  );
}

/* ---------- /for/services ---------- */

/** Three kinds of revenue run into one cube, each with its own rhythm. */
export function Streams() {
  return (
    <Drawing h={120} wide>
      <Line d="M0 18H150C260 18 250 60 366 60" weight="strong" i={0} />
      <Line d="M0 60H366" weight="strong" i={0} />
      <Line d="M0 102H150C260 102 250 60 366 60" weight="strong" i={0} />
      {[20, 60, 100, 140].map((x) => (
        <Dot key={x} x={x} y={18} r={4} i={x / 14} />
      ))}
      {[70, 92, 114].map((x) => (
        <Dot key={x} x={x} y={60} r={4} i={x / 14} />
      ))}
      <Dot x={140} y={102} r={4} i={10} />
      <Cube x={410} y={60} s={50} i={12} />
      <Line d="M454 60H560" weight="strong" i={20} />
    </Drawing>
  );
}

/** A signed page, and the revenue it will bring: dashed, because it is still ahead. */
export function SignedToRevenue() {
  return (
    <Drawing h={120}>
      <Line d="M2 4H66L82 20V114H2Z" weight="strong" i={0} />
      <Line d="M16 36H66M16 50H66M16 64H50" weight="soft" i={3} />
      <Line d="M16 94C24 78 28 100 36 88S50 96 66 88" weight="strong" i={8} />
      <Line d="M98 60H140M132 53L140 60L132 67" weight="strong" i={14} />
      <g className="pg-ind-planned">
        {[34, 52, 66, 76, 84, 90].map((h, k) => (
          <Line
            key={h}
            d={`M${160 + k * 44} 114v${-h}h34v${h}`}
            weight="strong"
            dashed
            i={18 + k * 2}
          />
        ))}
      </g>
      <Line d="M150 114.5H420" weight="soft" i={16} />
    </Drawing>
  );
}

/* ---------- /for/consulting ---------- */

/** "hire 4 senior consultants in Q3": the three lines bend where the third quarter starts. */
export function HiringYear() {
  const rows = [
    { name: "utilization", d: "M166 14H262C284 14 284 27 308 27H338C370 27 386 16 420 16" },
    { name: "gross margin", d: "M166 50H262C284 50 284 61 308 61H338C370 61 386 46 420 46" },
    { name: "cash", d: "M166 84H262C320 84 348 100 420 100" },
  ];
  return (
    <Drawing
      h={108}
      labels={rows.map((r, k) => (
        <FigLabel key={r.name} x={0} y={14 + k * 35} i={k * 3}>
          <span className="pg-ind-mid">{r.name}</span>
        </FigLabel>
      ))}
    >
      <Line d="M278 2V108" weight="mid" dashed i={8} />
      {rows.map((r, k) => (
        <Line key={r.name} d={r.d} weight="strong" i={k * 3} />
      ))}
    </Drawing>
  );
}

/** "and pulls the breakdown": one number, taken apart in three steps. */
export function Breakdown() {
  const steps = [
    { y: 4, h: 18 },
    { y: 22, h: 12 },
    { y: 34, h: 24 },
  ];
  return (
    <Drawing h={82}>
      <Block x={0} y={4} w={58} h={74} tint />
      {steps.map((s, k) => (
        <g key={s.y}>
          <Line d={`M${58 + k * 90} ${s.y}h32`} weight="soft" i={4 + k * 4} />
          <Block x={90 + k * 90} y={s.y} w={58} h={s.h} i={6 + k * 4} />
        </g>
      ))}
      <Line d="M328 58h34" weight="soft" i={16} />
      <Block x={362} y={58} w={58} h={20} tint i={18} />
      <Line d="M0 78.5H420" weight="soft" i={0} />
    </Drawing>
  );
}

/** Regions that bill together run into one cube. */
export function Regions() {
  return (
    <Drawing h={120} wide>
      {[18, 60, 102].map((y) => (
        <Line key={y} d={`M24 ${y}H150C250 ${y} 250 60 356 60`} weight="strong" i={2} />
      ))}
      <Line d="M16 26V52M16 68V94" weight="mid" dashed i={0} />
      {[18, 60, 102].map((y) => (
        <Ring key={y} x={16} y={y} r={8} i={0} />
      ))}
      <Cube x={400} y={60} s={50} i={12} />
      <Line d="M444 60H560" weight="strong" i={20} />
    </Drawing>
  );
}

/* ---------- /for/manufacturing ---------- */

/** Three components, each longer by exactly 5%, and the margin that gives way. */
export function PriceHike() {
  return (
    <Drawing
      h={128}
      labels={
        <FigLabel x={0} y={98} i={6}>
          gross margin
        </FigLabel>
      }
    >
      {[260, 200, 140].map((w, k) => (
        <g key={w}>
          <Block x={0} y={4 + k * 22} w={w} h={13} tint i={k * 2} />
          <Block x={w} y={4 + k * 22} w={w * 0.05} h={13} i={12 + k * 2} />
          <Line d={`M${w * 1.05} ${k * 22}v21`} weight="strong" i={14 + k * 2} />
        </g>
      ))}
      <Line d="M240 86H420" weight="mid" dashed i={20} />
      <Line d="M0 86H240C270 86 270 112 300 112H420" weight="strong" i={18} />
      <Ring x={240} y={86} r={4} i={20} />
      <Dot x={300} y={112} r={4} i={28} />
    </Drawing>
  );
}

const DIMENSIONS = { 1: "Entity", 4: "Product", 7: "Period" } as Record<number, string>;

/** Ten dimensions in a row, the three of this sentence standing out. */
export function TenInARow() {
  const x = (k: number) => 14 + k * 43.5;
  return (
    <Drawing
      h={120}
      labels={Object.entries(DIMENSIONS).map(([k, name]) => (
        <FigLabel key={k} x={x(Number(k))} y={0} align="middle" i={8 + Number(k)}>
          {name}
        </FigLabel>
      ))}
    >
      {range(10).map((k) => {
        const on = k in DIMENSIONS;
        return (
          <g key={k}>
            <Line d={`M${x(k)} 112V${on ? 34 : 62}`} weight={on ? "strong" : "soft"} i={k} />
            {on ? (
              <Dot x={x(k)} y={34} r={5} i={8 + k} />
            ) : (
              <Ring x={x(k)} y={62} r={3} weight="soft" i={8 + k} />
            )}
          </g>
        );
      })}
      <Line d="M0 112.5H420" weight="soft" i={0} />
    </Drawing>
  );
}

/** Actual cost, yield and volume run from the factory's own system into the cube. */
export function PlantToCube() {
  return (
    <Drawing
      h={140}
      wide
      labels={["cost", "yield", "volume"].map((name, k) => (
        <FigLabel key={name} x={96} y={24 + k * 47} i={4 + k * 2}>
          <span className="pg-ind-above">{name}</span>
        </FigLabel>
      ))}
    >
      <Line d="M7 2H69Q75 2 75 8V132Q75 138 69 138H7Q1 138 1 132V8Q1 2 7 2Z" weight="mid" i={0} />
      <Line d="M14 24H62M14 55H62M14 87H62M14 118H62" weight="soft" i={2} />
      {[24, 71, 118].map((y) => (
        <g key={y}>
          <Line d={`M76 ${y}H200C296 ${y} 286 71 366 71`} weight="strong" i={4} />
          <Dot x={76} y={y} r={4} i={2} />
        </g>
      ))}
      <Cube x={410} y={71} s={50} i={14} />
      <Line d="M454 71H560" weight="strong" i={22} />
    </Drawing>
  );
}

/* ---------- /for/hardware: the same facts, drawn as one product ---------- */

/**
 * One unit as one bar: three components and the margin. Below it the same unit
 * with each component dearer by exactly 5%; what they gain, the margin loses.
 */
export function PriceHikeInOneUnit() {
  const parts = [140, 104, 72];
  const row = (y: number, by: number, i: number) => {
    let x = 0;
    return parts.map((p, k) => {
      const from = x;
      x += p * by;
      return (
        <g key={p}>
          <Block x={from + 1} y={y} w={p - 2} h={26} tint i={i + k * 2} />
          {by > 1 ? <Block x={from + p - 1} y={y} w={p * (by - 1)} h={26} i={i + 6} /> : null}
        </g>
      );
    });
  };
  const sum = parts.reduce((a, b) => a + b, 0);
  const ends = [parts[0], parts[0] + parts[1], sum];
  return (
    <Drawing
      h={112}
      labels={
        <FigLabel x={420} y={24} align="end" i={6}>
          <span className="pg-ind-above">gross margin</span>
        </FigLabel>
      }
    >
      {row(24, 1, 0)}
      <Line d={`M${sum + 1} 24.5H419V49.5H${sum + 1}Z`} weight="strong" i={6} />
      {ends.map((x) => (
        <Line key={x} d={`M${x} 53L${x * 1.05} 81`} weight="mid" i={10} />
      ))}
      {row(84, 1.05, 12)}
      <Line d={`M${sum * 1.05 + 1} 84.5H419V109.5H${sum * 1.05 + 1}Z`} weight="strong" i={18} />
    </Drawing>
  );
}

/** Ten directions out of one point, the three of this sentence standing out. */
export function TenFromOnePoint() {
  const names: Record<number, string> = { 1: "Entity", 4: "Product", 8: "Period" };
  const end = (k: number, r: number) => {
    const a = Math.PI * (1 - k / 9);
    return [
      Math.round((210 + r * Math.cos(a)) * 10) / 10,
      Math.round((114 - r * Math.sin(a)) * 10) / 10,
    ] as const;
  };
  return (
    <Drawing
      h={120}
      labels={
        <>
          <FigLabel x={end(1, 104)[0]} y={end(1, 104)[1]} align="end" i={10}>
            <span className="pg-ind-mid">Entity</span>
          </FigLabel>
          <FigLabel x={end(4, 92)[0] - 12} y={end(4, 92)[1]} align="end" i={13}>
            <span className="pg-ind-mid">Product</span>
          </FigLabel>
          <FigLabel x={end(8, 104)[0]} y={end(8, 104)[1]} i={17}>
            <span className="pg-ind-mid">Period</span>
          </FigLabel>
        </>
      }
    >
      {range(10).map((k) => {
        const on = k in names;
        const [x, y] = end(k, on ? 92 : 56);
        return (
          <g key={k}>
            <Line d={`M210 114L${x} ${y}`} weight={on ? "strong" : "soft"} i={k} />
            {on ? (
              <Dot x={x} y={y} r={5} i={8 + k} />
            ) : (
              <Ring x={x} y={y} r={3} weight="soft" i={8 + k} />
            )}
          </g>
        );
      })}
      <Ring x={210} y={114} r={6} i={0} />
    </Drawing>
  );
}

/* ---------- the audit log ---------- */

// The lines of the homepage's own audit log (components/home/for-leaders.tsx).
const LOG = {
  save: ["11:42:18", "BULK_SAVE", "plan_action · forecast FY27 · admin"],
  account: ["12:01:09", "INSERT", "dim_account · OPEX_RND"],
  scenario: ["12:04:31", "INSERT", "dim_scenario · WHATIF_MH2K7Q9"],
  fact: ["12:06:18", "UPDATE", "fact_data · $4.2M → $6.3M"],
  rate: ["12:08:42", "UPDATE", "exchange_rates · JPY 150 → 152"],
} as const;

export function Log({ lines }: { lines: (keyof typeof LOG)[] }) {
  return (
    <div className="pg-ind-log" aria-hidden="true" data-words-skip>
      {lines.map((l) => (
        <div key={l}>
          <span>{LOG[l][0]}</span>
          <b>{LOG[l][1]}</b>
          <span>{LOG[l][2]}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------- the scenario, to scale ---------- */

/** Two rows on one scale: how long it took, how long it takes. The second starts as long as the first. */
function Shrink({
  before,
  after,
  children,
  kind,
}: {
  before: string;
  after: string;
  children: ReactNode;
  kind: "days" | "halves";
}) {
  const [ref, play] = usePlayOnce<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`pg-ind-scale pg-ind-${kind}`}
      data-play={play}
      aria-hidden="true"
      data-words-skip
    >
      <span>{before}</span>
      <div className="pg-ind-was">{children}</div>
      <span>{after}</span>
      <div className="pg-ind-now">
        <i />
      </div>
    </div>
  );
}

/** /for/saas: eleven days, and one. */
export const ElevenDaysToOne = () => (
  <Shrink before="11-day close" after="1-day close" kind="days">
    {range(11).map((k) => (
      <i key={k} />
    ))}
  </Shrink>
);

/** /for/consulting: two working days of eight hours in half hours, and 30 minutes. */
export const TwoDaysToHalfAnHour = () => (
  <Shrink before="2 days" after="30 minutes" kind="halves">
    {range(2).map((day) => (
      <span key={day}>
        {range(16).map((k) => (
          <i key={k} />
        ))}
      </span>
    ))}
  </Shrink>
);

/** /for/services: one year's revenue, cut 50, 40 and 10. */
export function RevenueMix() {
  const [ref, play] = usePlayOnce<HTMLDivElement>();
  return (
    <div ref={ref} className="pg-ind-mix" data-play={play} aria-hidden="true" data-words-skip>
      {[
        ["50%", "retainer"],
        ["40%", "project"],
        ["10%", "one-off"],
      ].map(([share, name]) => (
        <div key={name} style={{ flexGrow: Number.parseInt(share) }}>
          <i />
          <b>{share}</b>
          <span>{name}</span>
        </div>
      ))}
    </div>
  );
}

/** Three contract manufacturers on one line, fourteen SKUs under it. Nothing says which makes what. */
export const MakersAndSkus = () => (
  <div className="pg-ind-scale pg-ind-skus" aria-hidden="true" data-words-skip>
    <span>3 contract manufacturers</span>
    <div className="pg-ind-makers">
      {range(3).map((k) => (
        <i key={k} />
      ))}
    </div>
    <span>14 SKUs</span>
    <div className="pg-ind-units">
      {range(14).map((k) => (
        <i key={k} />
      ))}
    </div>
  </div>
);
