import { FigLabel, Figure, Line, Pulse } from "../figure";
import { OUT, range, ticksX } from "./shapes";

// /security/subprocessors: the table's first column and its last one, "When", in
// the table's own words. One row each, one month wide. Always is an unbroken line,
// every night is a tick a night, "whenever used" is short runs, and an error is one
// terracotta mark. Keep the rows in step with ROWS in the route.
const X0 = 92;
const NIGHT = 13.6;
const nights = range(31, X0 + 6, NIGHT);
type When = "always" | "used" | "jobs" | "error" | "nightly";
const ROWS: { name: string; when: When; says: string }[] = [
  { name: "Railway", when: "always", says: "Always" },
  { name: "Vercel", when: "always", says: "Always" },
  { name: "Anthropic", when: "used", says: "close run" },
  { name: "Resend", when: "always", says: "Always" },
  { name: "GitHub", when: "jobs", says: "every night" },
  { name: "Sentry", when: "error", says: "an error occurs" },
  { name: "Cloudflare", when: "nightly", says: "Every night" },
];
const y = (k: number) => 34 + k * 57;

/** Every mark hangs below its line: above it stand the words. */
function Rhythm({ when, at, i }: { when: When; at: number; i: number }) {
  if (when === "always") return <Line d={`M84 ${at}H512`} weight="strong" i={i} />;
  return (
    <>
      <Line d={`M84 ${at}H512`} weight="faint" i={i} />
      {when === "used" ? (
        <Line
          d={`M112 ${at}h34M160 ${at}h12M196 ${at}h58M270 ${at}h18M312 ${at}h9M336 ${at}h47M398 ${at}h14M430 ${at}h36M482 ${at}h14`}
          weight="strong"
          i={i + 2}
        />
      ) : null}
      {when === "error" ? <Line d={`M448 ${at}V${at + 15}`} weight="alarm" i={i + 3} /> : null}
      {when === "jobs" || when === "nightly" ? (
        <Line d={ticksX(nights, at, at + 8)} weight="mid" i={i + 2} />
      ) : null}
      {when === "jobs" ? (
        // the monthly restore test, and one environment being provisioned
        <Line
          d={`M${nights[24]} ${at}V${at + 17}M${nights[9]} ${at}H${nights[11]}`}
          weight="strong"
          i={i + 3}
        />
      ) : null}
    </>
  );
}

export function SubprocessorsFigure() {
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          {ROWS.map((r, k) => (
            <FigLabel key={r.name} x={98} y={y(k) - 30} i={2 + k * 2} tone="accent">
              {r.name}
            </FigLabel>
          ))}
          {ROWS.map((r, k) => (
            <FigLabel key={r.name} x={512} y={y(k) - 30} align="end" i={4 + k * 2}>
              {r.says}
            </FigLabel>
          ))}
          <FigLabel x={264} y={y(2) - 30} i={8}>
            Nash
          </FigLabel>
        </>
      }
    >
      <Line d={`M84 ${y(0)}${OUT}`} weight="strong" i={0} />
      {ROWS.map((r, k) => (
        <Rhythm key={r.name} when={r.when} at={y(k)} i={2 + k * 2} />
      ))}
      {[0, 1, 3].map((k) => (
        <Pulse key={k} d={`M512 ${y(k)}H84${OUT}`} dur={9 + k} begin={1 + k * 3} />
      ))}
    </Figure>
  );
}
