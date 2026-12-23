import type { CSSProperties, ReactNode } from "react";

// What the four drivers of an industry page drive. Each plan takes the places of the
// sliders, 0 to 100, and works its picture out from them with that trade's own rule:
// more churn is less ARR, bench days are fees not earned, a worse yield makes every
// unit dearer. The factors are set so that the highest plan just fits its place. The
// pages give no values, so none is printed. Dashed is the plan as it stood before the
// change. The boxes are HTML, so a plan fits a tall place beside the sliders and a low
// one above them.

type PlanProps = { at: number[]; rest: number[] };
export type Plan = (p: PlanProps) => ReactNode;

const pct = (share: number) => `${Math.round(share * 1000) / 10}%`;
const box = (s: CSSProperties) => s;

/* ---------- /for/saas ---------- */

/** ARR over twelve months: new logos at their contract value, less churn, plus expansion. */
const arr = ([logos, acv, churn, expansion]: number[]) => {
  const won = 0.042 * (0.62 + 0.0038 * logos) * (0.62 + 0.0038 * acv);
  let total = 0.3;
  return Array.from(
    { length: 12 },
    () => (total = total * (1 + 0.00026 * (expansion - churn)) + won),
  );
};

export const ArrPlan: Plan = ({ at, rest }) => {
  const before = arr(rest);
  return (
    <span className="pg-ind-months">
      {arr(at).map((v, k) => (
        <span key={k}>
          <i style={box({ height: pct(v) })} />
          <b style={box({ height: pct(before[k]) })} />
        </span>
      ))}
    </span>
  );
};

/* ---------- /for/consulting ---------- */

/** Working days are not the same in every month. */
const DAYS = [1, 0.94, 1.05, 1, 0.96, 1.02, 0.9, 0.78, 1.04, 1.06, 0.98, 0.74];

/** Fees against what the people cost, who are paid whether they are on a project or not. */
const fees = ([hours, rate, count, bench]: number[]) => {
  const people = 0.68 + 0.0022 * count;
  const earned = people * (0.62 + 0.0025 * hours - 0.0026 * bench) * (0.95 + 0.0022 * rate);
  return { cost: people * 0.46, months: DAYS.map((d) => earned * d) };
};

/** What stands above the line of the cost is the margin; what is missing up to it is a loss. */
export const MarginPlan: Plan = ({ at, rest }) => {
  const { cost, months } = fees(at);
  const before = fees(rest).months;
  return (
    <span className="pg-ind-months pg-ind-fees">
      {months.map((v, k) => (
        <span key={k}>
          <i style={box({ height: pct(Math.min(v, cost)) })} />
          <i style={box({ bottom: pct(cost), height: pct(Math.max(v - cost, 0)) })} />
          {v < cost ? <s style={box({ bottom: pct(v), height: pct(cost - v) })} /> : null}
          <b style={box({ height: pct(before[k]) })} />
        </span>
      ))}
      <u style={box({ bottom: pct(cost) })} />
    </span>
  );
};

/* ---------- /for/manufacturing, /for/hardware ---------- */

/** What one good unit costs, as a share of its price, and how many are made. */
const unit = ([bom, supplier, yields, volume]: number[]) => ({
  cost: ((0.27 + 0.004 * bom) * (0.86 + 0.0034 * supplier)) / (0.6 + 0.004 * yields),
  good: 0.6 + 0.004 * yields,
  volume: 0.25 + 0.0075 * volume,
});

/** One SKU as an area: the price is its height, the volume its width. The lit part is the margin. */
export const SkuPlan: Plan = ({ at, rest }) => {
  // The dearest unit costs a third more than its price; that has to fit in.
  const price = 0.74;
  const now = unit(at);
  const was = unit(rest);
  const top = (cost: number) => pct(Math.min(cost, 1) * price);
  return (
    <span className="pg-ind-sku">
      <i style={box({ width: pct(now.volume), height: top(now.cost) })} />
      <i
        style={box({
          width: pct(now.volume),
          bottom: top(now.cost),
          height: pct(Math.max(1 - now.cost, 0) * price),
        })}
      />
      {now.cost > 1 ? (
        <s
          style={box({
            width: pct(now.volume),
            bottom: pct(price),
            height: pct((now.cost - 1) * price),
          })}
        />
      ) : null}
      <b
        style={box({
          width: pct(was.volume),
          bottom: top(was.cost),
          height: pct((1 - was.cost) * price),
        })}
      />
      <u style={box({ bottom: pct(price) })} />
    </span>
  );
};

/** One run of devices: each is tinted as far as it costs, the rest of it is margin. Open: it did not pass. */
export const RunPlan: Plan = ({ at }) => {
  const { cost, good, volume } = unit(at);
  const made = Math.round(30 * volume);
  const passed = Math.round(made * good);
  return (
    <span className="pg-ind-run">
      {Array.from({ length: 30 }, (_, k) => (
        <span key={k} className={k < passed ? "pg-ind-ok" : k < made ? "pg-ind-lost" : undefined}>
          {k < passed ? (
            <>
              <i style={box({ height: pct(Math.min(cost, 1)) })} />
              <i style={box({ height: pct(Math.max(1 - cost, 0)), bottom: "auto", top: 0 })} />
            </>
          ) : null}
        </span>
      ))}
    </span>
  );
};
