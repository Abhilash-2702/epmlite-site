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
      className="pg-co-mark"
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
  // The longest row of marks runs from edge to edge; the others keep its distance.
  const most = Math.max(...items.map((s) => s.ticks ?? 0));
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
                <ul className={`pg-names${by === " × " ? " pg-names-x" : ""}`} role="list">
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
                <svg
                  className="pg-ticks"
                  viewBox={`0 0 ${s.ticks - 1} 1`}
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  focusable="false"
                  style={{ width: `${((s.ticks - 1) / (most - 1)) * 100}%` }}
                >
                  <path d={Array.from({ length: s.ticks }, (_, i) => `M${i} 0V1`).join("")} />
                </svg>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- /careers: places nobody has been asked for yet ---------- */

const CELLS = [1, 46, 91, 136, 181, 226];
// Two ways to set the same column of numbers: how far each one reaches.
const LOOSE = [46, 24, 58, 34];
const TIGHT = [52, 30, 66, 20, 44, 60, 36];

/** What each profile is asked to know, in the terms of its own text. */
export const PROFILE_DRAWINGS = {
  /** A chain of lookups, from cell to cell. Under it one query. */
  chain: (
    <Drawing w={240} h={84}>
      <P d={CELLS.map((x) => `M${x} 28h13v13h-13Z`).join("")} />
      <P
        d={CELLS.slice(1)
          .map((x) => `M${x + 5} 24C${x} 2 ${x - 32} 2 ${x - 37} 24`)
          .join("")}
      />
      <P on d="M1 72H234" />
      <N x={235} y={72} />
    </Drawing>
  ),
  /** Table density and number alignment: loose and ragged, or tight and set on the decimal point. */
  table: (
    <Drawing w={240} h={84}>
      <P d={LOOSE.map((w, i) => `M1 ${6 + i * 24}h${w}m7 0h10`).join("")} />
      <P d="M206 0V84" />
      <P on d={TIGHT.map((w, i) => `M${200 - w} ${6 + i * 12}h${w}m12 0h14`).join("")} />
    </Drawing>
  ),
  /** The schema, the tree and the prompt, all standing on one week. */
  week: (
    <Drawing w={240} h={84}>
      <P d="M1 8h56v42h-56ZM1 21h56M1 35.5h56M20 21V50" />
      <P d="M120 12V46M120 12C120 32 96 26 96 46M120 12C120 32 144 26 144 46" />
      <P d="M184 20l11 11l-11 11M203 44h34" />
      <P on d={`M1 70H239${[0, 1, 2, 3, 4, 5, 6, 7].map((d) => `M${1 + d * 34} 70v9`).join("")}`} />
      <N x={120} y={12} />
      {[96, 120, 144].map((x) => (
        <N key={x} x={x} y={46} />
      ))}
    </Drawing>
  ),
};

export function OpenPlaces({
  items,
}: {
  items: { title: string; body: ReactNode; ask: string; drawing: ReactNode }[];
}) {
  return (
    <div className="pg-opens">
      {items.map((p) => (
        <article className="pg-open" key={p.title}>
          <div>
            <h3>{noBreak(p.title)}</h3>
            <div className="pg-open-draw">{p.drawing}</div>
          </div>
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

// Our line comes out of the line down the page and passes every kind of partner,
// each where its sentence puts it. Side by side the three drawings are one: the
// line runs through all of them at the same height, y = 84 of 124. `from` and
// `to` are where the ink starts and ends, for phones, where they stand apart.
const TEAMS = [8, 23, 38, 53, 68];
type TrackDrawing = { from: number; to: number; art: ReactNode };
export const TRACK_DRAWINGS: Record<"rollout" | "layer" | "volume", TrackDrawing> = {
  /** A consultant stands on the line, and from there it is rolled out to the teams. */
  rollout: {
    from: 0,
    to: 92,
    art: (
      <Drawing w={360} h={124}>
        <P d={TEAMS.map((y) => `M8 84C76 84 78 ${y} 176 ${y}`).join("")} />
        <P on d="M-160 84H360" />
        {TEAMS.map((y) => (
          <N key={y} x={180} y={y} />
        ))}
        <N x={8} y={84} r={7} open />
      </Drawing>
    ),
  },
  /** ERPs, warehouses, BI tools: whole systems, and the line is the thin layer on top. */
  layer: {
    from: 78,
    to: 124,
    art: (
      <Drawing w={360} h={124}>
        <P
          d={[1, 108, 215]
            .map((x) => `M${x} 90h95v33h-95ZM${x} 101h95M${x} 112h95M${x + 32} 90v33`)
            .join("")}
        />
        <P on d="M-160 84H360" />
      </Drawing>
    ),
  },
  /** One provider, and behind it client after client: the volume grows along the line. */
  volume: {
    from: 4,
    to: 92,
    art: (
      <Drawing w={360} h={124}>
        <P d={TEAMS.map((y, i) => `M${282 - i * 54} 84V${y}`).join("")} />
        <P on d="M-160 84H282" />
        {TEAMS.flatMap((_, i) =>
          TEAMS.slice(i).map((y) => <N key={`${i} ${y}`} x={282 - i * 54} y={y} />),
        )}
        <N x={8} y={84} r={7} open />
      </Drawing>
    ),
  },
};

/** Each track: where it stands on our line, its name, who runs on it, what it carries. */
export function Tracks({
  items,
}: {
  items: { title: string; who: string; what: string; drawing: TrackDrawing }[];
}) {
  return (
    <div className="pg-co-tracks">
      {items.map((t) => (
        <article className="pg-co-track" key={t.title}>
          <div
            className="pg-co-track-draw"
            style={{ "--from": t.drawing.from, "--to": t.drawing.to } as CSSProperties}
          >
            {t.drawing.art}
          </div>
          <h3>{noBreak(t.title)}</h3>
          <p>{noBreak(t.who)}</p>
          <p className="pg-co-track-what">{noBreak(t.what)}</p>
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
const cells = (y: number) => twelve.map((i) => `M${112 + i * 28} ${y}h18`).join("");

/**
 * A drawing in a 440 x 164 box that names its parts, in words of the sheet's own
 * description. The words are HTML, so they keep their size on a phone; each box
 * leaves room for them at 234 px wide, the narrowest it gets.
 */
type Word = {
  x: number;
  y: number;
  text: string;
  align?: "middle" | "end";
  on?: boolean;
  /** Only where the drawing is wide enough for it. */
  wide?: boolean;
};
function Template({ words, children }: { words: Word[]; children: ReactNode }) {
  return (
    <div className="pg-tpl" aria-hidden="true" data-words-skip>
      <Drawing w={440} h={164}>
        {children}
      </Drawing>
      {words.map((t) => (
        <span
          key={t.text}
          className={`pg-tpl-${t.align ?? "start"}${t.on ? " pg-tpl-on" : ""}${t.wide ? " pg-tpl-wide" : ""}`}
          style={{ left: `${(t.x / 440) * 100}%`, top: `${(t.y / 164) * 100}%` }}
        >
          {t.text}
        </span>
      ))}
    </div>
  );
}

export const TEMPLATE_DRAWINGS = {
  /** Twelve periods; sub-totals under a rule. */
  pnl: (
    <Template
      words={[
        { x: 0, y: 16, text: "Revenue" },
        { x: 0, y: 46, text: "COGS" },
        { x: 0, y: 106, text: "OpEx" },
      ]}
    >
      <P d={[16, 46, 106].map(cells).join("")} />
      <P d="M0 61H440M0 121H440" />
      <P on d={`M0 76h52${cells(76)}M0 138h52${cells(138)}`} />
      <P on d="M0 154H440" />
    </Template>
  ),
  /** Net income, the adjustments one by one, the ending cash. */
  cash: (
    <Template
      words={[
        { x: 0, y: 149, text: "net income" },
        { x: 221, y: 14, text: "Adjustments", align: "middle" },
        { x: 440, y: 149, text: "ending cash", align: "end", on: true },
      ]}
    >
      <P d="M0 130H440" />
      <P d="M0 130V64H46V130M66 64V36H112V64ZM132 36V53H178V36ZM198 53V86H244V53ZM264 86V60H310V86ZM330 60V74H376V60Z" />
      <P dash d="M46 64H66M112 36H132M178 53H198M244 86H264M310 60H330M376 74H394" />
      <path className="pg-mk-fill" d="M394 130V74H440V130Z" />
      <P on d="M394 130V74H440V130Z" />
    </Template>
  ),
  /** Six months of burn, then the months the cash on hand lasts, and what a shock does to them. */
  runway: (
    <Template
      words={[
        { x: 0, y: 149, text: "trailing 6mo" },
        { x: 214, y: 42, text: "cash on hand" },
        { x: 203, y: 114, text: "shocks", wide: true },
        { x: 440, y: 149, text: "months of runway", align: "end", on: true },
      ]}
    >
      <P d={`M0 130H440${twelve.map((i) => `M${20 + i * 36} 130v-6`).join("")}`} />
      <P on d="M20 12L56 22L92 29L128 41L164 48L200 58" />
      <P on dash d="M200 58L416 130" />
      <P dash d="M200 58L308 130" />
      <N x={200} y={58} />
      <N x={416} y={130} r={4.5} />
      <N x={308} y={130} open />
    </Template>
  ),
  /** Twelve lines: budget (open), actual (filled), and the comment beside each. */
  variance: (
    <Template
      words={[
        { x: 14, y: 14, text: "Budget" },
        { x: 122, y: 14, text: "Actual" },
        { x: 232, y: 14, text: "commentary" },
      ]}
    >
      <N x={4} y={14} open />
      <N x={112} y={14} />
      {twelve.map((i) => {
        const y = 38 + i * 11;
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
    </Template>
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
