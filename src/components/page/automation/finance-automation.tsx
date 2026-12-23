import "@/styles/pages/automation.css";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { Dot, FigLabel, Figure, Line, Ring, Sheet } from "../figure";
import { Lead, Meta, Pair, State, T, Text, Was } from "../landing/parts";

// The parts of /finance-automation-software. The page says one thing in four
// ways: automation can sit on the screen or on the data. So the two layers lie on
// each other, the jobs of a close stand on the data layer from the first pull to the
// forecast, the first ones to automate hang on one line in their order, and RPA and
// the agent answer the same four questions side by side.

/** One paragraph: what it is, the question, and the two layers as two strata. */
export function Strata({
  state,
  question,
  layers,
}: {
  state: string;
  question: string;
  layers: [screen: Layer, data: Layer];
}) {
  return (
    <div className="pg-fa-layers">
      <State>{state}</State>
      <p className="pg-fa-question">
        <Lead>{question}</Lead>
      </p>
      <div className="pg-fa-strata">
        {layers.map((l) => (
          <p key={l.lead}>
            <Lead>{l.lead}</Lead>{" "}
            <span>
              <T>{l.rest}</T>
            </span>
          </p>
        ))}
      </div>
    </div>
  );
}
export type Layer = { lead: string; rest: string };

// ---------- the jobs of a close, standing on the data layer ----------

// Three drawings of one size. Side by side they are one: the layer and the line in it
// run on from each to the next. What stands on the layer is tied to that line.
const PART = { w: 380, h: 190 };
const TOP = 30; // where the things begin, under their names
const GROUND = 134; // the top of the data layer
const FLOW = 162; // the line in it

const order = (i: number) => ({ "--i": i }) as CSSProperties;
const Tie = ({ x, y }: { x: number; y: number }) => (
  <Line d={`M ${x} ${y} V ${FLOW}`} weight="soft" still />
);

// Files, one under the other, each with its name on it.
const DOC = { w: 58, h: 28 };
const docY = (k: number) => TOP + k * (DOC.h + 6);
const Docs = ({ x, n, i }: { x: number; n: number; i: number }) => (
  <>
    <Tie x={x + DOC.w / 2} y={docY(n - 1) + DOC.h} />
    {Array.from({ length: n }, (_, k) => (
      <Sheet key={k} x={x} y={docY(k)} {...DOC} r={3} weight="mid" i={i + k} />
    ))}
    <Dot x={x + DOC.w / 2} y={FLOW} r={3.5} i={i + n} />
  </>
);
const DocNames = ({ x, names, i }: { x: number; names: string[]; i: number }) => (
  <div className="pg-fa-docs">
    {names.map((name, k) => (
      <FigLabel key={name} x={x + DOC.w / 2} y={docY(k) + DOC.h / 2} align="middle" i={i + k}>
        {name}
      </FigLabel>
    ))}
  </div>
);

// What lands by itself in one week: one dot is one pull. At 168 of them the dots are a bar.
const PULLS = [
  { name: "hourly", n: 168 },
  { name: "nightly", n: 7 },
  { name: "weekly", n: 1 },
];
const UPLOADS = ["Excel", "CSV"];

/** What comes in. */
function Pulls() {
  const [reach, step, files] = [88, 92, 280];
  return (
    <Figure
      {...PART}
      className="pg-fa-part"
      labels={
        <>
          {PULLS.map((p, k) => (
            <FigLabel key={p.name} x={k * step} y={0} i={k}>
              {p.name}
            </FigLabel>
          ))}
          <DocNames x={files} names={UPLOADS} i={3} />
        </>
      }
    >
      {PULLS.map((p, k) => {
        const x = 4 + k * step;
        const each = reach / p.n;
        return (
          <g key={p.name}>
            <Tie x={x} y={TOP} />
            {p.n > reach ? (
              <path
                d={`M ${x} ${TOP + 3.5} v ${reach - 7}`}
                className="pg-l pg-l-strong pg-l-fade pg-fa-pulls"
                style={order(k)}
              />
            ) : (
              Array.from({ length: p.n }, (_, d) => (
                <Dot key={d} x={x} y={TOP + each * (d + 0.5)} r={3.5} i={k + d / 2} />
              ))
            )}
            <Dot x={x} y={FLOW} r={3.5} i={4 + k} />
          </g>
        );
      })}
      <Line d={`M 4 ${FLOW} H ${PART.w}`} weight="strong" i={4} />
      <Docs x={files} n={UPLOADS.length} i={3} />
    </Figure>
  );
}

// From the sum of the books to the group. Each bar is [lower edge, upper edge, the level it
// ends on], measured from the layer. The four steps between the two totals stand for the four
// computations the sentence names.
const BRIDGE = [
  [0, 92, 92],
  [62, 92, 62],
  [48, 62, 48],
  [48, 57, 57],
  [57, 70, 70],
  [0, 70, 70],
];

/** What is computed. */
function Bridge() {
  const [bar, step] = [28, 58];
  return (
    <Figure
      {...PART}
      className="pg-fa-part"
      labels={
        <FigLabel x={0} y={0} i={6}>
          consolidation bridge
        </FigLabel>
      }
    >
      {BRIDGE.map(([low, high, level], k) => {
        const x = k * step;
        const total = low === 0;
        return (
          <g key={x}>
            {total ? null : <Tie x={x + bar / 2} y={GROUND - low} />}
            {k < BRIDGE.length - 1 ? (
              <Line d={`M ${x + bar} ${GROUND - level} h ${step - bar}`} weight="mid" i={7 + k} />
            ) : null}
            <rect
              x={x}
              y={GROUND - high}
              width={bar}
              height={high - low}
              className={`pg-l-fade ${total ? "pg-fa-total" : "pg-fa-step"}`}
              style={order(6 + k)}
            />
          </g>
        );
      })}
      <Line d={`M 0 ${FLOW} H ${PART.w}`} weight="strong" i={8} />
      {[1, 2, 3, 4].map((k) => (
        <Ring key={k} x={k * step + bar / 2} y={FLOW} i={9 + k} />
      ))}
    </Figure>
  );
}

const MOVERS = [104, 70, 45, 27, 14];
const EXPORTS = ["CSV", "Excel", "PDF"];
// Fifteen forecasts from one point; the best one is the strong line.
const FAN = { x: 278, y: 62, to: 376, n: 15, best: 4, step: 6 };

/** What comes out: the movers in order of size, a file, and the best of fifteen forecasts. */
function Results() {
  const files = 152;
  const ray = (k: number) => {
    const y = FAN.y + (k - FAN.best) * FAN.step;
    return `C ${FAN.x + 40} ${FAN.y} ${FAN.x + 56} ${y} ${FAN.to} ${y}`;
  };
  const up = FAN.x - 14;
  return (
    <Figure
      {...PART}
      className="pg-fa-part"
      labels={
        <>
          <FigLabel x={0} y={0} i={12}>
            movers
          </FigLabel>
          <DocNames x={files} names={EXPORTS} i={14} />
          <FigLabel x={PART.w} y={0} align="end" i={18}>
            15 algorithms
          </FigLabel>
          <div className="pg-fa-docs">
            <FigLabel x={PART.w - 10} y={FLOW} align="end" tone="accent" i={20}>
              data layer
            </FigLabel>
          </div>
        </>
      }
    >
      {MOVERS.map((w, k) => (
        <rect
          key={w}
          x={0}
          y={TOP + k * 18}
          width={w}
          height={10}
          className={`pg-l-fade ${k ? "pg-fa-step" : "pg-fa-total"}`}
          style={order(12 + k)}
        />
      ))}
      <Tie x={4} y={TOP + 82} />
      <Dot x={4} y={FLOW} r={3.5} i={14} />
      <Docs x={files} n={EXPORTS.length} i={14} />
      {Array.from({ length: FAN.n }, (_, k) =>
        k === FAN.best ? null : <Line key={k} d={`M ${FAN.x} ${FAN.y} ${ray(k)}`} i={18 + k / 3} />,
      )}
      <Line
        d={
          `M 0 ${FLOW} H ${up - 14} Q ${up} ${FLOW} ${up} ${FLOW - 14}` +
          ` V ${FAN.y + 14} Q ${up} ${FAN.y} ${FAN.x} ${FAN.y} ${ray(FAN.best)}`
        }
        weight="strong"
        i={12}
      />
      <Dot x={FAN.to} y={FAN.y} r={3.5} i={26} />
    </Figure>
  );
}

const PARTS = [Pulls, Bridge, Results];

export type Job = { what: string; how: string };

/**
 * One paragraph: its claim, then the jobs of a close in the order of the text, in three
 * groups (what comes in, what is computed, what comes out), each under its stretch of the
 * drawing.
 */
export function Jobs({ state, groups }: { state: string; groups: [Job[], Job[], Job[]] }) {
  return (
    <div className="pg-fa-jobs">
      <State>{state}</State>
      <div className="pg-fa-run">
        {groups.map((jobs, i) => {
          const Drawing = PARTS[i];
          return (
            <div key={jobs[0].what}>
              <Drawing />
              {jobs.map((j) => (
                <p key={j.what}>
                  <strong>
                    <T>{j.what}</T>
                  </strong>{" "}
                  <T>{j.how}</T>
                </p>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** The safeguards a paragraph lists, one under the other. */
export function Guards({ items }: { items: string[] }) {
  return items.map((it) => (
    <Fragment key={it}>
      <span className="pg-fa-guard">
        <T>{it}</T>
      </span>{" "}
    </Fragment>
  ));
}

export type FirstJob = {
  title: string;
  /** Where the job stands, or `from` what `to` what it goes. */
  meta?: string;
  from?: string;
  to?: string;
  body: string;
  /** What is announced, not shipped: it hangs on an open node of its own. */
  planned?: string;
};

/** What to automate first, second, third. The first two go together: one thick line joins them. */
export function PaybackLine({ items }: { items: FirstJob[] }) {
  return (
    <ol className="pg-fa-seq" role="list">
      {items.map((it) => (
        <li key={it.title}>
          <h3>{it.title}</h3>
          {it.meta ? <Meta>{it.meta}</Meta> : null}
          {it.from && it.to ? <Pair text from={it.from} to={it.to} /> : null}
          <p className="pg-ln-t">
            <T>{it.body}</T>
            {it.planned ? (
              <>
                {" "}
                <span className="pg-fa-planned">
                  <T>{it.planned}</T>
                </span>
              </>
            ) : null}
          </p>
        </li>
      ))}
    </ol>
  );
}

export type VersusRow = {
  title: string;
  /** The half of the headline that names the old way. */
  not?: string;
  meta: string;
  /** What RPA does; without it the row is only about the agent. */
  old?: string;
  agent: string;
};

/** Two ways of working under the same four headings. Each text stays one paragraph. */
export function Versus({
  heads,
  rows,
}: {
  heads: [old: string, agent: string];
  rows: VersusRow[];
}) {
  return (
    <div className="pg-fa-vs">
      <div className="pg-fa-vs-head" aria-hidden="true" data-words-skip>
        <span />
        <span>{heads[0]}</span>
        <span>{heads[1]}</span>
      </div>
      {rows.map((r) => (
        <article key={r.title}>
          <div className="pg-fa-vs-what">
            <h3>
              {r.not ? `${r.title} ` : r.title}
              {r.not ? <Was>{r.not}</Was> : null}
            </h3>
            <Meta>{r.meta}</Meta>
          </div>
          {r.old ? (
            <p>
              <Side label={heads[0]}>{`${r.old} `}</Side>
              <Side label={heads[1]}>{r.agent}</Side>
            </p>
          ) : (
            <Text>{r.agent}</Text>
          )}
        </article>
      ))}
    </div>
  );
}

function Side({ label, children }: { label: string; children: string }): ReactNode {
  return (
    <span className="pg-fa-side" data-label={label}>
      <T>{children}</T>
    </span>
  );
}
