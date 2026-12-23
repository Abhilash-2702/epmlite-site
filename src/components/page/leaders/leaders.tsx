import "@/styles/pages/leaders.css";
import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { noBreak } from "../no-break";
import { usePlayOnce } from "../play-once";

// The two blocks of /for-leaders. Both draw the same thing: one system, seen by
// three people. First as one screen beside three texts, then as one line that
// arrives at three questions.

/* ---------- one screen, three seats ---------- */

const LOG = [
  ["11:42:18", "BULK_SAVE", "plan_action · forecast FY27 · admin"],
  ["12:01:09", "INSERT", "dim_account · OPEX_RND"],
  ["12:04:31", "INSERT", "dim_scenario · WHATIF_MH2K7Q9"],
  ["12:06:18", "UPDATE", "fact_data · $4.2M → $6.3M"],
  ["12:08:42", "UPDATE", "exchange_rates · JPY 150 → 152"],
];

const RECOMPUTED = [
  ["Runway", "12.8mo"],
  ["Burn", "$15.6M"],
  ["EBITDA", "−$1.1M"],
];

/** Every line of the log in full: it may wrap, it is never cut. */
const auditTrail = (
  <>
    <div className="pg-ld-bar">
      <span>audit trail · recent</span> <span>latest</span>
    </div>
    <div className="pg-ld-log">
      {LOG.map(([time, op, what]) => (
        <div key={time}>
          <span>{time}</span> <span className="pg-ld-op">{op}</span> <span>{what}</span>
        </div>
      ))}
    </div>
  </>
);

/** One pace is moved, three figures follow it: the lines run from the handle to them. */
const hirePace = (
  <>
    <div className="pg-ld-bar">
      <span className="pg-ld-on">Scenario · Q3 hire pace</span> <span>recompute · live</span>
    </div>
    <div className="pg-ld-pace" aria-hidden="true">
      <i />
      <b />
    </div>
    <div className="pg-ld-ends">
      <span>0 hires</span> <span>10 hires</span>
    </div>
    <svg
      className="pg-ld-split"
      viewBox="0 0 300 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {[0, 100, 200].map((x) => (
        <path key={x} d={`M 174 0 C 174 26 ${x + 1.4} 12 ${x + 1.4} 40`} />
      ))}
    </svg>
    <div className="pg-ld-three">
      {RECOMPUTED.map(([k, v]) => (
        <div key={k}>
          <div className="pg-ld-k">{k}</div>
          <div className="pg-ld-v">{v}</div>
        </div>
      ))}
    </div>
  </>
);

/** The figure itself, and the line it is read from: where the cash reaches zero. */
const runway = (
  <>
    <div className="pg-ld-bar">
      <span className="pg-ld-on">Current runway</span> <span>live</span>
    </div>
    <div className="pg-ld-run">
      <span className="pg-ld-big">14.2</span> <span className="pg-ld-unit">months</span>{" "}
      <span className="pg-ld-trend">+1.4 mo QoQ ↗</span>
    </div>
    <div className="pg-ld-fall" aria-hidden="true">
      <svg viewBox="0 0 560 72" preserveAspectRatio="none" focusable="false">
        <path d="M 0 2 C 160 2 320 24 520 71" />
      </svg>
      <i />
    </div>
    <div className="pg-ld-two">
      <div>
        <span className="pg-ld-k">Cash</span> <span className="pg-ld-v">$211M</span>
      </div>
      <div>
        <span className="pg-ld-k">Burn</span> <span className="pg-ld-v">$14.8M/mo</span>
      </div>
    </div>
  </>
);

/** The second of two sentences goes to the next line as a whole: "Zero rebuilds." */
function keepLast(line: string): ReactNode {
  const at = line.indexOf(". ") + 2;
  if (at < 2) return line;
  return (
    <>
      {line.slice(0, at)}
      <span className="pg-nb">{line.slice(at)}</span>
    </>
  );
}

type SeatProps = {
  mark: string;
  role: string;
  sub: string;
  label?: string;
  line: string;
  points: string[];
  cta: string;
  screen: ReactNode;
};

const SEATS: SeatProps[] = [
  {
    mark: "C",
    role: "CFO",
    sub: "Control + Audit",
    line: "Board-ready numbers with an audit trail. Zero rebuilds.",
    points: ["Every figure saved is recorded", "Defensible forecasts", "Board-grade governance"],
    cta: "Explore Nash for CFO",
    screen: auditTrail,
  },
  {
    mark: "F",
    role: "FP&A",
    sub: "Continuous Planning",
    label: "Most teams",
    line: "Planning as a continuous system, not a monthly cycle.",
    points: [
      "Scenarios update instantly",
      "No model rebuilds",
      "Driver-based multi-entity rollups",
    ],
    cta: "Try with your data",
    screen: hirePace,
  },
  {
    mark: "F",
    role: "Founder",
    sub: "Real-time clarity",
    line: "Know your runway instantly. No need to ask finance.",
    points: ["Real-time clarity", "Decisions in minutes", "Self-serve burn + runway"],
    cta: "Explore Nash for founders",
    screen: runway,
  },
];

// In the HTML the screen stands between the claim and its details, because that is
// the order on a phone. Beside each other, the grid puts it into the right column.
function Seat({ mark, role, sub, label, line, points, cta, screen }: SeatProps) {
  const [ref, play] = usePlayOnce<HTMLDivElement>();
  return (
    <article className="pg-ld-seat">
      <div className="pg-ld-claim">
        <div className="pg-ld-who">
          <span className="hp-lens-mark" aria-hidden="true">
            {mark}
          </span>
          <div>
            <h3>{role}</h3>
            {label ? <span className="pg-ld-label">{label}</span> : null}
            <p>{sub}</p>
          </div>
        </div>
        <p className="pg-ld-line">{keepLast(line)}</p>
      </div>
      <div className="pg-ld-screen hp-navy" ref={ref} data-play={play}>
        {screen}
      </div>
      <div className="pg-ld-more">
        <ul role="list">
          {points.map((p) => (
            <li key={p}>
              <span>{noBreak(p)}</span>
            </li>
          ))}
        </ul>
        <Link to="/try">
          {cta} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

/**
 * Three seats at one screen. The page's headline and its first sentence come a second
 * time here, and now each of them names a column: the headline the three texts, the
 * sentence the navy one, which is the "same system" that runs unbroken beside them.
 */
export function Seats({
  eyebrow,
  title,
  caption,
}: {
  eyebrow: string;
  title: ReactNode;
  caption: string;
}) {
  return (
    <div className="pg-head pg-ld-seats">
      <span className="hp-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p className="pg-ld-same hp-navy">{caption}</p>
      {SEATS.map((s) => (
        <Seat key={s.role} {...s} />
      ))}
    </div>
  );
}

/* ---------- the same numbers, three questions ---------- */

/** What somebody asks stays on one line: “where did it come from”. */
const keepQuotes = (text: string): ReactNode =>
  text.split(/(“[^”]+”\.?)/).map((part, i) =>
    part.startsWith("“") ? (
      <span className="pg-nb" key={i}>
        {part}
      </span>
    ) : (
      part
    ),
  );

export type SeatQuestion = { role: string; question: string; answer: string };

/**
 * The line down the page branches off to three questions. The first sentence of each
 * text is its statement; the paragraph stays one paragraph.
 */
export function ThreeQuestions({ items }: { items: SeatQuestion[] }) {
  const [ref, play] = usePlayOnce<HTMLDivElement>();
  return (
    <div className="pg-ld-asks" ref={ref} data-play={play}>
      {items.map((q) => (
        <article key={q.role}>
          <h3>{q.role}</h3>
          <p>
            <strong>{keepQuotes(q.question)}</strong> <span>{noBreak(q.answer)}</span>
          </p>
        </article>
      ))}
    </div>
  );
}
