import { Beat, Dot, FigLabel, Figure, Line, Ring } from "../figure";

// Four small drawings for "How they fit". Each one draws the sentence it stands
// above, and every word in it is a word of that sentence. All are 340 x 112.
const W = 340;
const H = 112;
const MID = 56;

/** The fine strokes on the answer: x, how far up, how far down. The marked one moved the line. */
const TRANSACTIONS = [
  [240, 9, 7],
  [252, 16, 9],
  [264, 6, 18],
  [276, 21, 6],
  [288, 12, 14],
  [300, 7, 20],
  [312, 17, 8],
];
const MOVED = 276;

/** Three statements are one model, and an answer runs on to the transactions. */
export function DecisionDrawing() {
  const statements = [
    { name: "P&L", y: 18 },
    { name: "Balance Sheet", y: MID },
    { name: "Cash Flow", y: 94 },
  ];
  return (
    <Figure
      w={W}
      h={H}
      labels={statements.map(({ name, y }) => (
        <FigLabel key={name} x={0} y={y}>
          {name}
        </FigLabel>
      ))}
    >
      {statements.map(({ name, y }) => (
        <Line key={name} d={`M 122 ${y} H 140 C 164 ${y} 164 ${MID} 188 ${MID}`} weight="mid" />
      ))}
      <Line d={`M 192 ${MID} H 328`} weight="strong" i={8} />
      {TRANSACTIONS.map(([x, up, below], i) => (
        <Line
          key={x}
          d={`M ${x} ${MID - up} V ${MID + below}`}
          weight={x === MOVED ? "strong" : "soft"}
          i={14 + i}
        />
      ))}
      <Dot x={MOVED} y={MID - 21} r={3} i={22} />
      <Ring x={190} y={MID} i={8} />
      <Beat d={`M 122 18 H 140 C 164 18 164 ${MID} 188 ${MID} H ${MOVED} V 35`} at={[1.4, 3.6]} />
    </Figure>
  );
}

/** One assumption moves three figures, all at the same time. */
export function PlanningDrawing() {
  const figures = [
    { name: "runway", y: 18 },
    { name: "burn", y: MID },
    { name: "EBITDA", y: 94 },
  ];
  const branch = (y: number) => `M 132 ${MID} C 166 ${MID} 166 ${y} 200 ${y} H 232`;
  return (
    <Figure
      w={W}
      h={H}
      labels={
        <>
          <FigLabel x={0} y={MID} tone="accent">
            headcount
          </FigLabel>
          {figures.map(({ name, y }) => (
            <FigLabel key={name} x={244} y={y} i={12}>
              {name}
            </FigLabel>
          ))}
        </>
      }
    >
      <Line d={`M 88 ${MID} H 132`} weight="strong" />
      {figures.map(({ name, y }) => (
        <Line key={name} d={branch(y)} weight="strong" i={6} />
      ))}
      <Dot x={110} y={MID} r={5} />
      {figures.map(({ name, y }) => (
        <Dot key={name} x={232} y={y} r={3} i={12} />
      ))}
      <Beat d={`M 110 ${MID} H 132`} at={[1.4, 1.8]} />
      {figures.map(({ name, y }) => (
        <Beat key={name} d={branch(y)} at={[1.8, 3.2]} />
      ))}
    </Figure>
  );
}

/** Two reads of the same numbers: the same four on one base line, apart and together. */
export function FoundationDrawing() {
  const apart = [12, 52, 92, 132];
  const together = [200, 240, 280, 320];
  return (
    <Figure
      w={W}
      h={H}
      labels={
        <>
          <FigLabel x={0} y={18}>
            entity view
          </FigLabel>
          <FigLabel x={260} y={18} align="middle">
            consolidated view
          </FigLabel>
        </>
      }
    >
      <Line d="M 0 100 H 340" weight="strong" />
      {apart.map((x, i) => (
        <Line key={x} d={`M ${x} 100 V 44 M ${x - 12} 44 H ${x + 12}`} weight="mid" i={i + 8} />
      ))}
      {together.map((x, i) => (
        <Line key={x} d={`M ${x} 100 V 88 C ${x} 64 260 74 260 44`} weight="mid" i={i + 12} />
      ))}
      <Line d="M 200 44 H 320" weight="mid" i={18} />
      {[...apart, ...together].map((x) => (
        <Dot key={x} x={x} y={100} r={3} i={4} />
      ))}
    </Figure>
  );
}

/** Four sources and one check. A bad load stops there, and the rest go on to one line. */
export function IntegrationsDrawing() {
  const CHECK = 168;
  const sources = [
    { name: "REST", y: 14, loads: [78, 122, 200] },
    { name: "SFTP", y: 42, loads: [98, 146, 218] },
    { name: "CSV", y: 70, loads: [74, 114, 194] },
    { name: "Excel", y: 98, loads: [106, 136, 210] },
  ];
  const lane = (y: number) => `M 52 ${y} H 222 C 252 ${y} 252 ${MID} 284 ${MID}`;
  return (
    <Figure
      w={W}
      h={H}
      labels={sources.map(({ name, y }) => (
        <FigLabel key={name} x={0} y={y}>
          {name}
        </FigLabel>
      ))}
    >
      {sources.map(({ name, y }, i) => (
        <Line key={name} d={lane(y)} i={i} />
      ))}
      <Line d={`M 284 ${MID} H 340`} weight="strong" i={12} />
      <Line d={`M ${CHECK} 0 V ${H}`} weight="strong" i={6} />
      {sources.map(({ name, y, loads }) =>
        loads.map((x, i) => (
          <rect
            key={`${name}-${x}`}
            className="pg-d-strong pg-l-fade"
            x={x - 3}
            y={y - 3}
            width={6}
            height={6}
            rx={1}
            style={{ animationDelay: `${0.5 + i * 0.15}s` }}
          />
        )),
      )}
      <Line d="M 150 65 L 160 75 M 160 65 L 150 75" weight="alarm" i={16} />
      {sources.map(({ name, y }) =>
        name === "CSV" ? (
          <Beat key={name} d={`M 52 ${y} H 150`} at={[1.6, 2.6]} />
        ) : (
          <Beat key={name} d={`${lane(y)} H 340`} at={[1.6, 4.2]} />
        ),
      )}
    </Figure>
  );
}
