export const games = ["Number rally", "Find the gap", "Pattern race"];
export function puzzle(
  mode: number,
  stage: number,
  hard: boolean,
  random = Math.random,
) {
  const roll = (n: number) => 1 + Math.floor(random() * n);
  const difficulty = stage + Number(hard);
  const max = [9, 24, 69, 199][difficulty];
  const a = roll(max) + difficulty * 4,
    b = roll(max) + difficulty * 2;
  const total = a + b;
  if (mode === 0) {
    if (stage >= 2 && random() < 0.4) {
      const c = roll(a);
      return {
        text: a + " + " + b + " − " + c,
        answer: total - c,
        skill: "Two steps",
        why: a + " + " + b + " = " + total + ". Take away " + c + ".",
      };
    }
    return random() < 0.5
      ? {
          text: a + " + " + b,
          answer: total,
          skill: "Addition",
          why: "Check by subtracting " + b + " from " + total + ".",
        }
      : {
          text: total + " − " + a,
          answer: b,
          skill: "Subtraction",
          why: "Check by adding " + a + " and " + b + ".",
        };
  }
  if (mode === 1) {
    if (stage === 2) {
      const x = roll(8) + 1,
        y = roll(hard ? 15 : 9) + 1;
      return {
        text: x + " × ? = " + x * y,
        answer: y,
        skill: "Missing factor",
        why: x * y + " ÷ " + x + " = " + y + ".",
      };
    }
    return stage === 0
      ? {
          text: a + " + ? = " + total,
          answer: b,
          skill: "Missing addend",
          why: total + " − " + a + " = " + b + ".",
        }
      : {
          text: "? − " + a + " = " + b,
          answer: total,
          skill: "Missing start",
          why: b + " + " + a + " = " + total + ".",
        };
  }
  const jump = roll(4 + difficulty * 3),
    extra = jump + roll(5);
  const sequence = [a];
  for (let i = 0; i < 5; i++)
    sequence.push(sequence[i] + (stage === 2 && i % 2 ? extra : jump));
  const unknown = stage === 1 ? 2 : 5;
  return {
    text: sequence.map((n, i) => (i === unknown ? "?" : n)).join(" · "),
    answer: sequence[unknown],
    skill: stage === 2 ? "Alternating jumps" : "Equal jumps",
    why:
      "Add " +
      jump +
      (stage === 2 ? ", then " + extra + ". Repeat." : " each time."),
  };
}
