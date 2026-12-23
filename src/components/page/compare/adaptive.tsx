import type { ReactNode } from "react";
import { Head } from "../blocks";
import { noBreak } from "../no-break";
import { Bar, Drawing, Label, Node, P, times } from "./parts";

// /vs/adaptive: four statements, each beside a drawing of the fact in its headline.

/** An agent that can read AND write the cube. */
const ReadWrite = () => (
  <Drawing w={320} h={120}>
    <P d="M9 60C9 26 65 26 105 26H238" />
    <P d="M9 60C9 94 65 94 105 94H230" />
    <path d="M239 94l-12 -5.5v11z" className="pg-vd-fill" />
    <path d="M112 26l12 -5.5v11z" className="pg-vd-fill" />
    <Node x={9} y={60} r={8} open />
    <P d="M281 16L319.1 38V82L281 104L242.9 82V38ZM281 60V104M281 60L319.1 38M281 60L242.9 38" />
    <Label x={128} y={16}>
      read
    </Label>
    <Label x={128} y={114}>
      write
    </Label>
  </Drawing>
);

/** 15 algorithms against 2–3: the third one is only drawn as an outline. */
const Algorithms = () => (
  <Drawing w={320} h={116}>
    {times(15, (i) => (
      <Bar key={i} x={i * 17} y={6} w={7} h={44} />
    ))}
    <text x={266} y={38} className="pg-vd-num">
      15
    </text>
    <Bar x={0} y={70} w={7} h={40} c="grey" />
    <Bar x={17} y={70} w={7} h={40} c="grey" />
    <Bar x={34.5} y={70.5} w={6} h={39} c="soft" />
    <text x={266} y={100} className="pg-vd-num pg-vd-num-grey">
      2–3
    </text>
  </Drawing>
);

const SOURCES = [
  "REST",
  "SFTP",
  "Excel",
  "CSV",
  "SAP S/4HANA",
  "NetSuite",
  "QuickBooks Online",
  "Stripe",
];
/** Four sources are self-serve today (solid), four are set up with you (dashed). */
const Connectors = () => (
  <Drawing w={320} h={150}>
    {SOURCES.map((name, i) => {
      const y = 9 + i * 18.8;
      const self = i < 4;
      return (
        <g key={name}>
          <Label x={0} y={y + 4}>
            {name}
          </Label>
          <P d={`M140 ${y}H160C216 ${y} 212 75 266 75`} c={self ? "line" : "dash"} />
          <Node x={140} y={y} open={!self} />
        </g>
      );
    })}
    <P d="M266 75H320" c="heavy" />
    <Node x={266} y={75} r={6} open />
  </Drawing>
);

/** Two prices. Adaptive's starts up there; a quote from NashOS rises in steps with
 *  entity count and data volume, and thirty people stand on the first one. */
const TwoPrices = () => (
  <Drawing w={320} h={150}>
    <Bar x={0} y={0} w={320} h={26} c="grey-tint" />
    <P d="M0 26H320" c="grey-line" />
    <Label x={10} y={17}>
      Adaptive
    </Label>
    <text x={310} y={17} textAnchor="end" className="pg-vd-lab">
      six figures
    </text>
    <path d="M0 126V114H188V104H232V94H276V84H320V126Z" className="pg-vd-tint" />
    <P d="M0 114H188V104H232V94H276V84H320" />
    <text x={320} y={75} textAnchor="end" className="pg-vd-lab pg-vd-lab-us">
      NashOS
    </text>
    {times(30, (i) => {
      const x = 9 + (i % 10) * 18.6;
      const y = 77 + Math.floor(i / 10) * 17.5;
      return (
        <g key={i}>
          <Node x={x} y={y - 10} r={3.2} />
          <path d={`M${x - 6} ${y}q0 -6.5 6 -6.5t6 6.5z`} className="pg-vd-fill" />
        </g>
      );
    })}
    <Label x={0} y={145}>
      entity count and data volume
    </Label>
  </Drawing>
);

const STATEMENTS: { drawing: ReactNode; title: string; body: string }[] = [
  {
    drawing: <ReadWrite />,
    title: "Built for the LLM era, not retrofitted",
    body: "Adaptive is a strong product, but its AI features are added on top of an architecture from before LLM tool-use was viable. NashOS was designed around an agent that can read AND write the cube safely.",
  },
  {
    drawing: <Algorithms />,
    title: "Forecasting depth that doesn't require an ML team",
    body: "15 algorithms shipped, with R²/RMSE/MAPE comparisons baked in. Adaptive forecasts are fine for trend extrapolation: for AI-driven what-if, NashOS goes further.",
  },
  {
    drawing: <Connectors />,
    title: "No Workday lock-in required",
    body: "If you're not on Workday HCM, Adaptive's biggest integration advantage doesn't apply. NashOS stays integration-agnostic: REST/SFTP/Excel/CSV self-serve today, with the SAP S/4HANA, NetSuite, QuickBooks Online and Stripe engines built and set up with you.",
  },
  {
    drawing: <TwoPrices />,
    title: "Pricing that lets a 30-person company actually buy it",
    body: "Adaptive's mid-market pricing starts in six figures. NashOS is quoted against your entity count and data volume, for the same core capabilities, at a number the CFO who'd never get budget for Adaptive can actually approve.",
  },
];

export function WhatYouGet() {
  return (
    <>
      <Head title="What you get with NashOS that you don't with Adaptive" />
      <div className="pg-vs-drawn">
        {STATEMENTS.map((s) => (
          <article key={s.title}>
            {s.drawing}
            <div>
              <h3>{noBreak(s.title)}</h3>
              <p>{noBreak(s.body)}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
