export type Lang = "en" | "mr" | "hi";

export interface TriText {
  en: string;
  mr: string;
  hi: string;
}

export type Difficulty = 1 | 2 | 3 | 4 | 5;

export type OneScreenConfig =
  | {
      kind: "shadowMatch";
      shape: "umbrella" | "cup" | "kite" | "house" | "tree" | "boat" | "rocket" | "mug" | "bell" | "chair";
      correctIdx: 0 | 1 | 2;
      twist: "flip" | "tall" | "missing";
    }
  | {
      kind: "shareEqual";
      emoji: string;
      total: number;
      options: number[]; // row/basket counts to try (plus optional "none" if prime)
      allowNone?: boolean;
    }
  | {
      kind: "spotDiff";
      mode: "tap" | "fix" | "build";
      labels: [TriText, TriText, TriText];
      vals: [[TriText, TriText], [TriText, TriText], [TriText, TriText]];
      left: [number, number, number];
      right: [number, number, number];
      targetIdx: 0 | 1 | 2; // variable to spot / fix / isolate
    }
  | {
      kind: "roadTile";
      vehicle: string;
      size: 3 | 4 | 5;
      start: number;
      end: number;
      stop?: number;
      blocked: number[];
      maxSteps: number;
    }
  | {
      kind: "viewBox";
      leftName: TriText;
      rightName: TriText;
      leftColor: string;
      rightColor: string;
      targetView: "left" | "right" | "both";
    }
  | {
      kind: "miniBalance";
      leftW: number;
      leftD: number; // 1..4 (equal distance when simple!)
      optionsW: number[];
      allowMoveDist: boolean;
      emoji: string;
    }
  | {
      kind: "tapTrap";
      claim: TriText;
      cards: { top: TriText; reveal: TriText; catch?: boolean }[];
      note: TriText;
    }
  | {
      kind: "bagLite";
      limit: number;
      must: number[]; // indices
      items: { name: TriText; w: number; emoji: string }[];
      swapPair?: [number, number]; // e.g., big bottle vs small bottle
    }
  | {
      kind: "bridge";
      targetCoins: number;
      maxFlat: number;
      maxV: number;
      maxAccord: number;
    }
  | {
      kind: "shadowSlide";
      targetHeight: number;
      tolerance: number;
      mode: "torch" | "sun";
    }
  | {
      kind: "jugs";
      capA: number;
      capB: number;
      target: number;
    }
  | {
      kind: "condense";
      targetDrops: number;
    }
  | {
      kind: "mirror";
      cols: number;
      rows: number;
      start: [number, number, "R" | "D"];
      target: [number, number];
      blocks: [number, number][];
      mirrors: [number, number][];
      solution: ("/" | "\\")[];
    }
  | {
      kind: "gear";
      teeth: number[];
      askDir: "CW" | "CCW";
    }
  | {
      kind: "circuit";
      removedStart: boolean;
    }
  | {
      kind: "order";
      cards: { label: TriText; emoji: string }[];
      clues: TriText[];
      answer: number[]; // indices in exact order
    }
  | {
      kind: "route";
      startClock: string;
      deadline: string;
      limitMin: number;
      shortName: TriText;
      shortWalk: number;
      shortTotal: number;
      shortNote: TriText;
      safeName: TriText;
      safeWalk: number;
      best: "short" | "safe";
    };

export interface OneScreenMission {
  id: string;
  day: number; // 1..10
  step: number; // 1..10
  difficulty: Difficulty; // 1 Very Easy .. 5 Moderate
  city: TriText;
  skill: TriText;
  title: TriText;
  prompt: TriText; // ONE short sentence, crystal clear!
  why: TriText; // ONE crisp discovery line after solve
  config: OneScreenConfig;
}
