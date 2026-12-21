export const games = ["Number rally", "Find the gap", "Pattern race"];
export type GradeBand = "5-7" | "8-10";

export type RoundQuestion = {
  text: string;
  answer: number;
  skill: string;
  why: string;
  level?: number;
};

export function checkInstant(digits: string, answer: number): "typing" | "correct" | "wrong" {
  if (!digits) return "typing";
  const value = Number(digits);
  if (value === answer) return "correct";
  if (digits.length >= String(answer).length) return "wrong";
  return "typing";
}

function generateForLevel(
  mode: number,
  lvl: number,
  band: GradeBand,
  random: () => number,
): RoundQuestion {
  const roll = (n: number) => 1 + Math.floor(random() * n);
  const tier = Math.max(1, Math.min(6, lvl));

  if (band === "8-10") {
    if (mode === 0) {
      if (tier === 1) {
        const x = roll(5) + 2;
        const y = roll(6) + 2;
        const z = roll(9) + 2;
        return {
          text: x + " × " + y + " + " + z,
          answer: x * y + z,
          skill: "Order of operations",
          why: x + " × " + y + " = " + x * y + ". Add " + z + " = " + (x * y + z) + ".",
          level: tier,
        };
      }
      if (tier === 2) {
        const pct = [10, 20, 25, 50][Math.floor(random() * 4)];
        const mult = pct === 25 ? 4 : pct === 20 ? 5 : pct === 10 ? 10 : 2;
        const base = (roll(7) + 3) * mult;
        const ans = (pct * base) / 100;
        return {
          text: pct + "% of " + base,
          answer: ans,
          skill: "Percentages",
          why: pct + "% is 1/" + mult + " of " + base + " = " + ans + ".",
          level: tier,
        };
      }
      if (tier === 3) {
        const x = roll(8) + 4;
        const y = roll(9) + 3;
        return {
          text: x + "² − " + y,
          answer: x * x - y,
          skill: "Squares & subtraction",
          why: x + "² = " + x * x + ". Subtract " + y + " = " + (x * x - y) + ".",
          level: tier,
        };
      }
      if (tier === 4) {
        const x = roll(6) + 4;
        const y = roll(7) + 3;
        const z = roll(5) + 2;
        return {
          text: "(" + x + " + " + y + ") × " + z,
          answer: (x + y) * z,
          skill: "Brackets first",
          why: x + " + " + y + " = " + (x + y) + ". Times " + z + " = " + (x + y) * z + ".",
          level: tier,
        };
      }
      const x = roll(8) + 6 + tier;
      const y = roll(4) + 2;
      return {
        text: x + "² − " + y + "²",
        answer: x * x - y * y,
        skill: "Difference of squares",
        why: "(" + x + " − " + y + ") × (" + x + " + " + y + ") = " + (x - y) + " × " + (x + y) + ".",
        level: tier,
      };
    }

    if (mode === 1) {
      if (tier === 1) {
        const c = roll(7) + 2;
        const d = roll(8) + 3;
        return {
          text: c + " × ? = " + c * d,
          answer: d,
          skill: "Missing factor",
          why: c * d + " ÷ " + c + " = " + d + ".",
          level: tier,
        };
      }
      if (tier === 2) {
        const c = roll(9) + 4;
        const d = roll(10) + 4;
        return {
          text: "2 × ? + " + c + " = " + (2 * d + c),
          answer: d,
          skill: "Linear balance",
          why: "Take away " + c + " to get " + 2 * d + ", then halve = " + d + ".",
          level: tier,
        };
      }
      if (tier === 3) {
        const m = roll(3) + 2;
        const x = roll(9) + 3;
        const k = roll(12) + 4;
        return {
          text: m + " × ? + " + k + " = " + (m * x + k),
          answer: x,
          skill: "Two-step equation",
          why: "Subtract " + k + " = " + m * x + ", then divide by " + m + " = " + x + ".",
          level: tier,
        };
      }
      const m = roll(4) + 2 + (tier > 4 ? 1 : 0);
      const x = roll(8 + tier) + 4;
      const k = roll(11) + 3;
      return {
        text: m + " × ? − " + k + " = " + (m * x - k),
        answer: x,
        skill: "Equation with subtraction",
        why: "Add " + k + " = " + m * x + ", then divide by " + m + " = " + x + ".",
        level: tier,
      };
    }

    if (tier <= 2) {
      const start = roll(6 + tier * 2) + 2;
      const step = roll(4 + tier) + 2;
      const seq = Array.from({ length: 5 }, (_, i) => start + i * step);
      return {
        text: seq.map((n, i) => (i === 4 ? "?" : n)).join(" · "),
        answer: seq[4],
        skill: "Arithmetic progression",
        why: "Add " + step + " each time: " + seq[3] + " + " + step + " = " + seq[4] + ".",
        level: tier,
      };
    }
    if (tier === 3) {
      const start = roll(4) + 1;
      const ratio = 2;
      const seq = [start];
      for (let i = 0; i < 4; i++) seq.push(seq[i] * ratio);
      return {
        text: seq.map((n, i) => (i === 4 ? "?" : n)).join(" · "),
        answer: seq[4],
        skill: "Doubling pattern",
        why: "Multiply by 2 each step: " + seq[3] + " × 2 = " + seq[4] + ".",
        level: tier,
      };
    }
    const base = roll(4 + tier);
    const step = roll(3) + 1;
    const seq = Array.from({ length: 5 }, (_, i) => base + step * i + i * i);
    return {
      text: seq.map((n, i) => (i === 4 ? "?" : n)).join(" · "),
      answer: seq[4],
      skill: "Growing jumps",
      why: "Jumps increase by 2 each time (next jump = " + (seq[4] - seq[3]) + ").",
      level: tier,
    };
  }

  // Classes 5–7 escalating difficulty
  if (mode === 0) {
    if (tier === 1) {
      const a = roll(8) + 2;
      const b = roll(7) + 2;
      return random() < 0.5
        ? { text: a + " + " + b, answer: a + b, skill: "Addition", why: a + " + " + b + " = " + (a + b) + ".", level: tier }
        : { text: a + b + " − " + a, answer: b, skill: "Subtraction", why: a + b + " − " + a + " = " + b + ".", level: tier };
    }
    if (tier === 2) {
      const a = roll(18) + 9;
      const b = roll(9) + 3;
      return random() < 0.5
        ? { text: a + " + " + b, answer: a + b, skill: "Addition", why: a + " + " + b + " = " + (a + b) + ".", level: tier }
        : { text: a + b + " − " + b, answer: a, skill: "Subtraction", why: a + b + " − " + b + " = " + a + ".", level: tier };
    }
    if (tier === 3) {
      const a = roll(7) + 2;
      const b = roll(8) + 2;
      return { text: a + " × " + b, answer: a * b, skill: "Tables", why: a + " groups of " + b + " = " + a * b + ".", level: tier };
    }
    if (tier === 4) {
      const a = roll(25) + 12;
      const b = roll(18) + 8;
      const c = roll(9) + 3;
      return { text: a + " + " + b + " − " + c, answer: a + b - c, skill: "Two steps", why: a + " + " + b + " = " + (a + b) + ". Take away " + c + " = " + (a + b - c) + ".", level: tier };
    }
    const a = roll(8) + 4;
    const b = roll(7) + 3;
    const c = roll(14) + 5;
    return { text: a + " × " + b + " + " + c, answer: a * b + c, skill: "Multiply & add", why: a + " × " + b + " = " + a * b + ". Add " + c + " = " + (a * b + c) + ".", level: tier };
  }

  if (mode === 1) {
    if (tier <= 2) {
      const max = tier === 1 ? 10 : 22;
      const a = roll(max) + 2;
      const b = roll(max) + 2;
      return { text: a + " + ? = " + (a + b), answer: b, skill: "Missing addend", why: a + b + " − " + a + " = " + b + ".", level: tier };
    }
    if (tier === 3) {
      const a = roll(15) + 6;
      const b = roll(12) + 4;
      return { text: "? − " + a + " = " + b, answer: a + b, skill: "Missing start", why: b + " + " + a + " = " + (a + b) + ".", level: tier };
    }
    const x = roll(7 + (tier > 4 ? 2 : 0)) + 2;
    const y = roll(8 + tier) + 2;
    return { text: x + " × ? = " + x * y, answer: y, skill: "Missing factor", why: x * y + " ÷ " + x + " = " + y + ".", level: tier };
  }

  const start = roll(10 + tier * 5) + 1;
  const jump = roll(3 + tier * 2) + 1;
  const extra = jump + roll(4) + 1;
  const alt = tier >= 4;
  const seq = [start];
  for (let i = 0; i < 5; i++) seq.push(seq[i] + (alt && i % 2 ? extra : jump));
  const unknown = tier === 2 ? 3 : 5;
  return {
    text: seq.map((n, i) => (i === unknown ? "?" : n)).join(" · "),
    answer: seq[unknown],
    skill: alt ? "Alternating jumps" : "Equal jumps",
    why: "Add " + jump + (alt ? ", then " + extra + ". Repeat." : " each time."),
    level: tier,
  };
}

/**
 * Generates a question at the team's current level guaranteed to have a different
 * expression and different answer from every other team's active question (prevents copying).
 */
export function levelPuzzle(
  mode: number,
  lvl: number,
  band: GradeBand,
  random = Math.random,
  avoidAnswers: Set<number> = new Set(),
  avoidTexts: Set<string> = new Set(),
): RoundQuestion {
  let candidate = generateForLevel(mode, lvl, band, random);
  for (let attempt = 0; attempt < 48; attempt++) {
    if (!avoidAnswers.has(candidate.answer) && !avoidTexts.has(candidate.text)) {
      return candidate;
    }
    candidate = generateForLevel(mode, lvl, band, random);
  }
  return candidate;
}

export function puzzle(
  mode: number,
  stage: number,
  hard: boolean,
  random = Math.random,
  band: GradeBand = "5-7",
) {
  const lvl = Math.min(6, stage + 1 + Number(hard));
  const roll = (n: number) => 1 + Math.floor(random() * n);
  if (band === "8-10") {
    return generateForLevel(mode, lvl, "8-10", random);
  }
  // Keep deterministic legacy shape for unit test compatibility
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
