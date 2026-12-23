import { Dot, FigLabel, Figure, Line, Pulse, Ring } from "../figure";

// /privacy: "You can ask us what we hold about you, ask us to correct it, or ask
// us to delete it." Three questions that go in and come back. The mark each one
// brings back says what happened to it: shown, corrected, gone. Dashed, like the
// page itself, while the text is a draft; make it solid when the notice goes.
const R = 21;
const ASK = [
  { y: 88, label: "what we hold about you" },
  { y: 196, label: "correct it" },
  { y: 304, label: "delete it" },
];
const L = 128;

export function PrivacyFigure() {
  const spine = "M84 0V390Q84 420 54 420H0";
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          {ASK.map((a, k) => (
            <FigLabel key={a.label} x={L + 26} y={a.y - 46} i={4 + k * 6}>
              {a.label}
            </FigLabel>
          ))}
        </>
      }
    >
      <Line d={spine} weight="strong" dashed />
      {ASK.map((a, k) => (
        <g key={a.y}>
          <Line
            d={`M510 ${a.y - R}H${L}A${R} ${R} 0 0 0 ${L} ${a.y + R}H510`}
            weight="mid"
            i={2 + k * 6}
          />
          <Line d={`M84 ${a.y}H${L - R}`} weight="soft" i={2 + k * 6} />
        </g>
      ))}
      {/* the mark on its way in, and on its way back */}
      <Dot x={430} y={ASK[0].y + R} r={5.5} i={8} />
      <Ring x={300} y={ASK[1].y - R} r={5.5} weight="mid" i={12} />
      <Dot x={430} y={ASK[1].y + R} r={5.5} i={15} />
      <Dot x={300} y={ASK[2].y - R} r={5.5} weight="mid" i={18} />
      <Ring x={430} y={ASK[2].y + R} r={6} weight="mid" dashed i={21} />
      {ASK.map((a, k) => (
        <Pulse
          key={a.y}
          stay
          d={`M510 ${a.y - R}H${L}A${R} ${R} 0 0 0 ${L} ${a.y + R}H510`}
          dur={7}
          begin={1 + k * 2.3}
        />
      ))}
      <Pulse d={spine} dur={8} begin={3} />
    </Figure>
  );
}
