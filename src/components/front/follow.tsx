import { LINES, lineOf, money, RATE, type Currency, type LineId } from "./model";
import { gap, N, upper } from "./parts";
import { useFront } from "./state";

// The bar at the lower edge of the window while the bands about the figure are in view. It says
// which line the page follows and lets the visitor change it, the way the application does.

export function FollowBar() {
  const { line, cur, posted, send } = useFront();
  const { now, diff, way } = gap(line, posted);
  const n = posted.length;
  return (
    <div className="fr-follow hp-navy">
      <div className="hp-wrap">
        <label>
          <span>Line</span>
          <select value={line} onChange={(e) => send({ set: { line: e.target.value as LineId } })}>
            {LINES.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Currency</span>
          <select value={cur} onChange={(e) => send({ set: { cur: e.target.value as Currency } })}>
            {(Object.keys(RATE) as Currency[]).map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <p>
          <N className="fr-md">{money(now, cur)}</N>
          <N className="fr-sm">{money(now, cur).replace(/^\$|^[A-Z]{3} /, "")}</N>
          <span className="fr-md">
            {way === "on" ? "on budget" : `${money(diff, cur)} ${way} budget`}
          </span>
          {n > 0 ? (
            <span className="fr-lg">{n === 1 ? "1 change posted" : `${n} changes posted`}</span>
          ) : null}
        </p>
        <p className="sr-only" role="status">
          {`${upper(lineOf(line).word)} in November: ${money(now, cur)}, ${
            way === "on" ? "on budget" : `${money(diff, cur)} ${way} budget`
          }.`}
        </p>
      </div>
    </div>
  );
}
