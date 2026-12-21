export const games = ["Number rally", "Find the gap", "Pattern race"];
export type GradeBand = "5-7" | "8-10";

export function puzzle(
  mode: number,
  stage: number,
  hard: boolean,
  random = Math.random,
  band: GradeBand = "5-7",
) {
  const roll = (n: number) => 1 + Math.floor(random() * n);
  const difficulty = stage + Number(hard);

  if (band === "8-10") {
    if (mode === 0) {
      if (stage === 0) {
        const x = roll(6 + difficulty * 2) + 3;
        const y = roll(8 + difficulty * 2) + 2;
        const z = roll(15 + difficulty * 5);
        return {
          text: x + " × " + y + " + " + z,
          answer: x * y + z,
          skill: "Order of operations",
          why: "Multiply first: " + x + " × " + y + " = " + x * y + ". Then add " + z + ".",
        };
      }
      if (stage === 1) {
        const pct = [10, 20, 25, 50][Math.floor(random() * 4)];
        const mult = pct === 25 ? 4 : pct === 20 ? 5 : pct === 10 ? 10 : 2;
        const base = (roll(8 + difficulty * 2) + 4) * mult;
        return {
          text: pct + "% of " + base,
          answer: (pct * base) / 100,
          skill: "Percentages",
          why: pct + "% is 1/" + mult + " of " + base + ", which is " + (pct * base) / 100 + ".",
        };
      }
      const x = roll(11 + difficulty * 2) + 4;
      const y = roll(8 + difficulty * 2) + 2;
      return {
        text: x + "² − " + y,
        answer: x * x - y,
        skill: "Squares & subtraction",
        why: x + "² = " + x * x + ". Subtract " + y + " to get " + (x * x - y) + ".",
      };
    }
    if (mode === 1) {
      if (stage === 2) {
        const m = roll(5) + 2;
        const x = roll(10 + Number(hard) * 6) + 2;
        const k = roll(12) + 3;
        return {
          text: m + " × ? + " + k + " = " + (m * x + k),
          answer: x,
          skill: "Two-step equation",
          why: "Subtract " + k + " to get " + m * x + ", then divide by " + m + ".",
        };
      }
      const c = roll(9 + difficulty * 2) + 2;
      const d = roll(12 + difficulty * 3) + 5;
      return stage === 0
        ? {
            text: c + " × ? = " + c * d,
            answer: d,
            skill: "Missing factor",
            why: c * d + " ÷ " + c + " = " + d + ".",
          }
        : {
            text: "2 × ? + " + c + " = " + (2 * d + c),
            answer: d,
            skill: "Linear balance",
            why: "Remove " + c + " from both sides to get " + 2 * d + ", then halve it.",
          };
    }
    if (stage === 2) {
      const start = roll(4) + 1;
      const ratio = 2 + (random() < 0.35 && hard ? 1 : 0);
      const seq = [start];
      for (let i = 0; i < 4; i++) seq.push(seq[i] * ratio);
      const unknown = 4;
      return {
        text: seq.map((n, i) => (i === unknown ? "?" : n)).join(" · "),
        answer: seq[unknown],
        skill: "Geometric growth",
        why: "Multiply by " + ratio + " each step: " + seq[3] + " × " + ratio + " = " + seq[4] + ".",
      };
    }
    const base = roll(5 + difficulty * 2);
    const step = roll(3 + difficulty) + 1;
    const seq = Array.from({ length: 5 }, (_, i) => (base + i) * step + (stage === 1 ? i * i : 0));
    const unknown = stage === 1 ? 4 : 3;
    return {
      text: seq.map((n, i) => (i === unknown ? "?" : n)).join(" · "),
      answer: seq[unknown],
      skill: stage === 1 ? "Increasing jumps" : "Linear sequence",
      why:
        stage === 1
          ? "Check the jump between terms — it increases by 2 each time (includes i²)."
          : "Add " + step + " each time: " + seq[2] + " + " + step + " = " + seq[3] + ".",
    };
  }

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

export type Pad = { digits: string; locked: boolean };
export const emptyPads = (count: number): Pad[] =>
  Array.from({ length: count }, () => ({ digits: "", locked: false }));
export function press(pads: Pad[], team: number, key: string) {
  return pads.map((pad, i) => {
    if (i !== team || pad.locked) return pad;
    const { digits } = pad;
    if (key === "lock") return digits ? { digits, locked: true } : pad;
    if (key === "erase") return { digits: digits.slice(0, -1), locked: false };
    if (!/^[0-9]$/.test(key) || digits.length >= 4) return pad;
    return { digits: (digits === "0" ? "" : digits) + key, locked: false };
  });
}
export const gradePads = (pads: Pad[], answer: number) =>
  pads.map((p) => p.locked && p.digits !== "" && Number(p.digits) === answer);
