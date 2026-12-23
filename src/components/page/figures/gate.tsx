import { Beat, Dot, FigLabel, Figure, Line, Ring } from "../figure";

// /sign-in: "Accounts are set up by the NashOS team. Drop your email and we'll set
// you up." Your line stops at a gate; the line that holds the gate is the team's;
// your place inside is ready. Once the request is sent, your line goes through, up
// to the team: they have it. The place stays open until they have set you up.
const H = 380;
const Y = 214;
const X = 34;
const WALL = 226;
const IN = 496;
const GATE = 70;
const SEAT = 416;
const TEAM = 132;
/** Where the team's line comes down to the gate. */
const TURN = WALL + GATE + 18;

const you = `M 0 ${H} H ${X - 22} Q ${X} ${H} ${X} ${H - 22} V ${Y + 22} Q ${X} ${Y} ${X + 22} ${Y} H ${WALL - 6}`;
const room =
  `M ${WALL} ${Y - 35} V 72 Q ${WALL} 56 ${WALL + 16} 56 H ${IN - 16} Q ${IN} 56 ${IN} 72` +
  ` V 284 Q ${IN} 300 ${IN - 16} 300 H ${WALL + 16} Q ${WALL} 300 ${WALL} 284 V ${Y + 35}`;
const keeper = `M ${SEAT} ${TEAM} H ${TURN + 22} Q ${TURN} ${TEAM} ${TURN} ${TEAM + 22} V ${Y - 35} H ${WALL + GATE}`;
const sent = `M ${WALL - 6} ${Y} H ${TURN - 22} Q ${TURN} ${Y} ${TURN} ${Y - 22} V ${Y - 35}`;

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
          <FigLabel x={X + 12} y={Y + 14} tone="accent" i={4}>
            {youLabel}
          </FigLabel>
          <FigLabel x={SEAT + 12} y={76} align="end" i={12}>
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
      {open ? <Ring x={SEAT} y={TEAM} r={13} i={14} /> : null}
      <Dot x={SEAT} y={TEAM} r={5} i={9} />

      <Line d={you} weight="strong" i={0} />
      <Dot x={X + 74} y={Y} r={5} i={3} />
      <Line d={`M ${WALL + 6} ${Y} H ${SEAT - 13}`} weight="mid" dashed i={14} />
      {open ? <Line d={sent} weight="strong" i={0} /> : null}
      <Ring x={SEAT} y={Y} r={13} i={15} />

      <Beat d={you} at={[0.5, 1.8]} />
      <Beat d={keeper} at={[2, 3]} />
      <Beat d={`M ${WALL} ${Y} H ${SEAT}`} at={[3.2, 4.2]} />
    </Figure>
  );
}
