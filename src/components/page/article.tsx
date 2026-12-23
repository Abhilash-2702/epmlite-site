import { Fragment, type CSSProperties, type ReactNode } from "react";
import { noBreak } from "./no-break";

// The body of a blog post. Posts are plain text (lib/post-bodies.ts): blocks
// split by an empty line, paragraphs of one block by a line break. The text says
// itself how it is built ("Step 1", "Tools first", "The takeaway is..."), and the
// marks below make that visible. No mark adds a word, and none stands alone
// between two spaces: the words are counted for search engines.
//
//   "Step 1: Measure error first. You cannot improve..."   a numbered step. Its
//       number hangs in the margin, its first sentence is the heading.
//   "[[An agent adds three things.]] ..."   a heading. What follows, up to the
//       next heading, is its part of the text.
//   "[Tools first.] An agent is a model..."   a side heading: the phrase in the
//       brackets hangs in the margin, the sentence runs on beside it.
//   ">The benchmark teams do it in 4."   a paragraph to remember, set large: the
//       opening and, where a post has one, its last word.
//   "-Drafting a first pass of almost anything."   a line of a list.
//   "**Data problem:** a one-off leaked..."   bold.
//   "~HEADCOUNT_ENG~"   a name in the cube, or a formula inside a sentence.
//   "{under 5% is excellent, 5–15% is good, ...}"   grades: a line for each, with
//       its stretch drawn on one scale.
//   "  SALARIES_ENG = HEADCOUNT_ENG × −10000"   indented: a formula of its own.

type Block =
  | { kind: "step"; label: string; title: string; text: string[] }
  | { kind: "part"; title: string }
  | { kind: "side"; lead: string; text: string[] }
  | { kind: "code"; text: string }
  | { kind: "text"; text: string[] };

const STEP = /^((?:Step|Phase) \d+): (.+?\.)\s(.+)$/s;
const PART = /^\[\[(.+?)\]\]\s?(.*)$/s;
const SIDE = /^\[([^\]]+)\] (.+)$/s;

function parseBody(body: string): Block[] {
  return body.split("\n\n").flatMap((raw): Block[] => {
    const step = STEP.exec(raw);
    if (step) return [{ kind: "step", label: step[1], title: step[2], text: step[3].split("\n") }];
    const part = PART.exec(raw);
    if (part) {
      const head: Block = { kind: "part", title: part[1] };
      return part[2] ? [head, { kind: "text", text: part[2].split("\n") }] : [head];
    }
    const side = SIDE.exec(raw);
    if (side) return [{ kind: "side", lead: side[1], text: side[2].split("\n") }];
    if (raw.startsWith("  ")) return [{ kind: "code", text: raw.trim() }];
    return [{ kind: "text", text: raw.split("\n") }];
  });
}

/** A formula breaks in front of its "=", or else in front of a "×", and nowhere else. */
function formula(text: string) {
  const [left, right] = text.split(" = ");
  return right
    ? `${left} =\u00a0${right.replaceAll(" ", "\u00a0")}`
    : text.replaceAll("× ", "×\u00a0");
}

/** **bold** and ~names~ inside a paragraph. */
function inline(text: string): ReactNode {
  return text.split(/(\*\*.+?\*\*|~.+?~)/).map((t, i) => {
    if (t.startsWith("**")) return <strong key={i}>{noBreak(t.slice(2, -2))}</strong>;
    if (t.startsWith("~")) return <code key={i}>{formula(t.slice(1, -1))}</code>;
    return <Fragment key={i}>{noBreak(t)}</Fragment>;
  });
}

/** A phrase in the margin: its hyphenated words stay whole, the long ones too ("draft-before-commit."). */
function margin(text: string): ReactNode {
  return text.split(/(\S+-\S+)/).map((t, i) =>
    i % 2 ? (
      <span className="pg-nb" key={i}>
        {t}
      </span>
    ) : (
      t
    ),
  );
}

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

/** "under 5% is excellent, 5–15% is good": the scale has a tick every 5 percent and is open at its end. */
function Grades({ text }: { text: string }) {
  const last = 8;
  return (
    <ul className="pg-grades" role="list" style={{ "--max": last } as CssVars}>
      {text.split(", ").map((t, i, all) => {
        const grade = i < all.length - 1 ? `${t},` : t;
        const ends = (grade.match(/\d+/g) ?? []).map((n) => Number(n) / 5);
        const open = grade.startsWith("above");
        const from = grade.startsWith("under") ? 0 : ends[0];
        const to = open ? last : ends[ends.length - 1];
        return (
          <li key={grade} className={open ? "pg-grades-open" : undefined}>
            {grade}
            <span
              className="pg-bar"
              aria-hidden="true"
              style={{ "--from": from, "--to": to } as CssVars}
            >
              <i />
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function Paragraph({ text }: { text: string }) {
  if (text.startsWith(">")) return <p className="pg-art-say">{inline(text.slice(1))}</p>;
  const [before, grades, after] = text.split(/\s*[{}]\s*/);
  if (!grades) return <p>{inline(text)}</p>;
  return (
    <>
      <p>{inline(before)}</p>
      <Grades text={grades} />
      {after ? <p>{inline(after)}</p> : null}
    </>
  );
}

/** The paragraphs of a block. Lines with a "-" in front that follow each other are one list. */
function Lines({ lines }: { lines: string[] }) {
  const out: ReactNode[] = [];
  let list: ReactNode[] = [];
  const flush = () => {
    if (list.length)
      out.push(
        <ul className="pg-facts" role="list" key={`l${out.length}`}>
          {list}
        </ul>,
      );
    list = [];
  };
  lines.forEach((line, i) => {
    if (line.startsWith("-")) return list.push(<li key={i}>{inline(line.slice(1))}</li>);
    flush();
    out.push(<Paragraph text={line} key={i} />);
  });
  flush();
  return out;
}

/** Blocks as rows: the margin on the left, the text beside it. */
function Rows({ blocks }: { blocks: Block[] }) {
  const rows: ReactNode[] = [];
  // Paragraphs and formulas that follow each other share a row.
  let run: ReactNode[] = [];
  const flush = () => {
    if (run.length)
      rows.push(
        <div className="pg-art-row" key={`r${rows.length}`}>
          <div className="pg-article">{run}</div>
        </div>,
      );
    run = [];
  };
  blocks.forEach((b, i) => {
    if (b.kind === "text") return run.push(<Lines lines={b.text} key={i} />);
    if (b.kind === "code") return run.push(<pre key={i}>{formula(b.text)}</pre>);
    flush();
    if (b.kind === "step")
      rows.push(
        <section className="pg-art-row pg-art-step" key={i}>
          <h2>
            <span className="pg-art-no">{b.label}</span>
            <span className="pg-art-colon">: </span>
            <span className="pg-art-title">{noBreak(b.title)}</span>
          </h2>
          <div className="pg-article">
            <Lines lines={b.text} />
          </div>
        </section>,
      );
    if (b.kind === "side")
      rows.push(
        <div className="pg-art-row pg-art-side" key={i}>
          <p className="pg-art-lead">{margin(b.lead)} </p>
          <div className="pg-article">
            <Lines lines={b.text} />
          </div>
        </div>,
      );
  });
  flush();
  return rows;
}

export function ArticleBody({ body }: { body: string }) {
  // Cut in front of every [[heading]]: what stands before the first has none.
  const parts: { title?: string; blocks: Block[] }[] = [{ blocks: [] }];
  for (const b of parseBody(body)) {
    if (b.kind === "part") parts.push({ title: b.title, blocks: [] });
    else parts[parts.length - 1].blocks.push(b);
  }
  return (
    <div className="pg-art">
      {parts.map((p) =>
        p.title ? (
          <section className="pg-art-part" key={p.title}>
            <h2>
              {/* its node on the line */}
              <span className="pg-art-no" />
              {noBreak(p.title)}
            </h2>
            <Rows blocks={p.blocks} />
          </section>
        ) : (
          <Rows blocks={p.blocks} key="opening" />
        ),
      )}
    </div>
  );
}
