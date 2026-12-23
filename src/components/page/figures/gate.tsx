import { Beat, Dot, FigLabel, Figure, Line, Ring } from "../figure";

// /sign-in: "Accounts are set up by the NashOS team. Drop your email and we'll set
// you up." Your line stops at a gate; the line that holds the gate is the team's;
// your place inside is ready. Once the request is sent, the line goes through.
const H = 420;
const Y = 214;
const WALL = 214;
const IN = 484;
const GATE = 70;
const SEAT = 404;

const you = `M 0 ${H} H 38 Q 60 ${H} 60 ${H - 22} V ${Y + 22} Q 60 ${Y} 82 ${Y} H ${WALL - 6}`;
const room =
  `M ${WALL} ${Y - 35} V 88 Q ${WALL} 72 ${WALL + 16} 72 H ${IN - 16} Q ${IN} 72 ${IN} 88` +
  ` V 326 Q ${IN} 342 ${IN - 16} 342 H ${WALL + 16} Q ${WALL} 342 ${WALL} 326 V ${Y + 35}`;
const keeper = `M ${SEAT} 124 H ${WALL + GATE + 40} Q ${WALL + GATE + 18} 124 ${WALL + GATE + 18} 146 V ${Y - 35} H ${WALL + GATE}`;

export function GateFigure({
  open,
  you: youLabel,
  keeper: keeperLabel,
}: {
  open: boolean;
  you: string;
  keeper: string;
}) {
  return (
    <Figure
      w={520}
      h={H}
      labels={
        <>
          <FigLabel x={74} y={Y + 14} tone="accent" i={4}>
            {youLabel}
          </FigLabel>
          <FigLabel x={SEAT + 12} y={96} align="end" i={12}>
            {keeperLabel}
          </FigLabel>
        </>
      }
    >
      <Line d={room} weight="mid" i={5} />
      {/* The gate, hinged at the top of the opening and held open. */}
      <Line d={`M ${WALL} ${Y - 35} H ${WALL + GATE}`} weight="strong" i={12} />
      <Line
        d={`M ${WALL + GATE} ${Y - 35} A ${GATE} ${GATE} 0 0 1 ${WALL} ${Y + 35}`}
        dashed
        i={13}
      />
      <Line d={keeper} weight="strong" i={10} />
      <Dot x={SEAT} y={124} r={5} i={9} />

      <Line d={you} weight="strong" i={0} />
      <Dot x={124} y={Y} r={5} i={3} />
      <Line
        key={open ? "in" : "out"}
        d={`M ${WALL + 6} ${Y} H ${SEAT - 13}`}
        weight={open ? "strong" : "mid"}
        dashed={!open}
        i={open ? 0 : 14}
      />
      <Ring x={SEAT} y={Y} r={13} i={15} />
      {open ? <Dot x={SEAT} y={Y} r={6} i={8} /> : null}

      <Beat d={you} at={[0.5, 1.8]} />
      <Beat d={keeper} at={[2, 3]} />
      <Beat d={`M ${WALL} ${Y} H ${SEAT}`} at={[3.2, 4.2]} />
    </Figure>
  );
}
