import type { ComponentType } from "react";
import { Dot, FigLabel, Figure, Line, Pulse, Ring } from "../figure";
import { OUT, range, ticksX } from "./shapes";

// The five posts. Each figure is the post's argument, not its topic.

/* ---- Cut your close cycle from 11 days to 4 ------------------------------
   Eleven days in three phases, one after another: 1-5, 6-9, 10-11. The first
   two shrink from nine days to three; the whole runs in four. */
const D = 36;
const day = (n: number) => 84 + n * D;
function CloseCycle() {
  const bar = (a: number, b: number, y: number) =>
    `M${day(a) + 3} ${y}H${day(b) - 3}M${day(a) + 3} ${y - 6}V${y + 6}M${day(b) - 3} ${y - 6}V${y + 6}`;
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          <FigLabel x={day(0) + 12} y={55} i={5}>
            Phase 1
          </FigLabel>
          <FigLabel x={day(5) + 12} y={97} i={9}>
            Phase 2
          </FigLabel>
          <FigLabel x={day(11)} y={139} align="end" i={13}>
            Phase 3
          </FigLabel>
          <FigLabel x={day(11)} y={6} align="end">
            11 days
          </FigLabel>
          <FigLabel x={day(4) + 18} y={306} size="big" tone="accent" i={24}>
            4-day close
          </FigLabel>
        </>
      }
    >
      <Line d={ticksX(range(12, day(0), D), 34, 46)} weight="mid" i={0} />
      <Line d={`M${day(0)} 40H${day(11)}`} weight="soft" i={0} />
      <Line d={bar(0, 5, 90)} weight="mid" i={3} />
      <Line d={bar(5, 9, 132)} weight="mid" i={7} />
      <Line d={bar(9, 11, 174)} weight="mid" i={11} />
      {/* nine days into three, eleven into four */}
      <Line d={`M${day(9)} 184C${day(9)} 254 ${day(3)} 228 ${day(3)} 306`} weight="soft" i={15} />
      <Line d={`M${day(11)} 188C${day(11)} 266 ${day(4)} 236 ${day(4)} 306`} weight="soft" i={16} />
      <Line
        d={`${ticksX(range(4, day(1), D), 308, 332)}M84 320H${day(4)}`}
        weight="strong"
        i={20}
      />
      <Line d={`M84 34${OUT}`} weight="strong" i={0} />
      <Ring x={84} y={320} i={19} />
      <Pulse
        d={`M${day(9)} 184C${day(9)} 254 ${day(3)} 228 ${day(3)} 320H84${OUT}`}
        dur={8}
        begin={1}
      />
      <Pulse
        d={`M${day(11)} 188C${day(11)} 266 ${day(4)} 236 ${day(4)} 320H84${OUT}`}
        dur={9}
        begin={5}
      />
    </Figure>
  );
}

/* ---- Picking a forecast algorithm ----------------------------------------
   "The right algorithm depends on your series." Three lengths of history, to
   scale in months, and what the post says to use for each. */
const M = 11.6; // one month
const NOW = 430;
function PickAlgorithm() {
  const back = (n: number) => NOW - n * M;
  // 17 noisy months and the straight line that is enough for them.
  const noise = [8, -11, 3, 13, -6, 9, -13, 5, 12, -4, -10, 7, -8, 11, -3, 6, -9];
  const short = noise.map((v, k) => ({ x: back(17 - k) + M / 2, y: 92 - k * 1.2 + v }));
  // 29 months with a season that repeats every twelve.
  const wave = (from: number, to: number) =>
    range(Math.round((to - from) / 4) + 1, 0)
      .map((k) => {
        const x = from + k * 4;
        const y =
          214 - 17 * Math.sin(((x - back(29)) / (12 * M)) * 2 * Math.PI) - (x - back(29)) * 0.03;
        return `${k ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join("");
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          <FigLabel x={102} y={36}>
            less than 18 months
          </FigLabel>
          <FigLabel x={102} y={160} i={8}>
            24+ months
          </FigLabel>
          <FigLabel x={102} y={284} i={16}>
            no history
          </FigLabel>
          <FigLabel x={510} y={130} align="end" tone="accent" i={10}>
            linear regression
          </FigLabel>
          <FigLabel x={510} y={254} align="end" tone="accent" i={18}>
            ARIMA or SARIMA
          </FigLabel>
          <FigLabel x={510} y={378} align="end" tone="accent" i={24}>
            driver-based plan
          </FigLabel>
        </>
      }
    >
      <Line d={`M${NOW} 40V124M${NOW} 164V248M${NOW} 288V372`} weight="soft" dashed />
      <Line d={`M84 0${OUT}`} weight="strong" />
      {/* short and noisy: a straight line */}
      <Line d={`M84 124H${NOW}${ticksX(range(18, back(17), M), 120, 124)}`} weight="faint" i={2} />
      {short.map((p, k) => (
        <Dot key={k} x={p.x} y={p.y} r={2.2} weight="soft" i={3 + k / 3} />
      ))}
      <Line d={`M${back(17)} 94L${NOW} 72L506 62`} weight="strong" i={9} />
      {/* two years and more, with a season: the curve that repeats it */}
      <Line d={`M84 248H${NOW}${ticksX(range(30, back(29), M), 244, 248)}`} weight="faint" i={8} />
      <Line d={wave(back(29), NOW)} weight="soft" i={11} />
      <Line d={wave(NOW, 506)} weight="strong" i={16} />
      {/* no history: price, units and retention compose the line */}
      <Line d={`M84 372H${NOW}`} weight="faint" i={15} />
      <Line
        d={`M352 318C396 318 396 340 ${NOW} 340M352 340H${NOW}M352 362C396 362 396 340 ${NOW} 340`}
        weight="soft"
        i={18}
      />
      {[318, 340, 362].map((y) => (
        <Ring key={y} x={350} y={y} r={3.4} weight="mid" i={18} />
      ))}
      <Line d={`M${NOW} 340L506 326`} weight="strong" i={22} />
      {[124, 248, 372].map((y, k) => (
        <Ring key={y} x={84} y={y} r={4.5} i={2 + k * 7} />
      ))}
      <Pulse d={`M84 0${OUT}`} dur={7} begin={1} />
      <Pulse d={`M84 0${OUT}`} dur={7} begin={4.5} />
    </Figure>
  );
}

/* ---- What driver-based planning actually means ---------------------------
   "When you change HEADCOUNT_ENG from 12 to 15, the formula recomputes
   SALARIES_ENG, which rolls up into OPEX, into EBITDA, into Net Income." One
   mark moves on the first scale and every mark below moves with it. Expenses
   are negative, so they move the other way, all by the same amount. */
const HEAD = 16.4; // one head on the first scale
const NAMES = ["HEADCOUNT_ENG", "SALARIES_ENG", "OPEX", "EBITDA", "Net Income"];
const ROW = [70, 146, 214, 282, 350];
function Drivers() {
  const head = (n: number) => 168 + n * HEAD;
  const shift = 3 * HEAD;
  const before = [head(12), 444, 392, 344, 300];
  const after = [head(15), ...before.slice(1).map((x) => x - shift)];
  const path = (xs: number[]) =>
    xs.map((x, k) => `${k ? "L" : "M"}${x.toFixed(1)} ${ROW[k]}`).join("");
  // It leaves in the direction it came.
  const end = "L219.7 398Q205.5 420 174 420H0";
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          {NAMES.map((n, k) => (
            <FigLabel key={n} x={84} y={ROW[k] - 31} i={k * 5} tone={k ? "muted" : "accent"}>
              {n}
            </FigLabel>
          ))}
          <FigLabel x={before[0]} y={ROW[0] - 34} align="middle" i={3}>
            12
          </FigLabel>
          <FigLabel x={after[0]} y={ROW[0] - 34} align="middle" tone="accent" i={6}>
            15
          </FigLabel>
        </>
      }
    >
      <Line d={ticksX(range(21, head(0), HEAD), ROW[0], ROW[0] + 7)} weight="soft" />
      {ROW.map((y, k) => (
        <Line key={y} d={`M84 ${y}H504`} weight="faint" i={k * 4} />
      ))}
      <Line d={path(before)} weight="soft" dashed i={4} />
      {before.map((x, k) => (
        <Ring key={k} x={x} y={ROW[k]} r={4} weight="soft" i={3 + k * 4} />
      ))}
      {before.map((x, k) => (
        <Line key={k} d={`M${x} ${ROW[k]}H${after[k]}`} weight="mid" i={6 + k * 4} />
      ))}
      <Line d={path(after) + end} weight="strong" i={8} />
      {after.map((x, k) => (
        <Dot key={k} x={x} y={ROW[k]} r={5} i={8 + k * 4} />
      ))}
      <Pulse d={path(after) + end} dur={8} begin={1} />
      <Pulse d={path(after) + end} dur={8} begin={5} />
    </Figure>
  );
}

/* ---- Agentic AI in Finance -----------------------------------------------
   "Act, observe the result, decide the next action, repeat until the task is
   finished": a loop. What leaves it is a draft, and it leaves only through a
   human approval. */
function Agentic() {
  // Wide enough for its words on the narrowest phone.
  const half = "H482Q512 60 512 90V236Q512 266 482 266";
  const lap = `${half}H158Q128 266 128 236V90Q128 60 158 60H320`;
  const leave = `${half}H114Q84 266 84 296V390Q84 420 54 420H0`;
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          <FigLabel x={320} y={78} align="middle" i={3}>
            act
          </FigLabel>
          <FigLabel x={494} y={156} align="end" i={8}>
            observe the result
          </FigLabel>
          <FigLabel x={320} y={227} align="middle" i={13}>
            decide the next action
          </FigLabel>
          <FigLabel x={108} y={284} i={18}>
            draft
          </FigLabel>
          <FigLabel x={138} y={337} tone="accent" i={22}>
            a human approval
          </FigLabel>
        </>
      }
    >
      <Line d={`M320 60${lap}`} weight="mid" i={0} />
      {/* which way round, for the picture without motion */}
      <Line
        d="M412 54l8 6l-8 6M518 208l-6 8l-6 -8M228 260l-8 6l8 6M122 170l6 -8l6 8"
        weight="mid"
        i={5}
      />
      <Dot x={320} y={60} r={5} i={2} />
      <Dot x={512} y={163} r={5} i={7} />
      <Dot x={320} y={266} r={5} i={12} />
      <Line d="M158 266H114Q84 266 84 296V336" weight="soft" i={16} />
      {/* the gate */}
      <Line d="M44 345H74M94 345H124M44 337V353M124 337V353" weight="strong" i={20} />
      <Ring x={84} y={345} r={8} i={20} />
      <Line d={`M84 353${OUT}`} weight="strong" i={23} />
      <Pulse d={`M320 60${lap}${lap}${leave}`} dur={16} begin={1} />
      <Pulse d={`M320 60${lap}${lap}${leave}`} dur={16} begin={9} />
    </Figure>
  );
}

/* ---- How to Improve Forecast Accuracy ------------------------------------
   Six steps, and the miss gets smaller with each one: it swings to either side
   of the forecast, from above 30 percent to under 5. The upright marks are the
   post's own reading rule for MAPE. */
const C = 300;
const PCT = 5.4; // one percent
const MISS = [36, -27, 19, -12.5, 7.5, -3.5]; // one per step
function Accuracy() {
  const at = MISS.map((m, k) => ({ x: C + m * PCT, y: 72 + k * 52 }));
  // Upright at every end of a swing, so the line touches exactly that much.
  const swing = [{ x: C, y: 36 }, ...at, { x: C, y: 378 }]
    .map((p, k, all) => {
      if (!k) return `M${p.x} ${p.y}`;
      const from = all[k - 1];
      const half = (p.y - from.y) / 2;
      return `C${from.x} ${from.y + half} ${p.x} ${p.y - half} ${p.x} ${p.y}`;
    })
    .join("");
  const end = `V390Q${C} 420 ${C - 30} 420H0`;
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          {[5, 15, 30].map((p) => (
            <FigLabel key={p} x={C + p * PCT} y={4} align="middle">
              {p}%
            </FigLabel>
          ))}
          {at.map(({ y }, k) => (
            <FigLabel key={y} x={0} y={y} level i={4 + k * 4}>
              Step {k + 1}
            </FigLabel>
          ))}
        </>
      }
    >
      <Line d={`M${C} 36V378`} weight="faint" />
      {[5, 15, 30].map((p) => (
        <Line
          key={p}
          d={`M${C - p * PCT} 36V370M${C + p * PCT} 36V370`}
          weight={p === 5 ? "mid" : p === 15 ? "soft" : "faint"}
          dashed
        />
      ))}
      <Line d={swing + end} weight="strong" i={2} />
      {at.map((p, k) => (
        <Dot key={k} x={p.x} y={p.y} r={5} i={4 + k * 4} />
      ))}
      <Pulse d={swing + end} dur={11} begin={1} />
      <Pulse d={swing + end} dur={11} begin={6.5} />
    </Figure>
  );
}

/** By slug, for routes/blog.$slug.tsx. A post without a figure gets the plain hero. */
export const POST_FIGURE: Record<string, ComponentType> = {
  "cut-your-close-cycle-from-11-days-to-4": CloseCycle,
  "picking-a-forecast-algorithm-without-a-data-science-team": PickAlgorithm,
  "what-driver-based-planning-actually-means": Drivers,
  "agentic-ai-in-finance-explained": Agentic,
  "how-to-improve-forecast-accuracy": Accuracy,
};
