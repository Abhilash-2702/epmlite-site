import { FigLabel, Figure, Line, Pulse, Ring, Sheet } from "../figure";
import { OUT } from "./shapes";

// /privacy: "You can ask us what we hold about you, ask us to correct it, or ask
// us to delete it." The same record three times: as it is held, with one line put
// right, and gone. The page's own line is dashed, like the text while it is a
// draft; make it solid when the notice goes.
const X = 128;
const W = 384;
const H = 74;
const CARD = [38, 164, 290];

/** Somebody's record: who it is, and what is held about them. */
function Person({ y, i }: { y: number; i: number }) {
  return (
    <>
      <Ring x={X + 38} y={y + 27} r={9} weight="mid" i={i} />
      <Line
        d={`M${X + 20} ${y + 58}C${X + 20} ${y + 37} ${X + 56} ${y + 37} ${X + 56} ${y + 58}`}
        weight="mid"
        i={i}
      />
    </>
  );
}

export function PrivacyFigure() {
  const [held, corrected, gone] = CARD;
  const line = (y: number, k: number, w: number) => `M${X + 88} ${y + 19 + k * 18}h${w}`;
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          {["what we hold about you", "correct it", "delete it"].map((ask, k) => (
            <FigLabel key={ask} x={X} y={CARD[k] - 32} i={3 + k * 7} tone="accent">
              {ask}
            </FigLabel>
          ))}
        </>
      }
    >
      <Line d={`M84 0${OUT}`} weight="strong" dashed />
      {CARD.map((y, k) => (
        <Line key={y} d={`M84 ${y + H / 2}H${X}`} weight="soft" i={2 + k * 7} />
      ))}
      <Sheet x={X} y={held} w={W} h={H} weight="mid" i={3} />
      <Person y={held} i={5} />
      <Line d={line(held, 0, 210) + line(held, 1, 122) + line(held, 2, 264)} weight="mid" i={5} />

      <Sheet x={X} y={corrected} w={W} h={H} weight="mid" i={10} />
      <Person y={corrected} i={12} />
      <Line d={line(corrected, 0, 210) + line(corrected, 2, 264)} weight="mid" i={12} />
      {/* the wrong line crossed out, the right one after it */}
      <Line d={line(corrected, 1, 122)} weight="faint" i={12} />
      <Line d={`M${X + 140} ${corrected + 46}l18 -18`} weight="mid" i={14} />
      <Line d={`M${X + 226} ${corrected + 37}h112`} weight="strong" i={16} />

      <Sheet x={X} y={gone} w={W} h={H} weight="soft" dashed i={17} />
      {CARD.map((y, k) => (
        <Ring key={y} x={84} y={y + H / 2} i={2 + k * 7} />
      ))}
      <Pulse d={`M84 0${OUT}`} dur={8} begin={3} />
    </Figure>
  );
}
