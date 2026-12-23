import { Link } from "@tanstack/react-router";
import { useMemo, useRef, useState, type PointerEvent } from "react";
import { Band, SectionHead } from "@/components/home/band";
import {
  brief,
  changed,
  lineOf,
  money,
  nextYear,
  RATE,
  round,
  type Change,
  type Currency,
} from "./model";
import { N, Note, upper, type Vars } from "./parts";
import { useFront } from "./state";

const LIMIT = 20;
type Point = [sales: number, costs: number];
const EDGE: Point[] = [
  [-LIMIT, -LIMIT],
  [LIMIT, -LIMIT],
  [LIMIT, LIMIT],
  [-LIMIT, LIMIT],
];
const left = (sales: number) => ((sales + LIMIT) / (2 * LIMIT)) * 100;
const top = (costs: number) => ((LIMIT - costs) / (2 * LIMIT)) * 100;
const spot = ([s, c]: Point) => `${left(s).toFixed(2)} ${top(c).toFixed(2)}`;

/** The part of the field where a * sales + b * costs is at least k. */
function area(a: number, b: number, k: number): Point[] {
  const out: Point[] = [];
  EDGE.forEach((p, i) => {
    const q = EDGE[(i + 1) % 4];
    const v = a * p[0] + b * p[1] - k;
    const w = a * q[0] + b * q[1] - k;
    if (v >= 0) out.push(p);
    if (v < 0 !== w < 0) {
      const t = v / (v - w);
      out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
    }
  });
  return out;
}
/** The line on which a * sales + b * costs is exactly k. */
const level = (a: number, b: number, k: number) =>
  area(a, b, k).filter(
    (p) => Math.abs(a * p[0] + b * p[1] - k) < 1e-6 * (Math.abs(a) + Math.abs(b)),
  );

/** A round distance between the lines, in the currency that is shown. */
function stepFor(range: number, cur: Currency): number {
  const span = range * RATE[cur];
  const ten = 10 ** Math.floor(Math.log10(span / 4));
  return [1, 2, 2.5, 5, 10].map((m) => m * ten).find((s) => span / s <= 4)! / RATE[cur];
}

const move = (n: number) => (n > 0 ? `rise ${n}%` : n < 0 ? `fall ${-n}%` : "stay");

export function WhatIfBand() {
  const { line, cur, posted, choice } = useFront();
  const [by, setBy] = useState<Change>({ sales: 5, costs: 10 });
  // A finger that only scrolls past also touches: the browser then calls the touch off, and what
  // it changed goes back.
  const before = useRef(by);
  const onPointerCancel = () => setBy(before.current);
  const year = useMemo(() => nextYear(posted, choice), [posted, choice]);
  const base = changed(year, line, { sales: 0, costs: 0 });
  const then = changed(year, line, by);
  const sales = changed(year, line, { ...by, costs: 0 }) - base;
  const costs = then - base - sales;
  const a = (changed(year, line, { sales: 100, costs: 0 }) - base) / 100;
  const b = (changed(year, line, { sales: 0, costs: 100 }) - base) / 100;
  const name = lineOf(line).word;
  const diff = then - base;

  const lines = useMemo(() => {
    const range = LIMIT * (Math.abs(a) + Math.abs(b));
    const step = stepFor(range, cur);
    // On a phone every second label along the top goes when the lines are close.
    const close = a !== 0 && step / Math.abs(a) < LIMIT / 2;
    const out: { k: number; p: Point[]; end: Point; tight?: true }[] = [];
    for (let i = -8; i <= 8; i++) {
      const p = level(a, b, i * step);
      if (p.length < 2) continue;
      const end = p.reduce((x, y) => (y[0] + y[1] > x[0] + x[1] ? y : x));
      out.push({ k: i * step, p, end, tight: (close && i % 2 !== 0) || undefined });
    }
    return out;
  }, [a, b, cur]);

  const place = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const on = (v: number) => Math.max(-LIMIT, Math.min(LIMIT, Math.round(v)));
    setBy({
      sales: on(((e.clientX - r.left) / r.width) * 2 * LIMIT - LIMIT),
      costs: on(LIMIT - ((e.clientY - r.top) / r.height) * 2 * LIMIT),
    });
  };
  const at: Vars = { "--x": `${left(by.sales)}%`, "--y": `${top(by.costs)}%` };
  // A label makes room for the point: it goes when the two would touch.
  const free = ({ end }: { end: Point }) =>
    left(end[0]) > 14 &&
    (Math.abs(left(end[0]) - left(by.sales)) > 46 || Math.abs(top(end[1]) - top(by.costs)) > 13);
  const fill = (v: number): Vars => ({ "--v": `${left(v)}%` });
  const signed = (v: number) =>
    v ? `${v < 0 ? "(" : ""}${money(v, cur)}${v < 0 ? ")" : ""}` : "0";

  return (
    <Band tone="navy">
      <SectionHead
        eyebrow="What-if"
        title={
          <>
            What if sales <N>{move(by.sales)}</N> and costs <N>{move(by.costs)}</N>?
          </>
        }
      />
      <div className="fr-two fr-if">
        <div>
          {(["sales", "costs"] as const).map((k) => (
            <label key={k} className="fr-slide">
              <span>
                {k === "sales" ? "Sales" : "Costs"}
                <b>{by[k] > 0 ? `+${by[k]}%` : `${by[k]}%`}</b>
              </span>
              <input
                type="range"
                min={-LIMIT}
                max={LIMIT}
                value={by[k]}
                style={fill(by[k])}
                aria-valuetext={`${upper(k)} ${move(by[k])}`}
                onPointerDown={() => (before.current = by)}
                onPointerCancel={onPointerCancel}
                onChange={(e) => setBy({ ...by, [k]: Number(e.target.value) })}
              />
            </label>
          ))}
          <ul className="fr-if-sum" role="list">
            <li>
              <span>{upper(name)}, next twelve months as forecast</span>
              <N>{money(base, cur)}</N>
            </li>
            <li>
              <span>From sales</span>
              <N>{signed(sales)}</N>
            </li>
            <li>
              <span>From costs</span>
              <N>{signed(costs)}</N>
            </li>
            <li className="fr-sum">
              <span>{upper(name)} in this scenario</span>
              <N>{money(then, cur)}</N>
            </li>
          </ul>
          <p className="fr-if-say">
            {a && b
              ? by.costs
                ? `With costs ${Math.abs(by.costs)}% ${by.costs > 0 ? "higher" : "lower"}, sales ${
                    by.costs > 0 ? "have to rise" : "can fall"
                  } ${Math.abs((b * by.costs) / a).toFixed(1)}% for ${name} to stay where it is.`
                : `One percent of sales is worth ${money(a, cur)} of ${name}, one percent of costs ${money(b, cur)}.`
              : `${upper(name)} ${lineOf(line).plural ? "follow" : "follows"} ${a ? "sales" : "costs"}: one percent is worth ${money(a || b, cur)}.`}
          </p>
        </div>
        <div className="fr-field-box" aria-hidden="true">
          <span className="fr-axis" data-of="costs">
            Costs
          </span>
          <div
            className="fr-field"
            style={at}
            onPointerDown={(e) => {
              before.current = by;
              e.currentTarget.setPointerCapture(e.pointerId);
              place(e);
            }}
            onPointerCancel={onPointerCancel}
            onPointerMove={(e) => {
              if (e.currentTarget.hasPointerCapture(e.pointerId)) place(e);
            }}
          >
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
              <polygon points={area(a, b, 0).map(spot).join(" ")} />
              {lines.map((l) => (
                <path
                  key={l.k}
                  data-zero={l.k === 0 || undefined}
                  d={`M${l.p.map(spot).join("L")}`}
                />
              ))}
            </svg>
            {lines.filter(free).map((l) => (
              <em
                key={l.k}
                data-zero={l.k === 0 || undefined}
                data-tight={l.tight}
                data-edge={l.end[1] >= LIMIT - 0.01 ? "top" : "right"}
                style={{ left: `${left(l.end[0])}%`, top: `${top(l.end[1])}%` }}
              >
                {l.k === 0 ? "as forecast" : `${l.k > 0 ? "+" : "−"}${round(l.k, cur)}`}
              </em>
            ))}
            <i className="fr-cross" />
            <span
              className="fr-spot"
              data-left={by.sales > 7 || undefined}
              data-low={by.costs > 15 || undefined}
            >
              <N>{diff ? `${diff > 0 ? "+" : "−"}${brief(diff, cur)}` : "as forecast"}</N>
            </span>
          </div>
          <span className="fr-axis" data-of="sales">
            Sales
          </span>
        </div>
      </div>
      <Note>
        Every point on a thin line gives the same {name}. Cost of sales moves with sales. In NashOS
        a what-if is a scenario of its own next to budget and forecast, and nothing is saved before
        you confirm it. <Link to="/demo">See it on a larger example</Link>
      </Note>
    </Band>
  );
}
