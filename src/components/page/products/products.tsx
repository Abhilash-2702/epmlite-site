import "@/styles/pages/products.css";
import type { ReactNode } from "react";
import { Head } from "../blocks";
import { noBreak } from "../no-break";
import { usePlayOnce } from "../play-once";
import { DX, DY, HALF, ORDER, PILLARS, TOP } from "./pillars";

// The blocks of /products. The page says what its nine pillars do in full sentences.
// Here the sentence itself is the drawing: it is cut into pieces, and each piece stands
// where it belongs on the screen, the tree, the formula or the scale it speaks of. It
// is still one paragraph with one text in one order. Every drawing that has no words of
// the text in it is aria-hidden.

/* ---------- the nine pillars, counted down the page ---------- */

/** A box seen from its front corner, in one path: the outline, then the three edges
    inside it, drawn in the same direction so that the fill has no hole. */
const box = (x: number, y: number, half: number, high: number) => {
  const at = (dx: number, dy: number) => `${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}`;
  const deep = half / 2;
  return (
    `M${at(-half, 0)}L${at(0, -deep)}L${at(half, 0)}` +
    `L${at(half, high)}L${at(0, high + deep)}L${at(-half, high)}Z` +
    `M${at(half, 0)}L${at(0, deep)}L${at(-half, 0)}M${at(0, deep)}L${at(0, high + deep)}`
  );
};

/**
 * A section's head. At its end stands the hero's cube once more, small: the pillars
 * from `from` to `to` are the ones this section tells of.
 */
export function PillarHead({
  eyebrow,
  title,
  caption,
  from,
  to,
}: {
  eyebrow: string;
  title: ReactNode;
  caption: string;
  from: number;
  to: number;
}) {
  const here = ORDER.slice(from - 1, to);
  return (
    <div className="pg-pr-head">
      <Head eyebrow={eyebrow} title={title} caption={caption} />
      <svg viewBox="48 2 384 290" aria-hidden="true" focusable="false">
        <path d={box(TOP.x, TOP.y + DY, DX, 30)} />
        {PILLARS.map((p) => (
          <path
            key={p.key}
            className={here.includes(p.key) ? "pg-pr-on" : undefined}
            d={box(p.x, p.top, HALF, p.foot - p.top)}
          />
        ))}
      </svg>
    </div>
  );
}

function Art({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  return (
    <svg
      className="pg-pr-art"
      viewBox={`0 0 ${w} ${h}`}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/* ---------- reporting ---------- */

// Bar and budget mark, in percent of the track. A drawing, no amounts: some are ahead
// of the budget and some are behind.
const CARDS: [string, number, number][] = [
  ["Revenue,", 74, 62],
  ["Gross Profit,", 50, 58],
  ["EBITDA,", 68, 60],
  ["Net Income,", 49, 56],
  ["COGS,", 58, 64],
  ["OPEX.", 71, 60],
];

const CHARTS: [string, ReactNode][] = [
  [
    "Monthly trend,",
    <>
      <path className="pg-pr-l1" d="M0 63.5H120" />
      <path className="pg-pr-l1" strokeDasharray="3 4" d="M0 50L40 43L80 34L120 24" />
      <path className="pg-pr-l3" d="M0 52L20 40L40 45L60 30L80 34L100 18L120 12" />
    </>,
  ],
  [
    "regional breakdown,",
    [112, 78, 58, 32].map((w, i) => (
      <rect
        key={w}
        className="pg-pr-fill"
        x={0}
        y={6 + i * 15}
        width={w}
        height={8}
        rx={1.5}
        opacity={[1, 0.75, 0.55, 0.4][i]}
      />
    )),
  ],
  [
    "P&L waterfall,",
    <>
      <path className="pg-pr-l1" d="M0 63.5H120M16 8.5H26M42 30.5H52M68 43.5H78M94 37.5H104" />
      <path className="pg-pr-fill" d="M0 8h16v55h-16zM104 37h16v26h-16z" />
      <path className="pg-pr-l3" d="M26 8.5h16v22h-16zM52 30.5h16v13h-16z" />
      <path className="pg-pr-fill" opacity={0.6} d="M78 37h16v7h-16z" />
    </>,
  ],
  [
    "cost-structure pie.",
    <>
      <path className="pg-pr-fill" d="M34 34V5A29 29 0 0 1 42.96 61.58Z" />
      <path className="pg-pr-fill" opacity={0.55} d="M34 34L42.96 61.58A29 29 0 0 1 6.42 42.96Z" />
      <path className="pg-pr-fill" opacity={0.28} d="M34 34L6.42 42.96A29 29 0 0 1 34 5Z" />
      <path className="pg-pr-cut" d="M34 34V5M34 34L42.96 61.58M34 34L6.42 42.96" />
    </>,
  ],
];

/** One total, three branches, twelve leaves. */
const tree = (x: number) => (
  <g key={x}>
    <path
      className="pg-pr-l2"
      d={
        `M${x} 0V58M${x - 30} 58V42Q${x - 30} 26 ${x - 14} 26H${x + 14}Q${x + 30} 26 ${x + 30} 42V58` +
        [-30, 0, 30]
          .flatMap((d) => [-9, -3, 3, 9].map((e) => `M${x + d} 58L${x + d + e} 86`))
          .join("")
      }
    />
    {[-30, 0, 30].flatMap((d) =>
      [-9, -3, 3, 9].map((e) => (
        <circle key={`${d} ${e}`} className="pg-pr-fill" cx={x + d + e} cy={88} r={1.9} />
      )),
    )}
  </g>
);

export function Reporting() {
  const [ref, play] = usePlayOnce<HTMLDivElement>();
  return (
    <div className="pg-pr-frame pg-pr-pair pg-pr-wide-l" ref={ref} data-play={play}>
      <article className="ns-navy">
        <h3>Executive Dashboard</h3>
        <p>
          <span className="pg-pr-cards">
            {CARDS.map(([name, bar, budget]) => (
              <span key={name}>
                {`${name} `}
                <i aria-hidden="true">
                  <b style={{ width: `${bar}%` }} />
                  <b style={{ left: `${budget}%` }} />
                </i>
              </span>
            ))}
          </span>
          <span className="pg-pr-key">{"Variance vs Budget on every card. "}</span>
          <span className="pg-pr-charts">
            {CHARTS.map(([name, art]) => (
              <span key={name}>
                <Art w={120} h={68}>
                  {art}
                </Art>
                {`${name} `}
              </span>
            ))}
          </span>
          <span className="pg-pr-text">
            {noBreak(
              "Or build your own in Designer: drag fields onto a canvas for custom dashboards and data-entry forms, no model-builder team required.",
            )}
          </span>
        </p>
      </article>
      <article className="pg-pr-drill">
        <h3>
          {"P&L · "}
          <span className="pg-nb">Balance Sheet ·</span> <span className="pg-nb">Cash Flow</span>
        </h3>
        <p>
          <span className="pg-pr-say">{"Drill from rollups "}</span>
          <span className="pg-pr-roots">
            <span>{"(TOTAL_PL, "}</span>
            <span>{"TOTAL_BS, "}</span>
            <span>{"TOTAL_CF) "}</span>
          </span>
          <Art w={300} h={92}>
            {[50, 150, 250].map(tree)}
          </Art>
          <span className="pg-pr-say">{"to leaves. "}</span>
          <span className="pg-pr-facts">
            <span>{"Multi-currency. "}</span>
            <span>{"CSV / Excel / PDF export from any view. "}</span>
            <span>{noBreak("Backed by a 10-dimension cube.")}</span>
          </span>
        </p>
      </article>
    </div>
  );
}

/* ---------- planning ---------- */

// One account in one period is adjusted (the third row, the sixth month); the total in
// the last row of the same month moves with it.
const ROWS = 5;
const MONTHS = 12;
const HIT = 2 * MONTHS + 5;
const TOTAL = 4 * MONTHS + 5;

export function Planning() {
  const [ref, play] = usePlayOnce<HTMLDivElement>();
  return (
    <div className="pg-pr-frame">
      <article className="pg-pr-driver">
        <h3>Driver-Based Planning</h3>
        <p>
          <span className="pg-pr-text">
            {"Mark any account as a driver (FTE, units, %, hours). Build formulas like "}
          </span>
          <span className="pg-pr-formula">
            <span>SALARIES_ENG</span> <span>= HEADCOUNT_ENG</span>{" "}
            <span>
              × −10000<small>.</small>
            </span>{" "}
          </span>
          <span className="pg-pr-say pg-pr-into">
            Top-down assumptions flow into P&amp;L automatically.
          </span>
        </p>
      </article>
      <article className="pg-pr-what" ref={ref} data-play={play}>
        <h3>What-If Scenarios</h3>
        <p>
          <span className="pg-pr-text">
            {"Percent / absolute / override adjustments at any "}
            <span className="pg-nb">account × period.</span>{" "}
          </span>
          <span className="pg-pr-grid" aria-hidden="true">
            {Array.from({ length: ROWS * MONTHS }, (_, i) => (
              <i
                key={i}
                className={i === HIT ? "pg-pr-hit" : i === TOTAL ? "pg-pr-sum" : undefined}
              />
            ))}
          </span>
          <span className="pg-pr-text">{"Save scenarios, compare, delete when done. "}</span>
          <span className="pg-pr-second">
            {"Variance results in "}
            <b>
              {"<1 "}
              <small>second.</small>
            </b>
          </span>
        </p>
      </article>
    </div>
  );
}

/* ---------- forecasting and the agent ---------- */

// A question ends in an answer; a change ends in a draft card.
const ASKS: { text: string; draft?: boolean }[] = [
  { text: '"What\'s our runway?"' },
  { text: '"Hire 3 engineers and show the impact."' },
  { text: '"Update JPY rate to 150."', draft: true },
];

// Fifteen algorithms, fifteen forecasts from the same day. Three are compared side by
// side, and one of them wins.
const FAN = [
  "M190 112C260 122 330 -10 520 10",
  "M190 112C260 109 330 20 520 30",
  "M190 112C260 115 330 38 520 35",
  "M190 112C260 127 330 80 520 52",
  "M190 112C260 95 330 82 520 63",
  "M190 112C260 106 330 56 520 76",
  "M190 112C260 121 330 119 520 89",
  "M190 112C260 151 330 117 520 98",
  "M190 112C260 140 330 108 520 112",
  "M190 112C260 96 330 152 520 126",
  "M190 112C260 153 330 138 520 142",
  "M190 112C260 140 330 162 520 153",
  "M190 112C260 114 330 150 520 160",
  "M190 112C260 148 330 195 520 179",
  "M190 112C260 113 330 193 520 190",
];
const COMPARED = [4, 6, 9];
const WINNER = 6;

export function AgentAndForecast() {
  const [ref, play] = usePlayOnce<HTMLDivElement>();
  return (
    <div className="pg-pr-frame pg-pr-pair" ref={ref} data-play={play}>
      <article className="ns-navy">
        <h3>AI Agent</h3>
        <p>
          <span className="pg-pr-say">
            {"Plain-English chat with 45+ tools that cover the day-to-day work. "}
          </span>
          <span className="pg-pr-asks">
            <span className="pg-pr-key">{"Ask: "}</span>
            {ASKS.map((a) => (
              <span key={a.text} className={a.draft ? "pg-pr-ask pg-pr-draft" : "pg-pr-ask"}>
                {`${a.text} `}
                <i aria-hidden="true">
                  <b />
                </i>
              </span>
            ))}
          </span>
          <span className="pg-pr-text">{"Every write Nash proposes produces a draft card. "}</span>
          <strong className="pg-pr-say">
            {"Nothing the LLM says "}
            <span className="pg-nb">auto-mutates</span> the database.
          </strong>
        </p>
      </article>
      <article>
        <h3>Forecasting · 15 algorithms</h3>
        <div className="pg-pr-fan ns-navy">
          <Art w={520} h={210}>
            <path
              className="pg-pr-l2"
              d="M0 150L24 138L48 146L72 128L96 134L120 118L144 126L168 108L190 112"
            />
            <path className="pg-pr-l1" strokeDasharray="2 5" d="M190 0V210" />
            <g className="pg-pr-futures">
              {FAN.map((d, i) =>
                i === WINNER ? null : (
                  <path key={d} className={COMPARED.includes(i) ? "pg-pr-l2" : "pg-pr-l1"} d={d} />
                ),
              )}
              <path className="pg-pr-l3 pg-pr-winner" d={FAN[WINNER]} />
              {COMPARED.map((i) => (
                <circle
                  key={i}
                  className="pg-pr-fill"
                  cx={520}
                  cy={FAN[i].split(" ").pop()}
                  r={i === WINNER ? 5 : 3}
                />
              ))}
            </g>
            <circle className="pg-pr-node" cx={190} cy={112} r={4.5} />
          </Art>
        </div>
        <p>
          <span className="pg-pr-text">
            {
              "Including Linear / Poly Regression, ARIMA / SARIMA, Ridge / Lasso, Random Forest, Gradient Boosting, Neural Net, "
            }
            <span className="pg-nb">Holt-Winters,</span> Exponential Smoothing.{" "}
          </span>
          <span className="pg-pr-key">{"R² / RMSE / MAE / MAPE per run. "}</span>
          <span className="pg-pr-say">
            {"Compare "}
            <span className="pg-nb">2–5 algos</span> <span className="pg-nb">side-by-side</span>
            {" and save the winner's forecast into a scenario."}
          </span>
        </p>
      </article>
    </div>
  );
}

/* ---------- operations ---------- */

const RULES: [ReactNode, ReactNode][] = [
  [
    "Variance vs Budget,",
    <>
      <path className="pg-pr-l2" strokeDasharray="3 4" d="M0 10H96" />
      <path className="pg-pr-l3" d="M0 14L24 12L48 18L72 28L96 40" />
    </>,
  ],
  [
    "YoY change,",
    <>
      <path className="pg-pr-l2" d="M0 40C24 38 34 28 48 30S80 25 96 22" />
      <path className="pg-pr-l3" d="M0 30C24 26 34 13 48 18S80 10 96 4" />
    </>,
  ],
  [
    <>
      Statistical anomaly <span className="pg-nb">(z-score),</span>
    </>,
    <>
      <path className="pg-pr-l2" strokeDasharray="3 4" d="M0 16H96M0 40H96" />
      <path className="pg-pr-l3" d="M0 30L13 26L27 32L40 27L53 31L64 4L75 28L85 32L96 27" />
      <circle className="pg-pr-fill" cx={64} cy={4} r={3.5} />
    </>,
  ],
  [
    "Magnitude.",
    <>
      <path className="pg-pr-l2" d="M0 43.5H96M8 43V33M24 43V28M40 43V34M72 43V31M88 43V27" />
      <path className="pg-pr-l3" strokeWidth={3} d="M56 43V3" />
    </>,
  ],
];

const RANKED = [100, 64, 37, 18];
const ROLES = ["viewer ·", "analyst ·", "planner ·", "admin,"];

export function Operations() {
  return (
    <div className="pg-pr-frame pg-pr-spec">
      <article>
        <h3>Alerts</h3>
        <p>
          <span className="pg-pr-lead">{"4 rule types: "}</span>
          <span className="pg-pr-rules">
            {RULES.map(([name, art], i) => (
              <span key={i}>
                <Art w={96} h={46}>
                  {art}
                </Art>
                {name}{" "}
              </span>
            ))}
          </span>
          <span className="pg-pr-two pg-pr-levels">
            <span>
              {"Configurable "}
              <span className="pg-pr-lv">{"info / "}</span>
              <span className="pg-pr-lv pg-pr-lv-2">{"warning / "}</span>
              <span className="pg-pr-lv pg-pr-lv-3">{"critical "}</span>
              {"thresholds. "}
            </span>
            <span>
              Findings ranked by financial impact.
              <i aria-hidden="true">
                {RANKED.map((w) => (
                  <b key={w} style={{ width: `${w}%` }} />
                ))}
              </i>
            </span>
          </span>
        </p>
      </article>
      <article>
        <h3>Connectors</h3>
        <p>
          <span className="pg-pr-lead">{"Inbound + outbound. "}</span>
          <span className="pg-pr-two pg-pr-links">
            <span>
              <span className="pg-pr-key">{"Self-serve today: "}</span>
              <span className="pg-pr-say">
                <span className="pg-nb">REST · SFTP ·</span>{" "}
                <span className="pg-nb">Excel · CSV,</span>{" "}
              </span>
              <span className="pg-pr-text">
                {
                  "with connection testing and full run history on every run, and scheduled REST and SFTP pulls (hourly, daily, weekly or any cron schedule). "
                }
              </span>
            </span>
            <span>
              <span className="pg-pr-say">
                {"The SAP S/4HANA, "}
                <span className="pg-nb">NetSuite (SuiteQL),</span>{" "}
                <span className="pg-nb">QuickBooks Online,</span>
                {" Stripe and Oracle database "}
              </span>
              <span className="pg-pr-text">
                engines are built and covered by automated tests, and we set those up with you. Ask
                if you need one. NetSuite, QuickBooks Online and Stripe are inbound, and QuickBooks
                Online and Stripe have been shown with test accounts so far. ODBC is not available
                on our standard hosting today.
              </span>
            </span>
          </span>
        </p>
      </article>
      <article>
        <h3>Audit + RBAC</h3>
        <p>
          <span className="pg-pr-two pg-pr-access">
            <span className="pg-pr-text">
              {
                "Most draft-card edits captured with before/after JSON; grid saves and bulk loads logged per save. "
              }
            </span>
            <span className="pg-pr-roles">
              <span className="pg-pr-key">{"Assignable roles: "}</span>
              <span className="pg-pr-stairs">
                {ROLES.map((r) => (
                  <span key={r}>{`${r} `}</span>
                ))}
              </span>
              <span className="pg-pr-text">
                {"plus custom roles, with group and dimension scopes. "}
              </span>
            </span>
            <span className="pg-pr-text pg-pr-small">
              Short-lived JWTs, refresh rotation, account lockout, helmet/CORS hardened.
            </span>
          </span>
        </p>
      </article>
    </div>
  );
}
