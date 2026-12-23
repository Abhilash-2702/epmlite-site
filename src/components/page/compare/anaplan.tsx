import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Head } from "../blocks";
import { noBreak } from "../no-break";
import { usePlayOnce } from "../play-once";
import { ASIDE, sentence } from "./parts";

// /vs/anaplan. The page asks four questions, three of them with two answers to choose
// from, gives its own answer to all four, and then says for four things what Anaplan
// does and what NashOS does. Each of the three has the form of its sentence.

/* ---------- four questions ---------- */

/** A question that names no answers stands alone: the page answers it on the rail below. */
const QUESTIONS: [question: string, first?: string, second?: string][] = [
  [
    "Who operates the model day to day:",
    "a trained model builder,",
    "or the finance lead who owns the numbers?",
  ],
  ["How long until the first real report?"],
  [
    "What is the commercial model:",
    "a six-figure annual contract,",
    "or a quote against your entity count and volume?",
  ],
  [
    "And what is the AI actually allowed to do:",
    "describe the plan,",
    "or change it under review?",
  ],
];

/** The line forks where the question's colon stands. The lit way is the one this page goes. */
function Forks() {
  const [ref, play] = usePlayOnce<HTMLDivElement>();
  return (
    <div className="pg-forks" ref={ref} data-play={play}>
      {QUESTIONS.map(([question, first, second]) => (
        <p className="pg-fork" key={question}>
          <span className="pg-fork-q">{question}</span>
          {first && second ? (
            <>
              {" "}
              <svg viewBox="0 0 92 100" preserveAspectRatio="none" focusable="false" {...ASIDE}>
                <path className="pg-fork-off" d="M0 50C46 50 46 25 92 25" />
                <path className="pg-fork-on" d="M0 50C46 50 46 75 92 75" />
              </svg>
              <span className="pg-fork-a">
                <span>{noBreak(first)}</span>
              </span>{" "}
              <span className="pg-fork-b">
                <span>{noBreak(second)}</span>
              </span>
            </>
          ) : null}
        </p>
      ))}
    </div>
  );
}

/* ---------- the answer to all four, on one rail ---------- */

const ANSWERS = [
  "a finance lead can start from a guided set-up on the company's own file, with our team alongside;",
  "planning, reporting and consolidation sit on one 10-dimension cube rather than separate builds;",
  "pricing is quoted to your scale;",
  "and the agent drafts writes that a person approves.",
];

export function HowToEvaluate() {
  return (
    <>
      <Head
        title="How to evaluate Anaplan alternatives"
        caption="The feature grid rarely decides these projects. Four questions do."
      />
      <p className="pg-vs-lead">
        Most Anaplan alternatives get compared on a grid of features, and the grid rarely settles
        anything.
      </p>
      <Forks />
      <div className="pg-rail">
        <p className="pg-rail-lead">
          {noBreak("On those four, NashOS is built for the mid-market answer:")}
        </p>
        <p className="pg-rail-stops">
          {sentence(ANSWERS.map((a) => <span key={a}>{noBreak(a)}</span>))}
        </p>
      </div>
      <div className="pg-aside2">
        <p>
          Forecasting is its own comparison: NashOS fits 15 algorithms and scores them on holdout
          error, covered in depth on the{" "}
          <Link className="pg-link" to="/ai-forecasting-software">
            AI forecasting software
          </Link>{" "}
          page, with the practical playbook in{" "}
          <Link
            className="pg-link"
            to="/blog/$slug"
            params={{ slug: "how-to-improve-forecast-accuracy" }}
          >
            how to improve forecast accuracy
          </Link>
          .
        </p>
        <p>
          Anaplan remains the right answer for a <span className="pg-nb">Fortune 500</span> with a{" "}
          {noBreak("20-person")} FP&amp;A team and a dedicated model builder; the table above is
          where the two diverge.
        </p>
      </div>
    </>
  );
}

/* ---------- what they do, what we do ---------- */

/** Theirs: open node, grey, dashed line. Ours: filled, full strength. In the text's own order. */
function Voices({
  title,
  lines,
}: {
  title: string;
  lines: [who: "them" | "us", text: ReactNode][];
}) {
  return (
    <article className="pg-voice">
      <h3>{noBreak(title)}</h3>
      <div>
        {lines.map(([who, text], i) => (
          <p className={`pg-voice-${who}`} key={i}>
            {noBreak(text)}
          </p>
        ))}
      </div>
    </article>
  );
}

export function DayToDay() {
  return (
    <>
      <Head
        title="Anaplan alternatives: what actually changes day to day"
        caption="Feature grids rarely decide these projects. Who operates the model, how fast a change recomputes, and what the agent is allowed to write: those do."
      />
      <div className="pg-voices">
        <Voices
          title="AI is the foundation, not a feature"
          lines={[
            ["them", "Anaplan's chat sits on top of a model-builder paradigm from 2010."],
            [
              "us",
              "NashOS was designed around LLM tool-use from day one: the chat is how you read AND write to the cube.",
            ],
          ]}
        />
        <Voices
          title="No model-builder team"
          lines={[
            ["them", "Anaplan needs trained model builders and 6+ months."],
            [
              "us",
              "NashOS starts from a guided set-up that takes your own file, maps your accounts and builds your workspace, with our team alongside.",
            ],
          ]}
        />
        <Voices
          title="AI forecasting software, judged on what it writes"
          lines={[
            [
              "us",
              <>
                <span className="pg-voice-names">
                  ARIMA, SARIMA, Random Forest, Gradient Boosting, {noBreak("Holt-Winters,")} Neural
                  Net, Ridge, Lasso:
                </span>{" "}
                compared {noBreak("side-by-side")} with R²/RMSE/MAPE. If the question is how to
                improve forecast accuracy, comparing candidates on the same history beats picking
                one by reputation.
              </>,
            ],
            ["them", "Anaplan offers a fraction of this."],
          ]}
        />
        <Voices
          title="Priced for a mid-market budget"
          lines={[
            ["them", "An Anaplan-tier deployment is a six-figure annual commitment."],
            [
              "us",
              "NashOS is quoted against your entity count, data volume and rollout pace, so you can run a real plan without an Anaplan-tier budget.",
            ],
          ]}
        />
      </div>
    </>
  );
}
