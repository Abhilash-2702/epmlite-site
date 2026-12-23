import { Fragment } from "react";
import { Link } from "@tanstack/react-router";
import { noBreak } from "@/components/page/no-break";
import { PAGE_PATHS } from "@/lib/pages";

// The generated landing-page prose and FAQ answers reference sibling pages as
// bare paths ("the architecture is at /system"). Rendered as plain strings
// those are dead text: no navigation for the reader and no internal-link
// signal for a crawler. This turns each known path into a real <Link>.
//
// Longest paths first so /for/saas matches before /for, and the trailing
// guard stops /system matching inside /system-something.
const PATHS = [...PAGE_PATHS, "/try"].filter((p) => p !== "/").sort((a, b) => b.length - a.length);

const SPLIT_RE = new RegExp("(" + PATHS.join("|") + ")(?![A-Za-z0-9/-])");

export function Linkified({ text }: { text: string }) {
  const parts = text.split(SPLIT_RE);
  return (
    <>
      {parts.map((part, i) =>
        PATHS.includes(part) ? (
          <Link
            key={i}
            to={part as string}
            className={part.length > 30 ? "pg-link" : "pg-link pg-link-one"}
          >
            {part}
          </Link>
        ) : (
          <Fragment key={i}>{noBreak(part)}</Fragment>
        ),
      )}
    </>
  );
}
