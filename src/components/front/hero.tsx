import { Link } from "@tanstack/react-router";
import { budget, cell, group, LINES, NOW, percent, UNIT } from "./model";
import { N, type Vars } from "./parts";
import { useFront } from "./state";

// The first screen: what NashOS is, and a group statement to pick a line from. The line that is
// picked leaves the statement on the left and runs down the page.

export function FrontHero() {
  const { line, cur, posted, send } = useFront();
  const at: Vars = { "--at": LINES.findIndex((l) => l.id === line) };
  return (
    <section className="hp-hero fr-hero">
      <div className="hp-wrap fr-hero-in">
        <p className="fr-kicker">Finance automation software for groups of companies</p>
        <h1>
          Every number, ready for <span className="hp-em">the next question.</span>
        </h1>
        <div className="hp-hero-row">
          <p className="hp-hero-sub">
            NashOS keeps planning, consolidation, forecasting and the close on one model. Open a
            figure, see why it moved and test what comes next.
          </p>
          <div className="hp-hero-cta">
            <Link className="hp-btn hp-btn-primary" to="/try">
              Try with your data
            </Link>
            <Link className="hp-btn hp-btn-ghost" to="/demo">
              Book a demo
            </Link>
          </div>
        </div>
        <div className="fr-sheet" id="from-q-to-d" style={at}>
          <div className="fr-sheet-top">
            <p>
              <b>Pick a line.</b> The page follows it from question to decision.
            </p>
            <p>Example group, November, {UNIT[cur]}</p>
          </div>
          <div className="fr-sheet-in">
            <i className="fr-thread" aria-hidden="true" />
            <table>
              <caption className="sr-only">
                Profit and loss of an example group in November, {UNIT[cur]}. Each line is a button.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Profit and loss</th>
                  <th scope="col">Actual</th>
                  <th scope="col" className="fr-md">
                    Budget
                  </th>
                  <th scope="col">Difference</th>
                  <th scope="col" className="fr-lg">
                    In percent
                  </th>
                  <th scope="col" className="fr-md">
                    Last year
                  </th>
                </tr>
              </thead>
              <tbody>
                {LINES.map((l, i) => {
                  const now = group(l.id, NOW, posted);
                  const plan = budget(l.id);
                  const off = (100 * (now - plan)) / Math.abs(plan);
                  const bar: Vars = { "--v": Math.min(1, Math.abs(off) / 15), "--i": i };
                  return (
                    <tr
                      key={l.id}
                      data-on={l.id === line || undefined}
                      data-total={l.total || undefined}
                      style={bar}
                    >
                      <th scope="row">
                        <button
                          type="button"
                          aria-pressed={l.id === line}
                          onClick={() => send({ set: { line: l.id } })}
                        >
                          {l.name}
                        </button>
                      </th>
                      <td>
                        <N>{cell(now, cur)}</N>
                      </td>
                      <td className="fr-md">{cell(plan, cur)}</td>
                      <td>
                        <N>{cell(now - plan, cur)}</N>
                      </td>
                      <td className="fr-lg">
                        <i className="fr-off" data-good={off > 0 || undefined} aria-hidden="true" />
                        <N>{off < 0 ? `(${percent(off)})` : percent(off)}</N>
                      </td>
                      <td className="fr-md">{cell(group(l.id, NOW - 12, posted), cur)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
