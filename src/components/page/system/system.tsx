import "@/styles/pages/system.css";
import type { CSSProperties } from "react";
import { SystemStepper } from "@/components/base/system";
import { Head } from "../blocks";
import { usePlayOnce } from "../play-once";

// The parts of /system. In all three the sentence is the drawing: it is cut into
// pieces and the pieces are the sheets and the stations. It stays one sentence in
// the page, in its order; nothing is written a second time as a label.
type CssVars = CSSProperties & Record<`--${string}`, string | number>;

/** The stepper with this page's head above the steps: the whole column stays in view. */
export function SystemSteps() {
  return (
    <SystemStepper
      head={
        <Head
          eyebrow="Architecture"
          title={
            <>
              {"From modules. "}
              <br />
              <span className="ns-em">To a system.</span>
            </>
          }
          caption="Most EPM tools sell you modules. NashOS gives you one system that operates as one."
        />
      }
    />
  );
}

/** The eight modules with the widths of the three lines in each sheet, in percent: no two alike. */
const MODULES: { name: string; lines: [number, number, number] }[] = [
  { name: "Planning, ", lines: [78, 52, 64] },
  { name: "Close, ", lines: [60, 84, 40] },
  { name: "Reporting, ", lines: [84, 46, 70] },
  { name: "Scenarios, ", lines: [50, 72, 88] },
  { name: "Data, ", lines: [70, 88, 48] },
  { name: "Governance, ", lines: [88, 58, 62] },
  { name: "Consolidation ", lines: [56, 78, 82] },
  { name: "and Allocations. ", lines: [74, 42, 56] },
];
const SYSTEMS = [
  "Decision System, ",
  "Continuous Planning, ",
  "Data Foundation, ",
  "Audit & Control, ",
  "and Agentic Execution. ",
];

/**
 * Eight sheets, each its own copy, against one sheet that runs under all five
 * systems. The small square is a change: it arrives eight times above, one after
 * the other, and once below.
 */
export function Copies() {
  const [eight, playEight] = usePlayOnce<HTMLSpanElement>();
  const [one, playOne] = usePlayOnce<HTMLSpanElement>();
  return (
    <div className="pg-sys-frame">
      <p className="pg-sys-cp">
        <span className="pg-sys-state">{"A conventional EPM footprint spans eight modules: "}</span>
        <span className="pg-sys-eight" ref={eight} data-play={playEight}>
          {MODULES.map(({ name, lines }, i) => {
            const vars: CssVars = { "--i": i };
            return (
              <span className="pg-sys-sheet" key={name} style={vars}>
                <span className="pg-sys-name">{name}</span>
                <span className="pg-sys-paper" aria-hidden="true">
                  {lines.map((w) => (
                    <i key={w} style={{ width: `${w}%` }} />
                  ))}
                  <u />
                </span>
              </span>
            );
          })}
        </span>
        <span className="pg-sys-text">
          {
            "Each is licensed separately, configured separately, and (the part nobody puts on the datasheet) holds its own copy of the model. "
          }
        </span>
        <strong className="pg-sys-state">
          That is why a change to your chart of accounts is a project rather than an edit.
        </strong>
      </p>
      <p className="pg-sys-cp pg-sys-cp-now">
        <span className="pg-sys-state">
          {"NashOS collapses that surface into five systems sharing one data foundation: "}
        </span>
        <span className="pg-sys-five" ref={one} data-play={playOne}>
          {SYSTEMS.map((name) => (
            <span className="pg-sys-name" key={name}>
              {name}
            </span>
          ))}
          <span className="pg-sys-paper" aria-hidden="true">
            <i />
            <i />
            <i />
            <u />
          </span>
        </span>
        <span className="pg-sys-text">
          {"A sixth system, Integrations, connects them to your sources. "}
        </span>
        <strong className="pg-sys-state">
          One model, one set of dimensions, one computation path.
        </strong>
      </p>
    </div>
  );
}

/** Work that ends: each line runs and stops at a bar. */
export function Stops({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="pg-sys-stops">
      <h3>{title}</h3>
      <ul role="list">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

const OLD_LOOP = [
  "build the model, ",
  "model the change, ",
  "run the scenario, ",
  "export the result, ",
  "then rework it when someone finds a discrepancy. ",
];
const NEW_LOOP = ["You ask, ", "the system executes, ", "and you review the draft and commit it. "];

/**
 * The old loop and the new one on the same five columns: three stations against
 * five, and the width that is saved holds the conclusion. Both run once on one
 * clock when they come into view: the new loop is done after a second, the old
 * one still has to go all the way back.
 */
export function Loops({ title, steps }: { title: string; steps: string[] }) {
  const [ref, play] = usePlayOnce<HTMLDivElement>();
  return (
    <div className="pg-sys-frame pg-sys-loops" ref={ref} data-play={play}>
      <p className="pg-sys-loop">
        <span className="pg-sys-state">{"The old loop is five steps long: "}</span>
        <span className="pg-sys-run pg-sys-run-5">
          {OLD_LOOP.map((t) => (
            <span key={t}>{t}</span>
          ))}
          <i className="pg-sys-back" aria-hidden="true" />
        </span>
        <span className="pg-sys-note">
          Elapsed time is measured in days and most of it is not analysis.
        </span>
      </p>
      <div className="pg-sys-loop pg-sys-loop-now">
        <p>
          <span className="pg-sys-state">{"The NashOS loop is three. "}</span>
          <span className="pg-sys-run pg-sys-run-3">
            {NEW_LOOP.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </span>
          <strong className="pg-sys-state pg-sys-end">
            The model never leaves the system, so there is nothing to reconcile afterwards.
          </strong>
        </p>
        <h3>{title}</h3>
        <ol role="list">
          {steps.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
