import { Fragment, type ReactNode } from "react";
import { noBreak } from "./no-break";

// The body of a blog post. Posts are plain text (lib/posts.ts): blocks split by
// an empty line. The text says itself how it is built ("Step 1", "Tools first",
// "Primitive two"), and four marks make that visible. No mark adds a word:
//
//   "Step 1: Measure error first. You cannot improve..."   a numbered step. Its
//       number hangs in the margin, its first sentence is the heading. A single
//       line break inside a step starts a new paragraph.
//   "[Tools first.] An agent is a model..."   a side heading: the phrase in the
//       brackets hangs in the margin, the sentence runs on beside it.
//   "**Data problem:** a one-off leaked..."   bold, anywhere in a paragraph.
//   "  SALARIES_ENG = HEADCOUNT_ENG × −10000"   indented: a formula.

type Block =
  | { kind: "step"; label: string; title: string; text: string[] }
  | { kind: "side"; lead: string; text: string }
  | { kind: "code"; text: string }
  | { kind: "text"; text: string };

const STEP = /^((?:Step|Phase) \d+): (.+?\.)\s(.+)$/s;
const SIDE = /^\[([^\]]+)\] (.+)$/s;

export function parseBody(body: string): Block[] {
  return body.split("\n\n").map((raw) => {
    const step = STEP.exec(raw);
    if (step) return { kind: "step", label: step[1], title: step[2], text: step[3].split("\n") };
    const side = SIDE.exec(raw);
    if (side) return { kind: "side", lead: side[1], text: side[2] };
    if (raw.startsWith("  ")) return { kind: "code", text: raw.trim() };
    return { kind: "text", text: raw };
  });
}

/** **bold** inside a paragraph. */
function inline(text: string): ReactNode {
  return text
    .split("**")
    .map((t, i) =>
      i % 2 ? <strong key={i}>{noBreak(t)}</strong> : <Fragment key={i}>{noBreak(t)}</Fragment>,
    );
}

export function ArticleBody({ body }: { body: string }) {
  const rows: ReactNode[] = [];
  let run: ReactNode[] = [];
  const flush = () => {
    if (!run.length) return;
    rows.push(
      <div className="pg-art-row" key={`r${rows.length}`}>
        <div className="pg-article">{run}</div>
      </div>,
    );
    run = [];
  };
  parseBody(body).forEach((b, i) => {
    if (b.kind === "step") {
      flush();
      rows.push(
        <section className="pg-art-row pg-art-step" key={`s${i}`}>
          <h2>
            <span className="pg-art-no">{b.label}</span>
            <span className="pg-art-colon">: </span>
            <span className="pg-art-title">{noBreak(b.title)}</span>
          </h2>
          <div className="pg-article">
            {b.text.map((t) => (
              <p key={t.slice(0, 40)}>{inline(t)}</p>
            ))}
          </div>
        </section>,
      );
    } else if (b.kind === "side") {
      flush();
      // A question is a heading of its own; any other phrase runs on into the text.
      const Lead = b.lead.endsWith("?") ? "h2" : "p";
      rows.push(
        <div className="pg-art-row pg-art-side" key={`d${i}`}>
          <Lead className="pg-art-lead">{noBreak(b.lead)} </Lead>
          <div className="pg-article">
            <p>{inline(b.text)}</p>
          </div>
        </div>,
      );
    } else if (b.kind === "code") {
      run.push(<pre key={i}>{b.text}</pre>);
    } else {
      run.push(<p key={i}>{inline(b.text)}</p>);
    }
  });
  flush();
  return <div className="pg-art">{rows}</div>;
}
