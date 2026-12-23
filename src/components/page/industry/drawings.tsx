import "@/styles/pages/industry.css";
import type { CSSProperties, ReactNode } from "react";
import { Dot, FigLabel, Figure, Line, Ring, Ticks } from "../figure";
import { usePlayOnce } from "../play-once";

// The small drawings inside the bands of the industry pages. Each one shows what
// the sentence beside it says; the labels are words of that sentence. They are
// drawn with the kit's own parts, so they draw themselves when they come into
// view and stand still for everyone who asked for no motion.

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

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

/** Three regions work on one bill: each one's part runs into the cube, and it leaves as one. */
export function Regions() {
  const parts = [
    { y: 22, w: 44, out: 460 },
    { y: 88, w: 26, out: 507 },
    { y: 154, w: 18, out: 536 },
  ];
  return (
    <Drawing h={176} wide>
      {parts.map(({ y }) => (
        <Line key={y} d={`M28 ${y}H140C250 ${y} 236 88 340 88`} weight="strong" i={2} />
      ))}
      <Line d="M16 34V76M16 100V142" weight="mid" dashed i={0} />
      <Line d="M448 88H560" weight="strong" i={20} />
      {parts.map(({ y, w, out }, k) => (
        <g key={y}>
          <Ring x={16} y={y} r={11} i={0} />
          <Block x={52} y={y - 10} w={w} h={20} i={6 + k} />
          <Block x={out} y={78} w={w} h={20} i={22 + k * 2} />
        </g>
      ))}
      <Cube x={394} y={88} s={62} i={12} />
    </Drawing>
  );
}

/* ---------- /for/manufacturing ---------- */

/** Three components, each longer by exactly 5%, and the margin that gives way. */
export function PriceHike() {
  return (
    <Drawing
      h={168}
      labels={
        <FigLabel x={0} y={136} i={6}>
          gross margin
        </FigLabel>
      }
    >
      {[320, 240, 170].map((w, k) => (
        <g key={w}>
          <Block x={0} y={4 + k * 34} w={w} h={22} tint i={k * 2} />
          <Block x={w} y={4 + k * 34} w={w * 0.05} h={22} i={12 + k * 2} />
          <Line d={`M${w * 1.05} ${k * 34}v30`} weight="strong" i={14 + k * 2} />
        </g>
      ))}
      <Line d="M240 124H420" weight="mid" dashed i={20} />
      <Line d="M0 124H240C274 124 274 162 308 162H420" weight="strong" i={18} />
      <Ring x={240} y={124} r={5} i={20} />
      <Dot x={308} y={162} r={5} i={28} />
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

/** The two ways of a load, each at its height: a file (y 50), or a connector (y 130). */
const FILE = 50;
const CONNECTOR = 130;

/**
 * Actual cost, yield and volume on their way into the cube: in a file, or through a
 * connector, dashed because it is there only once it has been set up. `source` is where
 * they come from; `runs` are the lines from it, and from the two ways on into the cube.
 */
function TwoWays({
  source,
  runs,
}: {
  source: ReactNode;
  runs: { file: string; connector: string };
}) {
  const rows = [
    { name: "cost", y: 17, value: 26 },
    { name: "yield", y: FILE, value: 15 },
    { name: "volume", y: 83, value: 21 },
  ];
  return (
    <Drawing
      h={148}
      wide
      labels={
        <>
          {rows.map(({ name, y }, k) => (
            <FigLabel key={name} x={154} y={y} i={6 + k * 2}>
              <span className="pg-ind-mid">{name}</span>
            </FigLabel>
          ))}
          <FigLabel x={230} y={CONNECTOR} align="middle" i={14}>
            <span className="pg-ind-mid">connector</span>
          </FigLabel>
        </>
      }
    >
      {source}
      <Line d={runs.file} weight="strong" i={4} />
      <Line d="M142 1H302L318 17V99H142Z" weight="strong" i={5} />
      <Line d="M302 1V17H318" weight="mid" i={5} />
      <Line d="M142 33.5H318M142 66.5H318" weight="soft" i={6} />
      {rows.map(({ y, value }, k) => (
        <Block key={y} x={272} y={y - 6} w={value} h={12} tint i={8 + k * 2} />
      ))}
      <Line d={runs.connector} weight="strong" dashed i={12} />
      <Line
        d="M147 113H313Q318 113 318 118V142Q318 147 313 147H147Q142 147 142 142V118Q142 113 147 113Z"
        weight="strong"
        dashed
        i={12}
      />
      <Cube x={431} y={86} s={50} i={16} />
      <Line d="M475 86H560" weight="strong" i={24} />
    </Drawing>
  );
}

/** From the plant. */
export const PlantToCube = () => (
  <TwoWays
    source={
      <>
        <Line d="M1 147V16L33 40V16L65 40V16L97 40V147Z" weight="strong" i={0} />
        <Line d="M15 56H27V68H15ZM43 56H55V68H43ZM71 56H83V68H71Z" weight="mid" i={3} />
        <Line d="M15 84H27V96H15ZM43 84H55V96H43ZM71 84H83V96H71Z" weight="mid" i={4} />
        <Line d="M37 147V114H61V147" weight="mid" i={5} />
        <Dot x={97} y={FILE} r={4} i={3} />
        <Dot x={97} y={CONNECTOR} r={4} i={11} />
      </>
    }
    runs={{
      file: `M98 ${FILE}H142M318 ${FILE}C356 ${FILE} 350 86 387 86`,
      connector: `M98 ${CONNECTOR}H142M318 ${CONNECTOR}C356 ${CONNECTOR} 350 86 387 86`,
    }}
  />
);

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
          <Block x={from + 1} y={y} w={p - 2} h={40} tint i={i + k * 2} />
          {by > 1 ? <Block x={from + p - 1} y={y} w={p * (by - 1)} h={40} i={i + 6} /> : null}
        </g>
      );
    });
  };
  const sum = parts.reduce((a, b) => a + b, 0);
  const ends = [parts[0], parts[0] + parts[1], sum];
  return (
    <Drawing
      h={156}
      labels={
        <FigLabel x={420} y={24} align="end" i={6}>
          <span className="pg-ind-above">gross margin</span>
        </FigLabel>
      }
    >
      {row(24, 1, 0)}
      <Line d={`M${sum + 1} 25H419V63H${sum + 1}Z`} weight="strong" i={6} />
      {ends.map((x) => (
        <Line key={x} d={`M${x} 68L${x * 1.05} 110`} weight="mid" i={10} />
      ))}
      {row(114, 1.05, 12)}
      <Line d={`M${sum * 1.05 + 1} 115H419V153H${sum * 1.05 + 1}Z`} weight="strong" i={18} />
    </Drawing>
  );
}

/** From a chip, on the traces of its board: every bend of them is 45 degrees. */
export const BoardToCube = () => (
  <TwoWays
    source={
      <>
        <Line d="M17 16H81V147H17Z" weight="strong" i={0} />
        <Line d="M34 65H64V97H34Z" weight="mid" i={3} />
        <Ring x={27} y={27} r={3.5} weight="mid" i={3} />
        <Line
          d={range(5)
            .map((k) => `M1 ${43 + k * 19}H17M81 ${43 + k * 19}H97`)
            .join("")}
          weight="strong"
          i={2}
        />
        <Dot x={97} y={62} r={4} i={3} />
        <Dot x={97} y={100} r={4} i={11} />
      </>
    }
    runs={{
      file: `M97 62H110L122 ${FILE}H142M318 ${FILE}H336L364 78H388`,
      connector: `M97 100H106L136 ${CONNECTOR}H142M318 ${CONNECTOR}H336L372 94H388`,
    }}
  />
);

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

/* ---------- the audit trail ---------- */

/** Somebody who saved something. `y` is where the shoulders end. */
const Somebody = ({ x, y, i, asked }: { x: number; y: number; i: number; asked?: boolean }) => (
  <g className={asked ? "pg-ind-busy" : undefined}>
    <Ring x={x} y={y - 32} r={7.5} i={i} />
    <Line d={`M${x - 15} ${y}v-5a15 15 0 0 1 30 0v5Z`} weight="strong" dashed={asked} i={i} />
  </g>
);

/** The line on which every record has its place: when. */
const When = ({ y }: { y: number }) => (
  <>
    <Line d={`M0 ${y}H560`} weight="strong" i={0} />
    <Ticks d={`M0 ${y}H560`} n={28} size={9} weight="mid" i={2} />
  </>
);

const Under = ({ x, y, i, children }: { x: number; y: number; i: number; children: ReactNode }) => (
  <FigLabel x={x} y={y} align={x ? "middle" : "start"} i={i}>
    {children}
  </FigLabel>
);

/** /for/saas: one figure and who saved it, one load as one run, one edit with its before and after. */
export function Recorded() {
  return (
    <Drawing
      h={152}
      wide
      labels={
        <>
          <Under x={0} y={132} i={4}>
            when
          </Under>
          <FigLabel x={158} y={70} i={8}>
            <span className="pg-ind-mid">who</span>
          </FigLabel>
          <Under x={290} y={132} i={14}>
            run
          </Under>
          <Under x={466} y={132} i={24}>
            before/after
          </Under>
        </>
      }
    >
      <When y={116} />
      <Line d="M96 34V110" weight="strong" i={4} />
      <Block x={82} y={4} w={28} h={28} i={4} />
      <Somebody x={136} y={92} i={8} />
      <Line d="M290 58V110" weight="strong" i={14} />
      <Line
        d="M227 1H353Q358 1 358 6V52Q358 57 353 57H227Q222 57 222 52V6Q222 1 227 1Z"
        weight="mid"
        i={10}
      />
      {range(3).map((row) =>
        range(8).map((k) => (
          <Block
            key={`${row}${k}`}
            x={231 + k * 15.2}
            y={9 + row * 14.5}
            w={11}
            h={11}
            tint
            i={11 + k / 2}
          />
        )),
      )}
      <Line d="M466 76V110" weight="strong" i={26} />
      <Line
        d="M409 1H523Q528 1 528 6V70Q528 75 523 75H409Q404 75 404 70V6Q404 1 409 1Z"
        weight="strong"
        dashed
        i={18}
      />
      <Block x={422} y={42} w={26} h={22} tint i={20} />
      <Line d="M457 46H475M469 40L475 46L469 52" weight="strong" i={21} />
      <Block x={484} y={14} w={26} h={50} i={23} />
      {[96, 290, 466].map((x, k) => (
        <Ring key={x} x={x} y={116} r={6} i={6 + k * 10} />
      ))}
    </Drawing>
  );
}

/**
 * /for/services: the plan as a line that changed three times. On every step stands
 * who made it; the one the client asks about is lit, with its before and its after.
 */
export function Trail() {
  return (
    <Drawing
      h={172}
      wide
      labels={
        <>
          <Under x={0} y={152} i={4}>
            when
          </Under>
          <Under x={130} y={152} i={8}>
            plan
          </Under>
          <Under x={270} y={152} i={14}>
            load
          </Under>
          <Under x={424} y={152} i={22}>
            <span className="pg-ind-late">before/after</span>
          </Under>
          <FigLabel x={519} y={24} i={24}>
            <span className="pg-ind-mid">who</span>
          </FigLabel>
        </>
      }
    >
      <When y={136} />
      <Line d="M0 104H130V80H270V92H424V46H560" weight="strong" i={2} />
      <Line d="M130 104V136M270 92V136" weight="mid" dashed i={8} />
      <Block x={390} y={94} w={30} h={42} tint i={18} />
      <Block x={428} y={48} w={30} h={88} i={20} />
      <Somebody x={160} y={79} i={8} />
      <Somebody x={300} y={91} i={14} />
      <Somebody x={494} y={45} i={22} asked />
      {[130, 270, 424].map((x, k) => (
        <Ring key={x} x={x} y={136} r={6} i={8 + k * 6} />
      ))}
    </Drawing>
  );
}

/* ---------- the scenario ---------- */

/** One of the three parts of the drawing below. Its line is at mid-height, beside its name. */
const Part = ({ name, children }: { name: string; children: ReactNode }) => (
  <div>
    <Figure w={360} h={96} className="pg-ind-plot">
      {children}
    </Figure>
    <span>{name}</span>
  </div>
);

/**
 * /for/saas: one line through all that the scenario does. The steps of the close in one
 * run, a new forecast every week (dashed: it is still ahead), and the cube, out of which
 * the pages of the variance pack come. It shows an order, not how long anything takes.
 */
export function CloseToPack() {
  const forecasts = [12, 22, 2, 16, 6];
  const pages = [149, 227, 305];
  return (
    <div className="pg-ind-chain" aria-hidden="true" data-words-skip>
      <Part name="one close run">
        <Line
          d="M6 16H303Q308 16 308 21V75Q308 80 303 80H6Q1 80 1 75V21Q1 16 6 16Z"
          weight="mid"
          i={0}
        />
        <Line d="M34 48H360" weight="strong" i={2} />
        {range(5).map((k) => (
          <Dot key={k} x={34 + k * 60} y={48} r={7} i={2 + k * 2} />
        ))}
      </Part>
      <Part name="re-forecast weekly">
        <Line d="M0 48H360" weight="strong" i={12} />
        {forecasts.map((y, k) => {
          const x = 7 + k * 64;
          return (
            <g key={y}>
              <Line
                d={`M${x} 48C${x + 30} 48 ${x + 36} ${y} ${x + 84} ${y}`}
                weight="strong"
                dashed
                i={14 + k * 2}
              />
              <Ring x={x} y={48} r={6} i={13 + k * 2} />
            </g>
          );
        })}
      </Part>
      <Part name="variance pack from the cube">
        <Cube x={29} y={48} s={32} i={24} />
        <Line d="M57 48H149M203 48H227M281 48H305" weight="strong" i={29} />
        {pages.map((x, k) => (
          <Line key={x} d={`M${x} 14H${x + 42}L${x + 54} 26V82H${x}Z`} weight="strong" i={30 + k} />
        ))}
        <Line d="M158 50H194" weight="soft" i={33} />
        <Block x={160} y={33} w={8} h={17} i={34} />
        <Block x={172} y={50} w={8} h={21} tint i={34} />
        <Block x={184} y={41} w={8} h={9} i={34} />
        <Block x={236} y={37} w={36} h={8} i={35} />
        <Block x={236} y={50} w={22} h={8} tint i={35} />
        <Block x={236} y={63} w={13} h={8} tint i={35} />
        <Line d="M314 39H350M314 52H350M314 65H338" weight="mid" i={36} />
      </Part>
    </div>
  );
}

/**
 * /for/consulting: the movers, the one with the largest impact first. The investigation
 * starts at that one, so it is lit. Lengths only: the page gives no values.
 */
export function RankedMovers() {
  const [ref, play] = usePlayOnce<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="pg-ind-scale pg-ind-movers"
      data-play={play}
      aria-hidden="true"
      data-words-skip
    >
      <span>movers ranked by financial impact</span>
      <div>
        {[100, 62, 39, 24, 13].map((w, k) => (
          <i key={w} style={{ "--w": `${w}%`, "--i": k } as CssVars} />
        ))}
      </div>
    </div>
  );
}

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

// Fourteen SKUs: width and height as they stand on the line, and the share of the
// price that is margin. In percent; the page gives no values, so none is printed.
const PARTS = [
  [80, 62, 38],
  [80, 84, 46],
  [80, 48, 30],
  [80, 72, 22],
  [80, 100, 44],
  [80, 58, 34],
  [80, 80, 28],
  [80, 44, 42],
  [80, 92, 36],
  [80, 66, 26],
  [80, 76, 48],
  [80, 52, 20],
  [80, 88, 32],
  [80, 70, 42],
];
const DEVICES = [
  [46, 74, 40],
  [96, 54, 34],
  [62, 96, 46],
  [40, 36, 28],
  [100, 68, 38],
  [54, 56, 24],
  [76, 78, 44],
  [40, 88, 36],
  [100, 46, 30],
  [66, 66, 48],
  [36, 50, 26],
  [84, 84, 40],
  [58, 42, 22],
  [72, 100, 42],
];

/**
 * Three contract manufacturers on one line, and under it the fourteen SKUs, each
 * with its own margin. Nothing says which maker makes what.
 */
export function MakersAndSkus({ devices = false }: { devices?: boolean }) {
  const [ref, play] = usePlayOnce<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`pg-ind-scale pg-ind-skus${devices ? " pg-ind-devices" : ""}`}
      data-play={play}
      aria-hidden="true"
      data-words-skip
    >
      <span>3 contract manufacturers</span>
      <div className="pg-ind-makers">
        {range(3).map((k) => (
          <svg key={k} viewBox="0 0 64 36">
            <path
              d={
                devices
                  ? "M1 36V12H63V36M10 12V4H26V12M10 21H16V26H10ZM24 21H30V26H24ZM38 21H44V26H38ZM52 21H54V26H52Z"
                  : "M1 36V4L21.7 17V4L42.3 17V4L63 17V36M12 25H22M32 25H42"
              }
            />
          </svg>
        ))}
      </div>
      <span>
        <b>gross margin</b>
        14 SKUs
      </span>
      <div className="pg-ind-units">
        {(devices ? DEVICES : PARTS).map(([w, h, margin], k) => (
          <i key={k} style={{ "--h": h, "--i": k } as CssVars}>
            <b style={{ width: `${w}%`, "--margin": `${margin}%` } as CssVars} />
          </i>
        ))}
      </div>
    </div>
  );
}
