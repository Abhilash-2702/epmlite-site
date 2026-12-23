import type { ReactNode } from "react";

// The body of a blog post. Posts are plain text (lib/posts.ts): blocks split by
// an empty line. Two kinds of block carry structure, and it is shown:
//
//   "Step 1: Measure error first. You cannot improve..."   a numbered step. Its
//       number hangs in the margin, its first sentence is the heading.
//   "  SALARIES_ENG = HEADCOUNT_ENG × −10000"              indented: a formula.

type Block =
  | { kind: "step"; label: string; title: string; text: string }
  | { kind: "code"; text: string }
  | { kind: "text"; text: string };

const STEP = /^((?:Step|Phase) \d+): (.+?\.) (.+)$/s;

export function parseBody(body: string): Block[] {
  return body.split("\n\n").map((raw) => {
    const step = STEP.exec(raw);
    if (step) return { kind: "step", label: step[1], title: step[2], text: step[3] };
    if (raw.startsWith("  ")) return { kind: "code", text: raw.trim() };
    return { kind: "text", text: raw };
  });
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
            <span className="pg-art-title">{b.title}</span>
          </h2>
          <div className="pg-article">
            <p>{b.text}</p>
          </div>
        </section>,
      );
    } else if (b.kind === "code") {
      run.push(<pre key={i}>{b.text}</pre>);
    } else {
      run.push(<p key={i}>{b.text}</p>);
    }
  });
  flush();
  return <div className="pg-art">{rows}</div>;
}
