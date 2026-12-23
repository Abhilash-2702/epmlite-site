import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Band, SectionHead } from "@/components/home/band";
import {
  cell,
  companyName,
  lineOf,
  money,
  movers,
  stepped,
  UNIT,
  type Currency,
  type LineId,
  type Mover,
  type Posted,
} from "./model";
import { being, gap, N, Note, upper, type Vars } from "./parts";
import { useFront } from "./state";

const keyOf = (m: Mover) => `${m.company}.${m.account}`;
const whose = (m: Mover) => {
  const name = companyName(m.company);
  return name.endsWith("s") ? `${name}’` : `${name}’s`;
};

type Bit = string | Mover;
/** One movement in words. The figure stays a Mover, so the page can tie it to its bar. */
function told(m: Mover): Bit[] {
  if (m.account === "rev")
    return [`${companyName(m.company)} sold `, m, m.value < 0 ? " less than planned" : " more"];
  return [
    `${whose(m)} ${lineOf(m.account).word} ${being(m.account)} `,
    m,
    m.value < 0 ? " over" : " lower",
  ];
}

/** The answer in two to four sentences, put together from the largest movements. */
function answer(line: LineId, posted: Posted, cur: Currency): Bit[] {
  const { now, plan, diff, way } = gap(line, posted);
  const list = movers(line, posted);
  const same = list.filter((m) => m.value < 0 === diff < 0);
  const other = list.filter((m) => m.value < 0 !== diff < 0);
  const name = lineOf(line).word;
  const out: Bit[] = [
    `${upper(name)} ${being(line)} ${money(diff, cur)} ${way} budget: ${money(now, cur)} against ${money(plan, cur)}. `,
  ];
  if (list.length === 1) out.push("All of it is in ", companyName(same[0].company), ". ");
  else {
    out.push(...told(same[0]));
    if (same[1]) out.push(", and ", ...told(same[1]));
    out.push(". ");
    if (other[0]) out.push("Against that, ", ...told(other[0]), ". ");
  }
  const step = list.slice(0, 6).find((m) => m.value < 0 && stepped(m.company, m.account));
  if (step)
    out.push(
      `${whose(step)} ${lineOf(step.account).word} went up in ${MONTH[stepped(step.company, step.account)!]} and has stayed there since.`,
    );
  return out;
}
const MONTH: Record<string, string> = { Aug: "August", Sep: "September", Oct: "October" };

export function ReasonsBand() {
  const { line, cur, posted } = useFront();
  const [hot, setHot] = useState<string>();
  const { diff, way } = gap(line, posted);
  const list = movers(line, posted);
  const top = list.slice(0, 6);
  const rest = list.slice(6);
  const left = rest.reduce((s, m) => s + m.value, 0);
  const values = [diff, left, ...top.map((m) => m.value)];
  const down = Math.max(0, ...values.map((v) => -v));
  const up = Math.max(0, ...values);
  const bar = (v: number): Vars => ({
    "--zero": down / (down + up),
    "--w": Math.abs(v) / (down + up),
  });

  return (
    <Band tone="navy">
      <SectionHead
        eyebrow="Actual against budget"
        title={
          <>
            Why {being(line)} {lineOf(line).word} <N>{money(diff, cur)}</N> {way} budget?
          </>
        }
      />
      <div className="fr-two fr-why">
        <div className="fr-answer">
          <h3>Nash answers</h3>
          <p>
            {answer(line, posted, cur).map((b, i) =>
              typeof b === "string" ? (
                b
              ) : (
                <mark
                  key={i}
                  data-hot={hot === keyOf(b) || undefined}
                  onPointerEnter={() => setHot(keyOf(b))}
                  onPointerLeave={() => setHot(undefined)}
                >
                  {money(b.value, cur)}
                </mark>
              ),
            )}
          </p>
          <Note>
            Nash is the assistant inside NashOS. The figures in an answer go through automatic
            checks before you see it. Nash can still be wrong, and the app says so.{" "}
            <Link to="/inside-nash">What Nash can do</Link>
          </Note>
        </div>
        <div>
          <ul className="fr-movers" role="list">
            {top.map((m) => (
              <li
                key={keyOf(m)}
                data-hot={hot === keyOf(m) || undefined}
                data-good={m.value > 0 || undefined}
                onPointerEnter={() => setHot(keyOf(m))}
                onPointerLeave={() => setHot(undefined)}
              >
                <b>
                  {companyName(m.company)}, {lineOf(m.account).word}
                </b>
                <i style={bar(m.value)} aria-hidden="true" />
                <N>{cell(m.value, cur)}</N>
              </li>
            ))}
            {rest.length ? (
              <li data-good={left > 0 || undefined}>
                <b>{rest.length} smaller ones</b>
                <i style={bar(left)} aria-hidden="true" />
                <N>{cell(left, cur)}</N>
              </li>
            ) : null}
            <li className="fr-sum" data-good={diff > 0 || undefined}>
              <b>Together</b>
              <i style={bar(diff)} aria-hidden="true" />
              <N>{cell(diff, cur)}</N>
            </li>
          </ul>
          <p className="fr-unit">
            Largest movements first, {UNIT[cur]}. A figure in brackets lowers the result.
          </p>
        </div>
      </div>
    </Band>
  );
}
