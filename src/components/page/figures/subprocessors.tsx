import { FigLabel, Figure, Line, Pulse } from "../figure";
import { OUT, range, ticksX } from "./shapes";

// /security/subprocessors: seven third parties and the last column of the table,
// "When". One row each, one month wide. Always is an unbroken line, every night
// is a tick a night, "whenever used" is short runs, and an error is one
// terracotta mark. Keep the rows in step with ROWS in the route.
const X0 = 92;
const NIGHT = 13.6;
const nights = range(31, X0 + 6, NIGHT);
type When = "always" | "used" | "jobs" | "error" | "nightly";
const ROWS: { name: string; when: When }[] = [
  { name: "Railway", when: "always" },
  { name: "Vercel", when: "always" },
  { name: "Anthropic", when: "used" },
  { name: "Resend", when: "always" },
  { name: "GitHub", when: "jobs" },
  { name: "Sentry", when: "error" },
  { name: "Cloudflare", when: "nightly" },
];
const y = (k: number) => 30 + k * 53;

function Rhythm({ when, at, i }: { when: When; at: number; i: number }) {
  if (when === "always") return <Line d={`M84 ${at}H512`} weight="strong" i={i} />;
  if (when === "used")
    return (
      <>
        <Line d={`M84 ${at}H512`} weight="faint" i={i} />
        <Line
          d={`M112 ${at}h34M160 ${at}h12M196 ${at}h58M270 ${at}h18M312 ${at}h9M336 ${at}h47M398 ${at}h14M430 ${at}h36M482 ${at}h14`}
          weight="strong"
          i={i + 2}
        />
      </>
    );
  if (when === "error")
    return (
      <>
        <Line d={`M84 ${at}H512`} weight="faint" i={i} />
        <Line d={`M372 ${at + 8}V${at - 8}`} weight="alarm" i={i + 3} />
      </>
    );
  return (
    <>
      <Line d={`M84 ${at}H512`} weight="faint" i={i} />
      <Line d={ticksX(nights, at - 5, at + 5)} weight="mid" i={i + 2} />
      {when === "jobs" ? (
        // the monthly restore test, and one environment being provisioned
        <Line
          d={`M${nights[24]} ${at - 13}V${at + 13}M${nights[9]} ${at}H${nights[11]}`}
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
            <FigLabel key={r.name} x={98} y={y(k) - 26} i={2 + k * 2}>
              {r.name}
            </FigLabel>
          ))}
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
