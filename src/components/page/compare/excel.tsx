import type { ReactNode } from "react";
import { Head } from "../blocks";
import { noBreak } from "../no-break";
import { ASIDE, Bar, Drawing, Label, Node, P, sentence, times } from "./parts";

// /vs/excel: four headlines that are each a before and an after, one line for each,
// and beside them what the text describes. The panels use only words of this page
// and hold no sample figures.

/* ---------- "Excel doesn't break. Until it does." ---------- */

const stack = (x: number, n: number, broken = false) =>
  times(n, (i) => {
    const back = n - 1 - i; // the sheet at the back is drawn first
    return (
      <g key={`${x} ${i}`} transform={`translate(${x + back * 5} ${66 - back * 5})`}>
        <rect width={44} height={34} className={`pg-vd-sheet pg-vd-${broken ? "alarm" : "line"}`} />
        <P d="M0 9H44M0 17.5H44M0 26H44M15 0V34M30 0V34" c={broken ? "alarm-soft" : "soft"} />
      </g>
    );
  });

/** One workbook, and what the sentence adds to it until it breaks. */
const Workbook = () => (
  <Drawing w={420} h={138}>
    {stack(2, 1)}
    {stack(66, 3)}
    {stack(150, 6)}
    {stack(290, 11, true)}
    <P d="M0 112H270" />
    <P d="M270 112H420" c="alarm-dash" />
    <Label x={66} y={133}>
      growth
    </Label>
    <Label x={150} y={133}>
      acquisition
    </Label>
    <Label x={290} y={133}>
      new entity
    </Label>
  </Drawing>
);

/* ---------- "An audit log, not file versions" ---------- */

const Who = () => (
  <svg viewBox="0 0 20 20" focusable="false">
    <circle cx={10} cy={6.5} r={3.6} className="pg-vd-line" />
    <path d="M3 18c1.2-8 12.8-8 14 0" className="pg-vd-line" />
  </svg>
);
const When = () => (
  <svg viewBox="0 0 20 20" focusable="false">
    <circle cx={10} cy={10} r={7.4} className="pg-vd-line" />
    <path d="M10 5.6V10l3.2 2" className="pg-vd-line" />
  </svg>
);
/** A value before and after: the open dot becomes the filled one. */
const Change = ({ from, to }: { from: number; to: number }) => (
  <svg viewBox="0 0 44 20" focusable="false">
    <path d={`M6 ${from}L38 ${to}`} className="pg-vd-line" />
    <circle cx={6} cy={from} r={3.4} className="pg-vd-ring" />
    <circle cx={38} cy={to} r={3.6} className="pg-vd-fill" />
  </svg>
);
/** Rows of a table that one save or load touched. */
const RowCount = ({ n }: { n: number }) => (
  <svg viewBox="0 0 44 20" focusable="false">
    {times(n, (i) => (
      <path key={i} d={`M2 ${10 - (n - 1) * 1.9 + i * 3.8}H42`} className="pg-vd-line" />
    ))}
  </svg>
);

const RECORDS: [what: string, mark: ReactNode, kept: string][] = [
  ["draft card", <Change from={14} to={5} key="a" />, "before/after"],
  ["grid save", <RowCount n={2} key="b" />, "rows"],
  ["bulk load", <RowCount n={5} key="c" />, "rows"],
  ["draft card", <Change from={5} to={13} key="d" />, "before/after"],
];

/** Each record of the log: what it was, who, when, and what it keeps. */
const Records = () => (
  <div className="pg-records">
    <div className="pg-records-head">
      <span />
      <span>who</span>
      <span>when</span>
      <span />
    </div>
    {RECORDS.map(([what, mark, kept], i) => (
      <div key={i}>
        <span>{what}</span>
        <span>
          <Who />
        </span>
        <span>
          <When />
        </span>
        <span>
          {mark}
          {kept}
        </span>
      </div>
    ))}
  </div>
);

/* ---------- "Copilot reads. NashOS writes (safely)." ---------- */

/** The request on the plan: its line runs on, the three hires lift it, dashed until they count. */
const DraftToCommit = () => (
  <>
    <div className="pg-vs-say">&quot;hire 3 engineers and show the impact&quot;</div>
    <Drawing w={420} h={78}>
      <P d="M0 68H420" c="soft" />
      <P d="M0 56H420" />
      <P d="M120 56V42H200V28H280V14H420" c="dash" />
      {[
        [120, 42],
        [200, 28],
        [280, 14],
      ].map(([x, y]) => (
        <Node key={x} x={x} y={y} r={4} open />
      ))}
    </Drawing>
    <div className="pg-saves">
      <span>draft</span>
      <span>confirm</span>
      <span>commit</span>
    </div>
  </>
);

/* ---------- "Variance investigation from one question" ---------- */

/** The question, and what comes back: contributors ranked by size. The first is opened: its
 *  parts add up to it. The others can be. */
const Drill = () => (
  <>
    <div className="pg-vs-say">EBITDA off this month?</div>
    <Drawing w={420} h={172}>
      <P d="M7 12V24Q7 42 25 42H36M7 24V46Q7 64 25 64H36M7 46V68Q7 86 25 86H36" c="soft" />
      <Bar x={24} y={5} w={390} h={14} />
      <Bar x={48} y={36} w={205} h={12} c="tint" />
      <Bar x={48} y={58} w={115} h={12} c="tint" />
      <Bar x={48} y={80} w={70} h={12} c="tint" />
      <Bar x={24} y={107} w={236} h={14} />
      <Bar x={24} y={130} w={128} h={14} />
      <Bar x={24} y={153} w={62} h={14} />
      <Node x={7} y={12} r={5} />
      {[42, 64, 86].map((y) => (
        <Node key={y} x={38} y={y} r={3} open />
      ))}
      {[114, 137, 160].map((y) => (
        <Node key={y} x={7} y={y} r={5} open />
      ))}
    </Drawing>
  </>
);

/* ---------- the four statements ---------- */

type Half = [is: "was" | "now", text: string];
const STATEMENTS: { title: [Half, Half]; body: string; shows: ReactNode }[] = [
  {
    title: [
      ["was", "Excel doesn't break."],
      ["now", "Until it does."],
    ],
    body: "Three months of growth, one acquisition, or one new entity later, and the workbook starts crashing, the consolidation breaks, and one bad =SUM() ruins the variance pack. We've all lived this. NashOS is what you migrate to when the spreadsheet stops scaling.",
    shows: <Workbook />,
  },
  {
    title: [
      ["now", "An audit log,"],
      ["was", "not file versions"],
    ],
    body: "OneDrive version history keeps earlier copies of the whole workbook. NashOS keeps a log instead: edits committed from a Nash draft card record their actor and timestamp, most with before/after values (filterable, exportable, and never removed by retention), and every grid save and bulk load is recorded with who saved it, when and how many rows it inserted or updated.",
    shows: <Records />,
  },
  {
    title: [
      ["was", "Copilot reads."],
      ["now", "NashOS writes (safely)."],
    ],
    body: 'Excel Copilot can summarize a range. The NashOS agent reads the plan and drafts changes to it: "hire 3 engineers and show the impact" previews the change on the plan, and saving it is a draft you confirm before commit. No silent edits. Every committed draft is recorded with who posted it and when, and an administrator can revert a figure edit posted from a Nash fact draft card.',
    shows: <DraftToCommit />,
  },
  {
    title: [
      ["was", "Variance investigation"],
      ["now", "from one question"],
    ],
    body: "EBITDA off this month? Ask the chat. It pulls the top contributors ranked by financial impact, drills down, and gives you the answer with one click to drill further. The hours-of-VLOOKUPs ritual is over.",
    shows: <Drill />,
  },
];

export function WhatChanges() {
  return (
    <>
      <Head title="What changes when you leave Excel" />
      <div className="pg-splits">
        {STATEMENTS.map((s) => (
          <article key={s.title[0][1]}>
            <div>
              <h3>
                {sentence(
                  s.title.map(([is, text]) => (
                    <span className={`pg-split-${is}`} key={text}>
                      {text}
                    </span>
                  )),
                )}
              </h3>
              <p>{noBreak(s.body)}</p>
            </div>
            <div className="pg-split-shows" {...ASIDE}>
              {s.shows}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
