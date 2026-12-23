// Small path helpers shared by the line figures.

/** Marks at right angles to a horizontal line: one tick per x. */
export const ticksX = (xs: number[], y1: number, y2: number) =>
  xs.map((x) => `M${x} ${y1}V${y2}`).join("");

/** Marks at right angles to a vertical line: one tick per y. */
export const ticksY = (ys: number[], x1: number, x2: number) =>
  ys.map((y) => `M${x1} ${y}H${x2}`).join("");

export const range = (n: number, from = 0, step = 1) =>
  Array.from({ length: n }, (_, i) => from + i * step);

/** From a vertical at x = 84 to the figure's bottom left corner, for a 420 high figure. */
export const OUT = "V390Q84 420 54 420H0";
