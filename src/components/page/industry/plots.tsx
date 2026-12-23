import "@/styles/pages/industry.css";
import type { ReactNode } from "react";
import { Dot, Figure, Line, Ring } from "../figure";

// One small plot beside each metric of the industry pages, in the form in which
// that trade draws it: a payback curve, a waterfall by phase, a stock that is used
// up and filled again. 200 x 76, on one ground line. They carry no words and no
// figures: the metric's name stands beside them, and the page gives no values.
// Manufacturing and hardware track the same five metrics. One plots what runs
// through a plant, the other counts devices.

const W = 200;
const H = 76;
/** The ground line. */
const G = 70;

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const n1 = (v: number) => Math.round(v * 10) / 10;

const Plot = ({ children, ground = true }: { children: ReactNode; ground?: boolean }) => (
  <Figure w={W} h={H} className="pg-ind-plot">
    {children}
    {ground ? <Line d={`M0 ${G + 0.5}H${W}`} weight="mid" /> : null}
  </Figure>
);

type Tone = "solid" | "tint" | "alarm";
type Box = { x: number; y: number; w: number; h: number; tone?: Tone; i?: number };

// A filled box is a line as thick as the box is wide, so it draws itself like
// every other line: a column grows upwards, a bar to the right.
const Filled = ({ d, thick, tone, i }: { d: string; thick: number; tone: Tone; i: number }) => (
  <g className={`pg-ind-block pg-ind-${tone}`} style={{ strokeWidth: thick }}>
    <Line d={d} i={i} />
  </g>
);
const Col = ({ x, y, w, h, tone = "solid", i = 0 }: Box) => (
  <Filled d={`M${n1(x + w / 2)} ${n1(y + h)}v${n1(-h)}`} thick={w} tone={tone} i={i} />
);
const Bar = ({ x, y, w, h, tone = "solid", i = 0 }: Box) => (
  <Filled d={`M${n1(x)} ${n1(y + h / 2)}h${n1(w)}`} thick={h} tone={tone} i={i} />
);
/** The same box in outline, drawn on its inside. */
const Open = ({ x, y, w, h, i = 0, dashed = false }: Box & { dashed?: boolean }) => (
  <Line
    d={`M${n1(x + 0.75)} ${n1(y + 0.75)}h${n1(w - 1.5)}v${n1(h - 1.5)}h${n1(1.5 - w)}Z`}
    weight="strong"
    dashed={dashed}
    i={i}
  />
);
// A filled shape cannot draw itself without showing its inside first, so it fades
// in: that is what `dashed` does in the three below. The stylesheet takes the dashes away.
/** What lies under a line. */
const Under = ({ d, i = 0 }: { d: string; i?: number }) => (
  <g className="pg-ind-under">
    <Line d={d} dashed i={i} />
  </g>
);
/** A person from (x, 2) down to the feet: filled at work, in outline without work. */
const Person = ({
  x,
  w = 16,
  feet = 30,
  busy,
  i,
}: {
  x: number;
  w?: number;
  feet?: number;
  busy: boolean;
  i: number;
}) => (
  <g className={busy ? "pg-ind-busy" : undefined}>
    <Ring x={x} y={8} r={n1(w * 0.28)} i={i} />
    <Line
      d={`M${n1(x - w / 2)} ${feet}V30c0 ${n1(-w * 1.06)} ${w} ${n1(-w * 1.06)} ${w} 0V${feet}Z`}
      weight="strong"
      dashed={busy}
      i={i}
    />
  </g>
);

/* ---------- /for/saas ---------- */

/** Committed stays as it is, the ramped deals step up, the dashed line is where it ends. */
export const RecurringRevenue = () => (
  <Plot>
    {[0, 0, 0, 9, 9, 9, 20, 20, 20, 32, 32, 32].map((ramped, k) => (
      <g key={k}>
        <Col x={1 + k * 16.9} y={44} w={12} h={G - 44} i={k * 0.5} />
        {ramped ? (
          <Col x={1 + k * 16.9} y={44 - ramped} w={12} h={ramped} tone="tint" i={6 + k * 0.5} />
        ) : null}
      </g>
    ))}
    <Line d={`M0 11.5H${W}`} weight="strong" dashed i={14} />
  </Plot>
);

/** Every cohort starts on the same line. Net runs up from it, gross down. */
export const RetentionByCohort = () => (
  <Plot ground={false}>
    <Line d={`M0 40H${W}`} weight="mid" />
    {[
      [6, 6, 70],
      [58, 17, 61],
      [110, 27, 53],
    ].map(([x, net, gross], k) => {
      const l = W - x;
      return (
        <g key={x}>
          <Line
            d={`M${x} 40C${n1(x + l * 0.4)} 39 ${n1(x + l * 0.7)} ${n1(net + (40 - net) * 0.4)} ${W} ${net}`}
            weight="strong"
            i={2 + k * 3}
          />
          <Line
            d={`M${x} 40C${n1(x + l * 0.2)} ${n1(gross - 5)} ${n1(x + l * 0.6)} ${gross} ${W} ${gross}`}
            weight="mid"
            i={2 + k * 3}
          />
          <Ring x={x} y={40} r={3.5} i={k * 3} />
        </g>
      );
    })}
  </Plot>
);

/** The cost of one customer, and the month in which it has come back. */
export const Payback = () => (
  <Plot ground={false}>
    <Under d="M12 38V70C54 64 62 50 88 38Z" i={8} />
    <Line d={`M0 38H${W}`} weight="mid" />
    <Col x={2} y={38} w={10} h={32} />
    <Line d={`M12 70C54 64 62 50 88 38C116 25 152 13 ${W} 6`} weight="strong" i={5} />
    <Ring x={88} y={38} r={4.5} i={12} />
  </Plot>
);

/** Cash month by month, and the line on which it ends sooner. */
export const RunwayUnderStress = () => (
  <Plot>
    {range(12).map((k) => (
      <Col
        key={k}
        x={1 + k * 16.9}
        y={8 + k * 5.2}
        w={12}
        h={G - 8 - k * 5.2}
        tone="tint"
        i={k * 0.6}
      />
    ))}
    <Line d="M0 6C44 12 84 36 118 70" weight="alarm" i={10} />
    <Dot x={118} y={70} r={4} weight="alarm" i={22} />
  </Plot>
);

/** Growth gives way to margin. The dashed line is the forty that both make together. */
export const RuleOfForty = () => (
  <Plot>
    {[
      [35, 0],
      [33, 4],
      [31, 8],
      [29, 14],
      [27, 19],
      [25, 24],
      [23, 29],
    ].map(([growth, margin], k) => (
      <g key={k}>
        <Col x={k * 30.3} y={G - growth} w={18} h={growth} i={k} />
        {margin ? (
          <Col x={k * 30.3} y={G - growth - margin} w={18} h={margin} tone="tint" i={6 + k} />
        ) : null}
      </g>
    ))}
    <Line d={`M0 30H${W}`} weight="strong" dashed i={14} />
  </Plot>
);

/* ---------- /for/services ---------- */

/** Month by month: the same every time, a hump, and now and then something on top. */
export const MixByMonth = () => (
  <Plot>
    {[
      [12, 0],
      [20, 9],
      [30, 0],
      [18, 0],
      [8, 10],
      [14, 0],
      [25, 0],
      [32, 7],
      [17, 0],
      [9, 9],
    ].map(([project, adHoc], k) => (
      <g key={k}>
        <Col x={k * 20.6} y={G - 20} w={14} h={20} i={k * 0.5} />
        <Col x={k * 20.6} y={G - 20 - project} w={14} h={project} tone="tint" i={5 + k * 0.5} />
        {adHoc ? (
          <Open x={k * 20.6} y={G - 22 - project - adHoc} w={14} h={adHoc} i={12 + k * 0.5} />
        ) : null}
      </g>
    ))}
  </Plot>
);

/** A booking lifts the backlog at once, the work takes it down again. */
export const BacklogAndBookings = () => (
  <Plot>
    <Under d={`M0 48L38 59V32L92 50V22L146 41V10L${W} 28V${G}H0Z`} i={8} />
    <Line d="M0 48L38 59M38 32L92 50M92 22L146 41M146 10L200 28" weight="strong" i={2} />
    {[
      [38, 59, 32],
      [92, 50, 22],
      [146, 41, 10],
    ].map(([x, from, to], k) => (
      <Col key={x} x={x - 3} y={to} w={6} h={from - to} i={6 + k * 4} />
    ))}
  </Plot>
);

/** The whole contract, what each phase takes, and what is left. */
export const WaterfallByPhase = () => {
  const steps = [0, 13, 29, 38, 50];
  return (
    <Plot>
      <Col x={0} y={8} w={24} h={62} />
      {steps.slice(1).map((s, k) => (
        <g key={s}>
          <Line d={`M${24 + k * 35.2} ${8.5 + steps[k]}h11.2`} weight="mid" i={5 + k * 3} />
          <Col
            x={35.2 + k * 35.2}
            y={8 + steps[k]}
            w={24}
            h={s - steps[k]}
            tone="tint"
            i={6 + k * 3}
          />
        </g>
      ))}
      <Line d="M164.8 58.5h11.2" weight="mid" i={17} />
      <Col x={176} y={58} w={24} h={12} i={18} />
    </Plot>
  );
};

/** Ten people and ten machines. The filled ones are at work. */
export const PeopleAndEquipment = () => (
  <Plot ground={false}>
    {range(10).map((k) => {
      const x = 9 + k * 20.2;
      return (
        <g key={k}>
          <Person x={x} busy={k < 8} i={k} />
          {k < 6 ? (
            <Col x={x - 8} y={49} w={16} h={16} i={6 + k} />
          ) : (
            <Open x={x - 8} y={49} w={16} h={16} i={6 + k} />
          )}
        </g>
      );
    })}
  </Plot>
);

/** Days until the work is billed and the client pays, less the days until you pay. */
export const CashCycle = () => (
  <Plot ground={false}>
    <Bar x={0} y={8} w={92} h={20} tone="tint" />
    <Bar x={94} y={8} w={106} h={20} tone="tint" i={6} />
    <Open x={0} y={46} w={62} h={20} i={10} />
    <Bar x={64} y={46} w={136} h={20} i={14} />
    <Line d={`M0.5 2V74M199.5 2V74M63 40V74`} weight="mid" i={2} />
  </Plot>
);

/* ---------- /for/consulting ---------- */

/** Three consultants in each of four practices. Filled: the target is met. */
export const UtilizationByPractice = () => (
  <Plot>
    {[
      { target: 50, actual: [46, 58, 41] },
      { target: 42, actual: [50, 44, 47] },
      { target: 54, actual: [38, 48, 57] },
      { target: 46, actual: [52, 36, 49] },
    ].map(({ target, actual }, g) => (
      <g key={g}>
        {actual.map((a, k) => (
          <Col
            key={k}
            x={2 + g * 53 + k * 13}
            y={G - a}
            w={11}
            h={a}
            tone={a >= target ? "solid" : "tint"}
            i={g * 2 + k}
          />
        ))}
        <Line d={`M${g * 53} ${G - target}h41`} weight="strong" i={10 + g} />
      </g>
    ))}
  </Plot>
);

/** The hours at the standard rate, what of them can be billed, and what is recovered. */
export const Realization = () => (
  <Plot ground={false}>
    <Open x={0} y={6} w={200} h={16} />
    <Bar x={0} y={30} w={170} h={16} tone="tint" i={5} />
    <Bar x={0} y={54} w={146} h={16} i={10} />
    <Line d="M170 24V46M146 48V70" weight="mid" i={8} />
    <Line d="M172 38H200M148 62H200" weight="mid" dashed i={12} />
  </Plot>
);

/** One margin, cut three ways: by client, by practice, by partner. */
export const MarginThreeWays = () => {
  const cuts = [
    [18, 14, 11, 8, 6],
    [22, 17, 12, 8],
    [30, 20, 11],
  ];
  return (
    <Plot>
      {cuts.map((parts, c) => {
        // Every column is 61 units and its gaps, so all three are equally tall.
        const gap = (64 - parts.reduce((a, b) => a + b, 0)) / (parts.length - 1);
        let y = G;
        return parts.map((p, k) => {
          y -= p;
          const top = y;
          y -= gap;
          return (
            <Col
              key={`${c} ${k}`}
              x={c * 78}
              y={top}
              w={44}
              h={p}
              tone={k ? "tint" : "solid"}
              i={c * 3 + k}
            />
          );
        });
      })}
      <Line d="M44 6.5H78M122 6.5H156" weight="strong" dashed i={14} />
    </Plot>
  );
};

/** Nobody has work for the last three: they sit on the bench, and revenue carries them. */
export const BenchCost = () => (
  <Plot ground={false}>
    {range(12).map((k) => (
      <Person key={k} x={n1(7.5 + k * 16.8)} w={13} feet={k < 9 ? 42 : 30} busy={k < 9} i={k} />
    ))}
    <Line d="M150 33H200M155 33V43M195 33V43" weight="strong" i={12} />
    <Bar x={0} y={56} w={168} h={16} tone="tint" i={6} />
    <Bar x={170} y={56} w={30} h={16} i={14} />
  </Plot>
);

/** The pipeline against the target it has to fill, and what is booked against what is billed. */
export const CoverageAndBookToBill = () => (
  <Plot>
    {[4, 26.5, 49].map((y, k) => (
      <Open key={y} x={0} y={y} w={38} h={20.5} dashed i={4 + k * 2} />
    ))}
    <Col x={44} y={49} w={38} h={21} />
    <Col x={118} y={18} w={38} h={52} tone="tint" i={8} />
    <Col x={162} y={28} w={38} h={42} i={10} />
  </Plot>
);

/* ---------- /for/manufacturing: what runs through the plant ---------- */

/** Every SKU in every channel: its cost, and the margin on top. */
export const MarginBySku = () => (
  <Plot>
    {[
      [26, 32, 22, 29],
      [20, 27, 17, 23],
      [13, 18, 9, 15],
    ].map((margins, c) =>
      margins.map((m, k) => {
        const cost = [30, 24, 34, 27][k];
        const x = c * 70 + k * 15.4;
        return (
          <g key={`${c} ${k}`}>
            <Col x={x} y={G - cost} w={13} h={cost} tone="tint" i={c * 2 + k} />
            <Col x={x} y={G - cost - m} w={13} h={m} i={6 + c * 2 + k} />
          </g>
        );
      }),
    )}
  </Plot>
);

/** The bill of materials gets dearer, and one supplier holds more and more of it. */
export const BomBySupplier = () => (
  <Plot>
    <Under d={`M0 46C70 44 130 34 ${W} 30V${G}H0Z`} i={4} />
    <Under d={`M0 34C70 32 130 20 ${W} 14V${G}H0Z`} i={2} />
    <Under d={`M0 56C70 54 130 44 ${W} 38V${G}H0Z`} i={6} />
    <Line d={`M0 34C70 32 130 20 ${W} 14`} weight="strong" i={2} />
    <Line d={`M0 46C70 44 130 34 ${W} 30`} weight="mid" i={4} />
    <Line d={`M0 56C70 54 130 44 ${W} 38`} weight="mid" i={6} />
  </Plot>
);

/** The stock is used up, filled again, used up: each tooth is one turn. */
export const StockTurns = () => (
  <Plot>
    <Under d={`M0 10L50 58V10L100 58V10L150 58V10L${W} 58V${G}H0Z`} i={8} />
    <Line d={`M0 10L50 58V10L100 58V10L150 58V10L${W} 58`} weight="strong" i={2} />
    <Line d={`M0 34H${W}`} weight="strong" dashed i={14} />
  </Plot>
);

/** What goes in, what comes out good, and what leaves the line as scrap. */
export const YieldAndScrap = () => (
  <Plot ground={false}>
    <Bar x={0} y={6} w={92} h={44} tone="tint" />
    <Bar x={92} y={6} w={91} h={35} i={8} />
    <g className="pg-ind-under pg-ind-solid">
      <Line d="M182.5 6L200 23.5L182.5 41Z" dashed i={18} />
    </g>
    <g className="pg-ind-block pg-ind-alarm" style={{ strokeWidth: 9 }}>
      <Line d="M92 45.5H112Q126 45.5 126 59V76" i={12} />
    </g>
  </Plot>
);

/** Stock and receivables above the line, payables below it, and what the difference ties up. */
export const WorkingCapital = () => (
  <Plot ground={false}>
    {[
      [22, 14, 10],
      [24, 15, 13],
      [23, 16, 17],
      [22, 15, 21],
      [20, 15, 25],
    ].map(([stock, receivable, payable], k) => (
      <g key={k}>
        <Col x={2 + k * 42} y={45 - stock} w={28} h={stock} tone="tint" i={k * 2} />
        <Col
          x={2 + k * 42}
          y={43 - stock - receivable}
          w={28}
          h={receivable}
          tone="tint"
          i={1 + k * 2}
        />
        <Col x={2 + k * 42} y={46} w={28} h={payable} i={4 + k * 2} />
      </g>
    ))}
    <Line d={`M0 45.5H${W}`} weight="mid" />
  </Plot>
);

/* ---------- /for/hardware: the same five, counted in devices ---------- */

/** One unit at one price through three channels. Each channel leaves another margin. */
export const MarginByChannel = () => (
  <Plot ground={false}>
    {[108, 66, 44].map((margin, k) => {
      const y = 4 + k * 25;
      return (
        <g key={margin}>
          <Bar x={0} y={y} w={90} h={18} tone="tint" i={k * 2} />
          <Bar x={92} y={y} w={margin} h={18} i={5 + k * 2} />
          {margin < 108 ? (
            <Open x={94 + margin} y={y} w={106 - margin} h={18} i={9 + k * 2} />
          ) : null}
        </g>
      );
    })}
  </Plot>
);

/** Six parts of one board, each as long as it costs. Four of them come from the same supplier. */
export const PartsToSuppliers = () => (
  <Plot ground={false}>
    {[
      [70, 25],
      [48, 25],
      [84, 25],
      [36, 25],
      [28, 57],
      [54, 70],
    ].map(([cost, to], k) => {
      const y = n1(6 + k * 12.8);
      return (
        <g key={k}>
          <Bar x={0} y={y - 4} w={cost} h={8} tone="tint" i={k} />
          <Line
            d={`M${cost + 4} ${y}H96C136 ${y} 140 ${to} 180 ${to}H188`}
            weight="mid"
            i={5 + k}
          />
        </g>
      );
    })}
    <Dot x={187} y={25} r={12} i={14} />
    <Dot x={194.5} y={57} r={4.5} i={15} />
    <Dot x={194.5} y={70} r={4.5} i={16} />
  </Plot>
);

/** Boxes in the warehouse, week by week, until the next delivery. */
export const BoxesOnHand = () => (
  <Plot>
    {[5, 4, 3, 2, 5, 4, 3, 2].map((n, k) =>
      range(n).map((b) => (
        <Col
          key={`${k} ${b}`}
          x={k * 26}
          y={G - 12 - b * 13}
          w={18}
          h={11}
          tone={k % 4 ? "tint" : "solid"}
          i={k + b}
        />
      )),
    )}
  </Plot>
);

/** One batch on the test bench. The open ones failed. */
export const BatchOnTheBench = () => {
  const failed = new Set([9, 27, 38, 51]);
  return (
    <Plot ground={false}>
      {range(60).map((k) => {
        const at = { x: (k % 12) * 16.9 + 1, y: Math.floor(k / 12) * 15.3 + 1, w: 12, h: 12 };
        return failed.has(k) ? (
          <g key={k} className="pg-ind-failed">
            <Open {...at} i={(k % 12) + 10} />
          </g>
        ) : (
          <Col key={k} {...at} tone="tint" i={k % 12} />
        );
      })}
    </Plot>
  );
};

/** One production run. Dashed: the supplier is paid at once. Paid later, the cash dips later and less. */
export const CashOfOneRun = () => (
  <Plot ground={false}>
    <Under d="M64 24C84 24 84 54 102 54C114 54 120 48 128 43C140 35 146 30 154 24Z" i={10} />
    <Line d={`M0 24H${W}`} weight="mid" />
    <Line d="M2 24C18 24 26 73 52 73C84 73 108 56 128 43" weight="strong" dashed i={3} />
    <Line
      d={`M0 24H64C84 24 84 54 102 54C114 54 120 48 128 43C140 35 146 30 154 24C168 14 184 8 ${W} 4`}
      weight="strong"
      i={6}
    />
  </Plot>
);
