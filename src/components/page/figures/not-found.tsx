import { Beat, FigLabel, Figure, Line, Pulse, Ring } from "../figure";

// The 404 page: "That page isn't here. Here's what is." The line you followed
// stops. Six others start, one for each link below. Give it the page's own list.
export function NotFoundFigure({ paths }: { paths: string[] }) {
  const y = (k: number) => 176 + k * 36;
  const join = (k: number) =>
    `M352 ${y(k)}H${154 + k * 8}Q84 ${y(k)} 84 ${y(k) + 46 > 384 ? 384 : y(k) + 46}`;
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          <FigLabel x={289} y={50} align="middle" size="big" tone="alarm" i={6}>
            404
          </FigLabel>
          {paths.map((p, k) => (
            <FigLabel key={p} x={368} y={y(k)} level i={12 + k * 2}>
              {p}
            </FigLabel>
          ))}
        </>
      }
    >
      {/* The line that ends. What comes along it comes no further. */}
      <Line d="M516 78H372" weight="strong" i={0} />
      <Line d="M372 63V93" weight="alarm" i={4} />
      <Beat d="M516 78H376" at={[0.9, 2.4]} />
      <Line d="M206 78H114Q84 78 84 108V214" weight="faint" dashed i={5} />
      {paths.map((p, k) => (
        <Line key={p} d={join(k)} weight="mid" i={10 + k * 2} />
      ))}
      {paths.map((p, k) => (
        <Ring key={p} x={352} y={y(k)} r={4} i={10 + k * 2} />
      ))}
      <Line d="M84 222V390Q84 420 54 420H0" weight="strong" i={24} />
      {paths.map((p, k) =>
        k % 2 ? null : (
          <Pulse key={p} d={`${join(k)}V390Q84 420 54 420H0`} dur={8 + k} begin={1 + k * 1.7} />
        ),
      )}
    </Figure>
  );
}
