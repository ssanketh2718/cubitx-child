// Pure rules are shared by the interactive boards and the release solver.
export const MAX_RAMP_TRIES = 4;
export const weights = [600, 700, 500, 400, 350];
export const massOf = (bits: number) =>
  weights.reduce((sum, w, i) => sum + (bits & (1 << i) ? w : 0), 0);
export const pack = (bits: number, j: number) =>
  (bits ^ (1 << j)) & ~(j === 1 ? 16 : j === 4 ? 2 : 0);
export const fits = (bits: number, second: boolean) =>
  second
    ? bits === 29 && massOf(bits) <= 1900
    : bits === 7 && massOf(bits) <= 2000;
export const hasEnoughWater = (bits: number, second: boolean) =>
  second ? !!(bits & 2) || !!(bits & 16) : !!(bits & 2);
export const hasRequiredCore = (bits: number) => (bits & 5) === 5;
const missingByDay: Record<number, number> = {
  8: 6,
  9: 10,
  10: 5,
  13: 13,
  14: 4,
  16: 13,
  17: 6,
  18: 10,
  20: 6,
  22: 8,
  23: 4,
  24: 5,
  25: 8,
  26: 6,
  27: 10,
  28: 13,
  29: 6,
  30: 5,
};
export function budget(
  day: number,
  kind: string,
  target: number,
  balls: number,
) {
  const cricket = kind === "runs",
    scale = kind === "scale",
    missing = missingByDay[day];
  const available = (
    cricket ? [0, 1, 2, 3, 4, 6] : scale ? [1, 2, 3, 5, 8, 13] : [1, 2, 5, 10]
  ).filter((v) => v !== missing);
  const fewest = Array(target + 1).fill(Infinity);
  fewest[0] = 0;
  for (let n = 1; n <= target; n++)
    for (const v of available)
      if (v > 0 && n >= v) fewest[n] = Math.min(fewest[n], 1 + fewest[n - v]);
  const limit = cricket
    ? balls
    : scale
      ? available.length
      : Math.min(
          ...available.flatMap((a) =>
            available
              .filter((b) => b !== a && target >= a + b)
              .map((b) => 2 + fewest[target - a - b]),
          ),
        );
  const rule = cricket
    ? "Use at least three different scores. Zero counts."
    : scale
      ? "Use at least two different weights. Use each only once."
      : "Your purse has room for only " +
        limit +
        " coins. Use at least two coin values.";
  function valid(moves: number[]) {
    const types = new Set(moves).size;
    return (
      moves.length <= limit &&
      moves.every((x) => available.includes(x)) &&
      moves.reduce((s, x) => s + x, 0) === target &&
      (cricket
        ? moves.length === balls && types >= 3
        : scale
          ? types === moves.length && types >= 2
          : types >= 2)
    );
  }
  return { limit, rule, available, missing, valid };
}

// The model must meet the brief before testing what happens when it fails.
export const briefs: [number, string, string][] = [
  [
    1,
    "Build a tunnel with a flat stop. No metal tools.",
    "What could a marble roll through?",
  ],
  [
    2,
    "Leave a trail on the ground and tie a marker to the gate.",
    "A visitor needs marks they can follow even without a map.",
  ],
  [
    2,
    "Build a cloth roof on narrow poles. Leave the sides open.",
    "What will hold the cloth up?",
  ],
  [
    0,
    "Use a hard container with a soft lining.",
    "Think of something that stays open by itself.",
  ],
  [
    0,
    "Tie the book to a stand and clip the pages.",
    "A weight could slip off a tilted stand.",
  ],
  [
    1,
    "Show the noise level in two ways. Both must be silent.",
    "Which tool adds more noise?",
  ],
  [
    2,
    "Make a soft hand puppet with two visible eyes.",
    "Which item fits over your hand?",
  ],
  [
    0,
    "Use a narrow storage bottle and a wide guide into its neck.",
    "Which shape narrows to a small hole?",
  ],
  [
    1,
    "Use a silhouette and a drawing. Keep your face uncovered.",
    "One image needs a lamp. The other can be held up.",
  ],
  [
    2,
    "Make a flat paper road on solid square supports.",
    "Which items stack firmly under the road?",
  ],
  [
    1,
    "You need a light source and arrows that point the way.",
    "Reflective tape alone cannot make light.",
  ],
  [
    1,
    "Give one clue by sound and one by touch. Nothing should roll.",
    "Which tool makes a sound?",
  ],
  [
    0,
    "Tie a real object to the seat. No drawings.",
    "What can hold a bag in place?",
  ],
  [
    0,
    "Build solid walls. Use a thread to tie down the lid.",
    "Which material can you knot?",
  ],
];
