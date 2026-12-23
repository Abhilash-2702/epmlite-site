import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Band, SectionHead } from "@/components/home/band";
import {
  brief,
  companyName,
  COMPANIES,
  eliminated,
  group,
  lineOf,
  money,
  NOW,
  PAIRS,
  RATE,
  reported,
  type Currency,
  type LineId,
  type View,
} from "./model";
import { N, Note, Seg, type Vars } from "./parts";
import { useFront } from "./state";

const VIEWS = [
  ["reported", "As reported"],
  ["consolidated", "Consolidated"],
] as const;

const GOODS = PAIRS[0];
const apart = GOODS.sold - GOODS.booked;

/** What comes out of the picked line when the companies are put together. */
function takenOut(line: LineId, cur: Currency): string {
  const m = (v: number) => money(v, cur);
  const out = m(eliminated(line));
  switch (line) {
    case "rev":
      return `${out} of revenue was sold inside the group: goods from Distribution and fees from Services. It comes out, so nothing is counted twice.`;
    case "cogs":
      return `${out} of Retail’s cost of sales was bought from Distribution. It comes out.`;
    case "gp":
      return `${m(eliminated("rev"))} of sales inside the group comes out, and so does the ${m(eliminated("cogs"))} that Retail booked for goods.`;
    case "other":
      return `${out} of other costs are fees the companies pay to Services. They come out.`;
    case "ebitda":
      return `The three companies add up to ${out} more than the group. The gap below is the reason.`;
    default:
      return `The companies charge each other goods and services, but no ${lineOf(line).word}. Nothing comes out here.`;
  }
}

export function CompaniesBand() {
  const { line, cur, posted } = useFront();
  const [view, setView] = useState<View>("consolidated");
  const own = COMPANIES.map((c) => ({ ...c, usd: reported(c.id, line, NOW, posted) }));
  const sum = own.reduce((s, c) => s + c.usd, 0);
  const all = group(line, NOW, posted);
  const out = eliminated(line);
  const scale = Math.max(Math.abs(sum), Math.abs(all));
  const at = (from: number, v: number): Vars => ({
    "--x": Math.abs(from) / scale,
    "--w": Math.abs(v) / scale,
  });
  let from = 0;

  return (
    <Band tone="light">
      <SectionHead
        eyebrow="Consolidation"
        title={
          <>
            Where does <N>{money(all, cur)}</N> of {lineOf(line).word} come from?
          </>
        }
        lede="Three companies keep their books in three currencies. What they sold to each other comes out, and one switch takes you back to what each of them reported."
        side={<Seg label="View" options={VIEWS} value={view} onChange={setView} />}
      />
      <div className="fr-two">
        <ul className="fr-add" role="list" data-view={view}>
          {own.map((c) => {
            const bar = at(from, c.usd);
            from += c.usd;
            return (
              <li key={c.id}>
                <b>{c.name}</b>
                <span className="fr-books">
                  {c.city}, {money(c.usd, c.books)} at {RATE[c.books]}
                </span>
                <i style={bar} aria-hidden="true" />
                <N>{money(c.usd, cur)}</N>
              </li>
            );
          })}
          <li className="fr-sum">
            <b>As reported</b>
            <span className="fr-books">the three together</span>
            <i style={at(0, sum)} aria-hidden="true" />
            <N>{money(sum, cur)}</N>
          </li>
          <li className="fr-out">
            <b>Taken out</b>
            <span className="fr-books">sold between them</span>
            <i style={at(all, out)} aria-hidden="true" data-thin={out < scale / 40 || undefined} />
            <N>{out ? `(${money(out, cur)})` : "0"}</N>
          </li>
          <li className="fr-sum fr-all">
            <b>Group</b>
            <span className="fr-books">consolidated</span>
            <i style={at(0, all)} aria-hidden="true" />
            <N>{money(all, cur)}</N>
          </li>
        </ul>
        <figure className="fr-net">
          <div aria-hidden="true">
            <svg viewBox="0 0 480 290" fill="none">
              <path data-on={has(line, "fees-dist")} d="M231 48 57 236" />
              <path data-on={has(line, "fees-retail")} d="M249 48 423 236" />
              <path data-on={has(line, "goods")} d="M58 244H206M274 244H422" />
              <path className="fr-gap" d="M206 232V256M274 232V256" />
              <circle cx="240" cy="40" r="8" />
              <circle cx="50" cy="244" r="8" />
              <circle cx="430" cy="244" r="8" />
            </svg>
            <b data-at="top">Services</b>
            <b style={{ left: 0 }}>Distribution</b>
            <b style={{ right: 0 }}>Retail</b>
            {PAIRS.slice(1).map((p) => (
              <span key={p.id} data-at={p.buyer === "dist" ? "left" : "right"}>
                <em>{brief(p.sold, cur)}</em>
                <em>{brief(p.booked, cur)}</em>
              </span>
            ))}
            <span data-at="base">
              <em>{brief(GOODS.sold, cur)}</em>
              <em className="fr-apart">{brief(apart, cur)} apart</em>
              <em>{brief(GOODS.booked, cur)}</em>
            </span>
          </div>
          <figcaption>
            <p>{takenOut(line, cur)}</p>
            <p>
              Each pair shows what both sides booked. In November, {companyName(GOODS.seller)}{" "}
              booked {money(GOODS.sold, cur)} of goods sold to {companyName(GOODS.buyer)},{" "}
              {companyName(GOODS.buyer)} booked {money(GOODS.booked, cur)}. The matching report
              names the two companies and the month.
            </p>
          </figcaption>
        </figure>
      </div>
      <Note>
        Consolidation is worked out when you open the report, so there is no run to wait for.{" "}
        <Link to="/financial-close-software">More about the close</Link>
      </Note>
    </Band>
  );
}

/** Whether a pair touches the picked line. */
function has(line: LineId, id: string): true | undefined {
  const p = PAIRS.find((x) => x.id === id)!;
  const parts = lineOf(line).parts;
  return parts.includes("rev") || parts.includes(p.into) || undefined;
}
