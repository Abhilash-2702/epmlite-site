// Nine pillars on one cube, one on each field of it: where they stand and how high they
// are. For the hero's figure, and for the small cube at the end of every section's head.

export const TOP = { x: 240, y: 70 }; // the back corner of the cube
export const DX = 190;
export const DY = 95;
export const HALF = 19; // half the width of a pillar

// How high each pillar is, by its field: [column, row], counted from the back corner.
const HIGH: [number, number, number][] = [
  [0, 0, 88],
  [1, 0, 72],
  [0, 1, 79],
  [2, 0, 70],
  [1, 1, 95],
  [0, 2, 59],
  [2, 1, 50],
  [1, 2, 66],
  [2, 2, 43],
];

/** Back to front, so that a pillar never covers one that stands before it. */
export const PILLARS = HIGH.map(([c, r, high]) => {
  const x = TOP.x + ((c - r) * DX) / 3;
  const foot = TOP.y + ((c + r + 1) * DY) / 3;
  return { key: `${c}${r}`, x, foot, top: foot - high };
});

/** Round the eight outer ones, then to the one in the middle: the way the agent goes,
    and the order in which the page tells of them. */
export const ORDER = ["02", "01", "00", "10", "20", "21", "22", "12", "11"];
