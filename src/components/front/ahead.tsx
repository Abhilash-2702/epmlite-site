import { Link } from "@tanstack/react-router";
import { useId, useMemo } from "react";
import { Band, SectionHead } from "@/components/home/band";
import {
  bestFor,
  forecast,
  LENGTH,
  lineOf,
  METHODS,
  miss,
  money,
  NOW,
  percent,
  RATE,
  round,
  series,
  trials,
  type Choice,
  type Currency,
  type LineId,
  type Posted,
} from "./model";
import { N, Note, upper, type Vars } from "./parts";
import { useFront } from "./state";

const W = 1000;
const H = 400;
const LAST = LENGTH + 11;
const YEARS = ["Two years ago", "Last year", "This year", "Next year"];
const abs = (n: number[]) => n.map(Math.abs);

/** Round values inside the range, in the currency that is shown. */
function ticks(lo: number, hi: number, cur: Currency): number[] {
  const span = (hi - lo) * RATE[cur];
  const ten = 10 ** Math.floor(Math.log10(span / 3));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * ten).find((s) => span / s <= 4.2)!;
  const out: number[] = [];
  for (let v = Math.floor((lo * RATE[cur]) / step + 1) * step; v <= hi * RATE[cur]; v += step)
    out.push(v / RATE[cur]);
  return out;
}

/** Which method each line of a total uses, in one sentence. */
function used(line: LineId, posted: Posted): string {
  const by = new Map<string, string[]>();
  for (const a of lineOf(line).parts) {
    const m = METHODS.find((x) => x.id === bestFor(a, posted))!.name;
    by.set(m, [...(by.get(m) ?? []), lineOf(a).word]);
  }
  return [...by].map(([m, lines]) => `${upper(lines.join(" and "))}: ${m}.`).join(" ");
}

export function AheadBand() {
  const { line, cur, posted, choice, send } = useFront();
  const name = useId();
  const single = lineOf(line).parts.length === 1;
  const best = single ? bestFor(lineOf(line).parts[0], posted) : null;
  const picked: Choice = choice ?? best;

  const list = useMemo(() => {
    const six = METHODS.map((m) => ({ ...m, off: miss(line, posted, m.id) })).sort(
      (a, b) => a.off - b.off,
    );
    if (single) return six;
    const each = { id: null, name: "The best one for each line", how: used(line, posted) };
    return [{ ...each, off: miss(line, posted, null) }, ...six];
  }, [line, posted, single]);
  const now = list.find((m) => m.id === picked)!;
  const worst = Math.max(...list.map((m) => m.off));

  const chart = useMemo(() => {
    const past = abs(series(line, posted));
    const runs = list.map((m) => ({ id: m.id, v: abs(forecast(line, posted, m.id)) }));
    const tests = trials(line, posted, picked).map((t) => ({ from: t.from, v: abs(t.values) }));
    const all = [...past, ...runs.flatMap((r) => r.v), ...tests.flatMap((t) => t.v)];
    const hi = Math.max(...all);
    const lo = Math.min(...all);
    const base = lo > hi * 0.45 ? lo - (hi - lo) * 0.3 : 0;
    const top = hi + (hi - base) * 0.14;
    const x = (t: number) => (t / LAST) * W;
    const y = (v: number) => H - ((v - base) / (top - base)) * H;
    const path = (from: number, v: number[]) =>
      `M${v.map((n, i) => `${x(from + i).toFixed(1)} ${y(n).toFixed(1)}`).join("L")}`;
    return {
      past: path(0, past),
      runs: runs.map((r) => ({ id: r.id, d: path(NOW, [past[NOW], ...r.v]) })),
      tests: tests.map((t) => path(t.from - 1, [past[t.from - 1], ...t.v])),
      ticks: ticks(base, top, cur).map((v) => ({ v, at: (100 * y(v)) / H })),
      dec: (v: number) => ({ left: `${(100 * x(NOW + 1)) / W}%`, top: `${(100 * y(v)) / H}%` }),
      now: (100 * x(NOW)) / W,
    };
  }, [line, posted, list, picked, cur]);

  const dec = Math.abs(forecast(line, posted, picked)[0]);
  return (
    <Band tone="light">
      <SectionHead
        eyebrow="Forecast"
        title={<>What will {lineOf(line).word} be in December?</>}
        lede="NashOS tests six methods on your own past months and starts from the one that missed least on each line. You can take another."
      />
      <div className="fr-ahead">
        <div>
          <p className="fr-big">
            <N>{money(dec, cur)}</N>
            <span>
              The test runs were off by <N>{percent(now.off)}</N> on average.
            </span>
          </p>
          <div className="fr-chart" aria-hidden="true">
            <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" fill="none">
              {chart.runs
                .filter((r) => r.id !== picked)
                .map((r) => (
                  <path key={r.id} className="fr-c-other" d={r.d} />
                ))}
              {chart.tests.map((d, i) => (
                <path key={i} className="fr-c-test" d={d} />
              ))}
              <path className="fr-c-past" d={chart.past} />
              <path
                key={`${line}${picked}`}
                className="fr-c-next"
                pathLength={1}
                d={chart.runs.find((r) => r.id === picked)!.d}
              />
            </svg>
            {chart.ticks.map((t) => (
              <span key={t.v} className="fr-tick" style={{ top: `${t.at}%` }}>
                <b>{round(t.v, cur)}</b>
              </span>
            ))}
            <span className="fr-today" style={{ left: `${chart.now}%` }}>
              November
            </span>
            <span className="fr-dot" style={chart.dec(dec)}>
              <b>December</b>
            </span>
            <div className="fr-years">
              {YEARS.map((y, i) => (
                <span key={y} className={i ? undefined : "fr-md"}>
                  {y}
                </span>
              ))}
            </div>
          </div>
          <ul className="fr-legend" role="list" aria-hidden="true">
            <li data-c="past">What happened</li>
            <li data-c="test">Test runs of the picked method</li>
            <li data-c="next">Forecast</li>
            <li data-c="other">The other methods</li>
          </ul>
        </div>
        <fieldset className="fr-methods">
          <legend>How far each method was off</legend>
          {list.map((m) => {
            const w: Vars = { "--w": m.off / worst };
            return (
              <label key={m.name}>
                <input
                  type="radio"
                  name={name}
                  checked={m.id === picked}
                  onChange={() => send({ set: { choice: m.id === best ? null : m.id } })}
                />
                <span>{m.name}</span>
                <b>{percent(m.off)}</b>
                <i style={w} aria-hidden="true" />
              </label>
            );
          })}
          <p>{now.how}</p>
        </fieldset>
      </div>
      <Note>
        The test: each method stands at six earlier months and forecasts the six that followed.
        Forecasts cover the profit and loss, and nothing reaches your reports before you publish.{" "}
        <Link to="/ai-forecasting-software">More about forecasting</Link>
      </Note>
    </Band>
  );
}
