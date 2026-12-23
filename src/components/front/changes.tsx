import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Band, SectionHead } from "@/components/home/band";
import { HashLink } from "@/components/home/hash-link";
import {
  companyName,
  COMPANIES,
  draftKey,
  DRAFTS,
  group,
  lineOf,
  money,
  NOW,
  reported,
  type Draft,
  type Posted,
} from "./model";
import { N, Note, upper } from "./parts";
import { useFront } from "./state";

/** What the changed cell held before and holds after, in the company's own books. */
function values(d: Draft, posted: Posted): [before: string, after: string] {
  const key = draftKey(d);
  const books = COMPANIES.find((c) => c.id === d.company)!.books;
  const without = posted.filter((k) => k !== key);
  const at = (p: Posted) => money(reported(d.company, d.account, NOW, p), books);
  return [at(without), at([...without, key])];
}
const place = (d: Draft) => `${companyName(d.company)}, ${lineOf(d.account).word}, November`;

const EARLIER = [
  {
    at: "Yesterday, 16:40",
    who: "Administrator",
    what: "Exchange rate, Indian rupee, November",
    how: "89.60 to 90.00",
  },
  {
    at: "Yesterday, 11:05",
    who: "Accountant, Retail",
    what: "Retail, rent, November",
    how: "AED 1.40M to AED 1.51M",
  },
  {
    at: "Yesterday, 09:20",
    who: "Accountant, Retail",
    what: "Retail, November, loaded from Excel",
    how: "1,284 rows",
  },
];

export function ChangesBand() {
  const { line, cur, posted, log, send } = useFront();
  const draft = DRAFTS[line];
  const key = draftKey(draft);
  const done = posted.includes(key);
  const [away, setAway] = useState<string>();
  const gone = away === key && !done;
  const [before, after] = values(draft, posted);
  const name = lineOf(line).word;
  const total = (p: Posted) => money(group(line, NOW, p), cur);
  const without = posted.filter((k) => k !== key);

  // The button that was pressed is gone afterwards, so the focus goes to what it did.
  const said = useRef<HTMLParagraphElement>(null);
  const [acted, setActed] = useState(0);
  useEffect(() => {
    if (acted) said.current?.focus();
  }, [acted]);
  const act = (kind: "post" | "revert") => {
    const at = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    send(kind === "post" ? { post: draft, at } : { revert: draft, at });
    setActed((n) => n + 1);
  };

  return (
    <Band tone="light">
      <SectionHead
        eyebrow="Changes"
        title={<>Who changed {name}, and when?</>}
        lede="Ask Nash for a change and it prepares a draft. A person posts it, the server checks it again, and the audit log keeps the values before and after. Try it: this one changes every band above."
      />
      <div className="fr-two fr-changes">
        <div className="fr-draft">
          <p className="fr-ask">
            <span>You ask</span>
            {draft.ask}
          </p>
          <div className="fr-card" data-done={done || undefined}>
            <h3>{done ? "Posted, 1 row" : gone ? "Draft dismissed" : "Draft, 1 row"}</h3>
            <p ref={said} tabIndex={-1}>
              {done ? (
                <>
                  {upper(name)} {lineOf(line).plural ? "are" : "is"} now <N>{total(posted)}</N>, in{" "}
                  <HashLink hash="from-q-to-d">the statement</HashLink> and in every band of this
                  page.
                </>
              ) : gone ? (
                "Nothing was saved."
              ) : (
                "Review before posting. Values are not saved until you click Post."
              )}
            </p>
            <dl>
              <div>
                <dt>Company</dt>
                <dd>{companyName(draft.company)}</dd>
              </div>
              <div>
                <dt>Account</dt>
                <dd>{lineOf(draft.account).name}</dd>
              </div>
              <div>
                <dt>Month</dt>
                <dd>November</dd>
              </div>
              <div data-wide>
                <dt>Value in its books</dt>
                <dd>
                  {before} <span>to</span> {after}
                </dd>
              </div>
              <div data-wide>
                <dt>{upper(name)} of the group</dt>
                <dd>
                  {total(without)} <span>to</span> {total([...without, key])}
                </dd>
              </div>
            </dl>
            <div className="fr-card-foot">
              {done ? (
                <button type="button" className="hp-btn hp-btn-ghost" onClick={() => act("revert")}>
                  Revert
                </button>
              ) : gone ? (
                <button
                  type="button"
                  className="hp-btn hp-btn-ghost"
                  onClick={() => setAway(undefined)}
                >
                  Show the draft again
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="hp-btn hp-btn-primary"
                    onClick={() => act("post")}
                  >
                    Post
                  </button>
                  <button
                    type="button"
                    className="hp-btn hp-btn-ghost"
                    onClick={() => {
                      setAway(key);
                      setActed((n) => n + 1);
                    }}
                  >
                    Cancel
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="fr-log">
          <h3>Audit log</h3>
          <ol role="list">
            {log.map((e, i) => {
              const v = values(e.draft, posted);
              return (
                <li key={log.length - i} data-new="">
                  <span>Today, {e.at}</span>
                  <b>You</b>
                  <p>
                    {place(e.draft)}
                    {e.back ? ", reverted" : ""}
                  </p>
                  <em>{e.back ? `${v[1]} to ${v[0]}` : `${v[0]} to ${v[1]}`}</em>
                </li>
              );
            })}
            {EARLIER.map((e) => (
              <li key={e.at}>
                <span>{e.at}</span>
                <b>{e.who}</b>
                <p>{e.what}</p>
                <em>{e.how}</em>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Note>
        The earlier entries are examples. In NashOS the log names the person who posted, and
        reverting adds an entry instead of removing one.{" "}
        <Link to="/security">More about security and access</Link>
      </Note>
    </Band>
  );
}
