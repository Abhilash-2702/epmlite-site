import "@/styles/pages/company.css";
import type { CSSProperties, ReactNode } from "react";
import { noBreak } from "./no-break";
import type { TeamMember } from "@/lib/team";

// Blocks of the company pages (/about, /careers, /partners, /resources).
// Same rules as blocks.tsx: each one shows a structure the copy already has.
// The small drawings take their colours from the band they stand in, so they work
// on navy and on light. They are decorative: the words beside them say the same.

/* ---------- small drawings ---------- */

/** One path of a drawing. `on` is the stroke that carries the point. */
function P({ d, on, dash }: { d: string; on?: boolean; dash?: boolean }) {
  return <path d={d} className={`pg-mk${on ? " pg-mk-on" : ""}${dash ? " pg-mk-dash" : ""}`} />;
}
function N({ x, y, r = 3.4, open }: { x: number; y: number; r?: number; open?: boolean }) {
  return <circle cx={x} cy={y} r={r} className={open ? "pg-mk-ring" : "pg-mk-dot"} />;
}
function Drawing({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  return (
    <svg
      className="pg-mark"
      viewBox={`0 0 ${w} ${h}`}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/* ---------- /about: beliefs that take a side ---------- */

/** One parenthesis, as it is typed: `side` 1 opens, -1 closes. */
const paren = (x: number, side: 1 | -1) =>
  `M${x} 14C${x - 12 * side} 34 ${x - 12 * side} 62 ${x} 82`;

// The line of each drawing starts far to the left of it; .pg-stand-draw cuts it
// off exactly at the line down the page, so the two are one line at every width.
export const BELIEF_DRAWINGS = {
  /** A sentence goes straight through what a formula nests. */
  sentence: (
    <Drawing w={232} h={96}>
      <P d={[66, 86, 106].map((x) => paren(x, 1)).join("")} />
      <P d={[150, 170, 190].map((x) => paren(x, -1)).join("")} />
      <P on d="M-110 48H224" />
      <N x={226} y={48} r={4} />
    </Drawing>
  ),
  /** Every change stays on the line with the value before (open) and after (filled). */
  trail: (
    <Drawing w={232} h={96}>
      <P on d="M-110 48H232" />
      {[
        [40, 68, 30],
        [92, 34, 62],
        [144, 74, 20],
        [196, 64, 28],
      ].map(([x, before, after]) => (
        <g key={x}>
          <P d={`M${x} ${before}V${after}`} />
          <N x={x} y={before} open />
          <N x={x} y={after} />
        </g>
      ))}
    </Drawing>
  ),
  /** One driver moves, everything that hangs on it moves by itself. */
  driver: (
    <Drawing w={232} h={96}>
      <P d={[10, 29, 48, 67, 86].map((y) => `M58 48C120 48 128 ${y} 222 ${y}`).join("")} />
      <P on d="M-110 48H50" />
      <N x={56} y={48} r={6} open />
      {[10, 29, 48, 67, 86].map((y) => (
        <N key={y} x={226} y={y} />
      ))}
    </Drawing>
  ),
};

export type Stand = {
  /** The whole sentence is the headline; `side` is the half that loses. */
  title: string;
  side: string;
  body: string;
  drawing: ReactNode;
};

/** A statement that takes a side: "A beats B". The losing half is set lighter. */
export function Stands({ items }: { items: Stand[] }) {
  return (
    <div className="pg-stands">
      {items.map((it) => (
        <article className="pg-stand" key={it.title}>
          <div className="pg-stand-draw">{it.drawing}</div>
          <div>
            <h3>
              {it.title.slice(0, it.title.length - it.side.length)}
              <span>{it.side}</span>
            </h3>
            <p>{noBreak(it.body)}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ---------- /about: the people ---------- */

/** Bios open with a number of years. It is set as a figure, the other sentences as lines. */
export function People({ items, after }: { items: TeamMember[]; after?: ReactNode }) {
  return (
    <div className="pg-people-out">
      <div className="pg-people">
        {items.map((m) => {
          const [first, ...rest] = m.bio.split(/(?<=\.)\s+/);
          const years = /^(\d+\+) (.+)$/.exec(first);
          return (
            <article id={m.id} key={m.id} className="pg-person">
              <header>
                <div>
                  <h3>{m.name}</h3>
                  <p className="pg-person-role">{m.role}</p>
                </div>
                {m.photo ? (
                  <img
                    src={m.photo}
                    alt={`${m.name}, ${m.role} of NashOS`}
                    width={72}
                    height={72}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="pg-person-in" aria-hidden="true">
                    {m.initials}
                  </span>
                )}
              </header>
              <ul role="list">
                <li className="pg-person-years">
                  {years ? (
                    <>
                      <strong>{years[1]}</strong> <span>{years[2]}</span>
                    </>
                  ) : (
                    first
                  )}
                </li>
                {rest.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
      {after ? (
        <p className="pg-people-after">
          <span aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          {after}
        </p>
      ) : null}
    </div>
  );
}

/* ---------- /about: counted things ---------- */

/**
 * A number and what it counts. If the label names the things ("Head · a, b, c"),
 * the names are listed, so the reader can count them. If not, `ticks` draws one
 * mark per thing, at the same distance on every row.
 */
export function Counts({ items }: { items: { num: string; label: string; ticks?: number }[] }) {
  return (
    <div className="pg-counts">
      {items.map((s) => {
        const [head, list] = s.label.split(" · ");
        const by = list?.includes(" × ") ? " × " : ", ";
        const names = list?.split(by);
        return (
          <div className="pg-count" key={s.num}>
            <p className="pg-count-num">
              {/* "10-dim": the unit is set smaller, so all numbers have one size. */}
              {s.num.replace(/\D.*$/, "")}
              <small>{s.num.replace(/^\d+/, "")}</small>
            </p>
            <div>
              <p className="pg-count-lab">
                {noBreak(head)}
                {names ? <span className="pg-sr"> · </span> : null}
              </p>
              {names ? (
                <ul className={`pg-names${by === " × " ? " pg-names-x" : ""}`}>
                  {names.map((n, i) => (
                    <li key={n}>
                      {by === " × " && i ? <b> × </b> : null}
                      {n}
                      {by === ", " && i < names.length - 1 ? (
                        <span className="pg-sr">, </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              ) : null}
              {s.ticks ? (
                <span
                  className="pg-ticks"
                  aria-hidden="true"
                  style={{ "--n": s.ticks, width: `${(s.ticks / 45) * 100}%` } as CSSProperties}
                />
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- /careers: places nobody has been asked for yet ---------- */

export function OpenPlaces({
  items,
}: {
  items: { title: string; body: ReactNode; ask: string }[];
}) {
  return (
    <div className="pg-opens">
      {items.map((p) => (
        <article className="pg-open" key={p.title}>
          <h3>{noBreak(p.title)}</h3>
          <div>
            <p>{noBreak(p.body)}</p>
            <p className="pg-open-ask">{noBreak(p.ask)}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ---------- /partners: three tracks ---------- */

/** Each track: its name, who runs on it, what it carries. A railway line runs above it. */
export function Tracks({ items }: { items: { title: string; who: string; what: string }[] }) {
  return (
    <div className="pg-tracks">
      {items.map((t) => (
        <article className="pg-track" key={t.title}>
          <h3>{noBreak(t.title)}</h3>
          <p>{noBreak(t.who)}</p>
          <p className="pg-track-what">{noBreak(t.what)}</p>
        </article>
      ))}
    </div>
  );
}

/** Reserved places in one frame, drawn dashed because they are still free. */
export function Vacant({ label, n }: { label: string; n: number }) {
  return (
    <ul className="pg-vacant" role="list">
      {Array.from({ length: n }, (_, i) => (
        <li key={i}>{label}</li>
      ))}
    </ul>
  );
}

/* ---------- /resources: what is on each sheet ---------- */

const twelve = Array.from({ length: 12 }, (_, i) => i);
const cells = (y: number) => twelve.map((i) => `M${92 + i * 29} ${y}h17`).join("");

export const TEMPLATE_DRAWINGS = {
  /** Twelve periods; sub-totals under a rule. */
  pnl: (
    <Drawing w={440} h={150}>
      <P d={[14, 32, 80, 98].map((y) => `M0 ${y}h${y % 3 ? 58 : 46}${cells(y)}`).join("")} />
      <P d="M0 45H440M0 111H440" />
      <P on d={`M0 58h40${cells(58)}M0 124h40${cells(124)}`} />
      <P on d="M0 137H440" />
    </Drawing>
  ),
  /** Net income, the adjustments one by one, the ending cash. */
  cash: (
    <Drawing w={440} h={150}>
      <P d="M0 137H440" />
      <P d="M0 137V66H46V137M66 66V34H112V66ZM132 34V52H178V34ZM198 52V88H244V52ZM264 88V60H310V88ZM330 60V76H376V60Z" />
      <P dash d="M46 66H66M112 34H132M178 52H198M244 88H264M310 60H330M376 76H394" />
      <P on d="M394 137V76H440V137Z" />
      <path className="pg-mk-fill" d="M394 137V76H440V137Z" />
    </Drawing>
  ),
  /** Six months of burn, then the runway to zero, and what a shock does to it. */
  runway: (
    <Drawing w={440} h={150}>
      <P d={`M0 137H440${twelve.map((i) => `M${20 + i * 36} 137v-6`).join("")}`} />
      <P on d="M20 20L56 30L92 37L128 49L164 56L200 67" />
      <P on dash d="M200 67L416 137" />
      <P dash d="M200 67L308 137" />
      <N x={200} y={67} />
      <N x={416} y={137} r={4.5} />
      <N x={308} y={137} open />
    </Drawing>
  ),
  /** Twelve lines: budget (open), actual (filled), and the comment beside each. */
  variance: (
    <Drawing w={440} h={150}>
      {twelve.map((i) => {
        const y = 8 + i * 12;
        const b = 40 + ((i * 47) % 90);
        const a = b + [34, -22, 18, 46, -30, 12, 26, -16, 38, -24, 20, 30][i];
        return (
          <g key={i}>
            <P on d={`M${b} ${y}H${a}`} />
            <N x={b} y={y} r={2.6} open />
            <N x={a} y={y} r={2.6} />
            <P d={`M232 ${y}h${[196, 172, 208, 150, 188, 204, 166, 198, 178, 206, 158, 190][i]}`} />
          </g>
        );
      })}
    </Drawing>
  ),
};

/** The sheets of a pack in one frame: a drawing of what is on it, its name, what it does. */
export function Sheets({ items }: { items: { name: string; desc: string; drawing: ReactNode }[] }) {
  return (
    <ul className="pg-sheets" role="list">
      {items.map((t) => (
        <li key={t.name}>
          {t.drawing}
          <h3>{noBreak(t.name)}</h3>
          <p>{noBreak(t.desc)}</p>
        </li>
      ))}
    </ul>
  );
}
