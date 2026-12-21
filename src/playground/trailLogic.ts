export type Card = (string | number)[];
export type Outcome = { summary: string; error: string };
export type Round = {
  label: string;
  checks: number;
  hint: boolean;
  first: string;
  last: string;
};
export const modes: Record<string, [string, string, string, string]> = {
  test: ["Fair Tester", "Compare two things", "B2", "Fair comparison"],
  rows: ["Reason Builder", "Make equal rows", "B1", "Factors and leftovers"],
  pack: ["Wise Planner", "Pack within a limit", "C1", "Working within limits"],
  find: ["Sharp Eye", "Rule out a lookalike", "A2", "Missing information"],
  order: ["Mind Changer", "Put four in order", "C2", "Revising a plan"],
  path: ["Smart Checker", "Draw a route", "B3", "Checking a route"],
};
export const focus = [
  "Reasons and evidence",
  "Questions and missing clues",
  "Weak claims and trade-offs",
  "Review and reuse",
];
export function target(day: number, phase: number) {
  const first = day === 1 || day === 30 ? 0 : (day * 5) % 3;
  return [first, first, (first + 1) % 3][phase];
}
export function initial(day: number, phase: number) {
  // First show two differences, then a different distraction, then an equal pair.
  if (day === 1) return [3, 5, 0][phase] ?? 0;
  const t = target(day, phase),
    offset = day === 1 && phase === 0 ? 1 : ((day + phase) % 2) + 1;
  const base = (day * 3 + phase) % 8;
  if (phase === 1 && day % 3 === 0) return base | ((base ^ (1 << t)) << 3);
  if (day >= 15 && phase === 2) return base | ((base ^ 7) << 3);
  if (day > 6 && phase === 0 && day % 4 === 1) return base | (base << 3);
  return base | ((base ^ (1 << t) ^ (1 << ((t + offset) % 3))) << 3);
}
export function different(bits: number) {
  return (bits & 7) ^ (bits >> 3);
}
export function factors(n: number) {
  return Array.from({ length: Math.floor(Math.sqrt(n)) - 1 }, (_, i) => i + 2);
}
export function bag(card: Card, phase: number, day = 1) {
  const [a, b, c, d, e] = card.slice(9).map(Number);
  return {
    limit: +card[3],
    items: [a, b, c, d, e, c / 2],
    need: (day % 3 === 0 ? phase === 1 : phase === 0) ? c : c / 2,
  };
}
export function picked(mask: number, n: number) {
  return Array.from({ length: n }, (_, i) => i).filter((i) => mask & (1 << i));
}
export function puzzle(day: number, phase: number) {
  const answer = (day * 3 + phase * 5) % 8;
  const missing = (day + phase) % 3;
  const values = [
    answer,
    answer ^ (1 << missing),
    answer ^ (1 << ((missing + 1) % 3)),
    answer ^ (1 << ((missing + 2) % 3)),
  ];
  const rotate = (day + phase * 3) % 4;
  return {
    answer,
    missing,
    values: values.slice(rotate).concat(values.slice(0, rotate)),
  };
}
export function lineUp(day: number, phase: number) {
  const a = day % 4,
    b = (a + 1 + (day % 3)) % 4,
    [c, d] = [0, 1, 2, 3].filter((x) => x !== a && x !== b);
  return phase ? [c, b, d, a] : [a, c, b, d];
}
// The same board is traversable after the closure. Reflect and rotate a proven layout.
export function mapFor(day: number, phase: number) {
  const side = day > 15 ? 5 : 4;
  function pos(x: number, y: number) {
    if (day & 1) x = side - 1 - x;
    if (day & 2) y = side - 1 - y;
    return day & 4 ? x * side + y : y * side + x;
  }
  const k = 1 + (Math.floor(day / 4) % (side - 2));
  const end = side - 1;
  const stop = phase ? pos(day > 9 ? k : 0, end) : pos(end, day > 12 ? k : 0);
  const walls = phase
    ? [pos(k, 0), pos(1, 1), pos(end, k)]
    : [pos(0, k), pos(1, 1), pos(k, end)];
  return { side, start: pos(0, 0), end: pos(end, end), stop, walls };
}
export function adjacent(x: number, y: number, s: number) {
  return (
    Math.abs((x % s) - (y % s)) +
      Math.abs(Math.floor(x / s) - Math.floor(y / s)) ===
    1
  );
}
export function evaluate(
  card: Card,
  day: number,
  phase: number,
  mask: number,
  seq: number[],
): Outcome {
  const kind = card[0];
  const result = (summary: string, error = "") => ({ summary, error });
  if (kind === "test") {
    const diff = picked(different(mask), 3),
      t = target(day, phase);
    const summary = diff.length
      ? "Changed " + diff.map((i) => card[i + 3]).join(" and ")
      : "Both the same";
    return result(
      summary +
        " • " +
        card[6 + 2 * t + ((mask >> t) & 1)] +
        " vs " +
        card[6 + 2 * t + ((mask >> (t + 3)) & 1)],
      !diff.includes(t)
        ? "Both have the same " + card[t + 3] + "."
        : diff.length > 1
          ? "More than one thing is different. Make the other settings match."
          : "",
    );
  }
  if (kind === "pack") {
    const { items, limit, need } = bag(card, phase, day);
    const ids = picked(mask, 6),
      mass = ids.reduce((v, i) => v + items[i], 0);
    const summary =
      ids.map((i) => (i === 5 ? "Small bottle" : card[4 + i])).join(", ") +
      " · " +
      mass +
      " g";
    return result(
      summary,
      (mask & 3) !== 3
        ? "Check the two things you must take."
        : (mask & 36) === 36
          ? "There is space for only one bottle."
          : !(mask & 36) || (mask & 32 && need > items[5])
            ? "Will you have enough water?"
            : mass > limit
              ? "Too heavy by " + (mass - limit) + " g."
              : need === items[5] && !(mask & 8)
                ? "You still need the " + String(card[7]).toLowerCase() + "."
                : "",
    );
  }
  if (kind === "rows") {
    const n = +card[phase + 3],
      widths = factors(n);
    if (mask === -1)
      return result(
        "No equal rows for " + n,
        widths.some((w) => n % w === 0)
          ? "Check for a row with no leftovers."
          : widths.some((w) => !seq.includes(w))
            ? "Show what happens with each short side."
            : "",
      );
    const left = n % mask;
    return result(
      Math.floor(n / mask) + " × " + mask + " and " + left + " left",
      !widths.includes(mask)
        ? "Pick the short side."
        : left
          ? left + " left over. Try a different row size."
          : "",
    );
  }
  if (kind === "find") {
    const { values, answer, missing } = puzzle(day, phase);
    const summary =
      String(card[4 + missing]) +
      " checked • " +
      String.fromCharCode(65 + mask);
    return result(
      summary,
      seq[0] !== missing
        ? "Which detail is missing from the card?"
        : values[mask] !== answer
          ? "One detail does not match. Compare all three."
          : "",
    );
  }
  if (kind === "order") {
    const [a, b, c, d] = lineUp(day, phase),
      ix = (n: number) => seq.indexOf(n);
    return result(
      seq.map((i) => card[i + 3]).join(" → "),
      seq.length !== 4 || new Set(seq).size !== 4
        ? "Use all four cards."
        : ix(a) >= ix(b)
          ? card[a + 3] + " must come before " + card[b + 3] + "."
          : ix(c) !== ix(b) + 1
            ? card[c + 3] + " goes just after " + card[b + 3] + "."
            : ix(d) === 0 || ix(d) === 3
              ? card[d + 3] + " needs a middle spot."
              : "",
    );
  }
  const m = mapFor(day, phase);
  const valid =
    seq[0] === m.start &&
    seq.every(
      (x, i) =>
        x >= 0 &&
        x < m.side ** 2 &&
        !m.walls.includes(x) &&
        (!i || adjacent(seq[i - 1], x, m.side)),
    );
  return result(
    seq.length -
      1 +
      " steps · " +
      (seq.includes(m.stop) ? "via star" : "missed star"),
    !valid
      ? "The path crosses a closed road."
      : !seq.includes(m.stop)
        ? "Visit the star first."
        : seq.at(-1) !== m.end
          ? "Finish at the flag."
          : seq.length - 1 > 2 * (m.side - 1)
            ? "Can you cut out a turn?"
            : "",
  );
}
export function rounds(kind: string) {
  return kind === "test" || kind === "rows" ? 3 : 2;
}
export function signal(kind: string, history: Round[]) {
  if (history.length !== rounds(kind)) return "Not observed";
  return history.some((r) => r.hint || r.checks > 1)
    ? "With support or retries"
    : "Completed on first checks";
}
// No skill award from a single run. A badge records repeated play across distinct days only.
export function trailAwards(rows: { task: string; detail: string }[]) {
  const days = new Map<string, Set<string>>(),
    wins = new Set<string>();
  for (const row of rows) {
    const match = /^d([1-9]|[12]\d|30)m[1-5]$/.exec(row.task);
    if (!match || !row.detail.startsWith("Edition → Trail 1\n")) continue;
    const mode = row.detail.match(/^Board → (\w+)$/m)?.[1];
    if (!mode || !Object.hasOwn(modes, mode)) continue;
    if (row.detail.includes("\nRetry → yes\n")) wins.add("Try Again Star");
    if (!row.detail.includes("\nRecord → Completed on first checks\n"))
      continue;
    const set = days.get(mode) ?? new Set<string>();
    set.add(match[1]);
    days.set(mode, set);
    if (set.size >= 3) wins.add(modes[mode][0]);
  }
  return [...wins];
}
