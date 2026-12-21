// Each sheet has a chapter, a model to reason from, two checks and a transfer task.
export type Sheet = [
  string,
  string,
  [string, number, string],
  [string, number, string],
  string,
];
export const maths: Record<number, Sheet[]> = {
  5: [
    [
      "Fractions",
      "One tray has 12 equal pieces. Asha eats 1/3 and Om eats 1/4 of the whole tray.",
      [
        "How many pieces are left?",
        5,
        "Split the same 12 into three groups, then into four.",
      ],
      [
        "If 1/4 of the tray must stay for Aai, how many more can you eat?",
        2,
        "Reserve one group of three from what is left.",
      ],
      "Draw the pieces. Why would 1/4 of the leftovers give a different answer?",
    ],
    [
      "Perimeter and area",
      "Two rectangular gardens use 24 m of fence each. One is 8 m long. The other is square.",
      [
        "How wide is the first garden in metres?",
        4,
        "Two long sides already use 16 m.",
      ],
      [
        "How many more square metres does the square enclose?",
        4,
        "Find the area of each garden before comparing.",
      ],
      "Draw another garden with the same fence. Can it hold more than the square?",
    ],
  ],
  6: [
    [
      "Fractions",
      "A 24 m roll is cut for a kite festival. Kabir takes 1/3. Meera takes half of what is left.",
      [
        "How many metres did Meera take?",
        8,
        "Her half is measured after Kabir’s cut.",
      ],
      [
        "If Meera took half of the whole roll instead, how many metres would remain after both cuts?",
        4,
        "Use the original length for both fractions.",
      ],
      "Draw both cuts on two strips. Circle the whole in each calculation.",
    ],
    [
      "Perimeter and area",
      "A 9 m by 6 m court has a 1 m wide path inside all four edges.",
      [
        "How many square metres are left for play?",
        28,
        "The path takes one metre from each end of each length.",
      ],
      [
        "How many square metres of tiles cover the path?",
        26,
        "Subtract the playing area from the whole court.",
      ],
      "Draw the corners. Explain why adding four complete strips counts some tiles twice.",
    ],
  ],
  7: [
    [
      "Algebraic expressions",
      "Make a row of equal squares with matchsticks. Neighbours share a side.",
      [
        "How many sticks make 8 squares?",
        25,
        "Start with four. Each new square shares one stick.",
      ],
      [
        "How many squares can you make with 46 sticks in one row?",
        15,
        "Set aside the first vertical stick. Group the rest in threes.",
      ],
      "Sketch the rule for n squares. Why does 4n count too many?",
    ],
    [
      "Operations on fractions",
      "One full batch uses 3/4 litre of milk. There are 3 litres.",
      [
        "How many full batches can you make?",
        4,
        "Count groups of three quarters.",
      ],
      [
        "You save 1/2 litre for tea. After making as many full batches as possible, how many millilitres remain for other uses?",
        250,
        "Use 750 ml per batch. Keep the tea milk separate.",
      ],
      "Show why a fraction of a batch cannot count as a full one.",
    ],
  ],
  8: [
    [
      "Squares and square roots",
      "A square mural has 144 tiles. Add one row of tiles around the whole outside.",
      [
        "How many tiles are on one new side?",
        14,
        "A 12-tile side gains one at each end.",
      ],
      [
        "How many new tiles do you need altogether?",
        52,
        "Compare the areas of the new and old squares.",
      ],
      "Sketch the border. Explain what happens at the four corners.",
    ],
    [
      "Algebraic identities",
      "A square field has side 20 m. A second field is 23 m by 17 m.",
      [
        "How many square metres are lost by changing the shape?",
        9,
        "Compare 20² with (20 + 3)(20 − 3).",
      ],
      [
        "For the same 20 m square, the width shrinks by 7 m and length grows by 7 m. How much area is lost?",
        49,
        "Try the same calculation with 7 in place of 3.",
      ],
      "Explain why equal perimeters need not give equal areas.",
    ],
  ],
  9: [
    [
      "Polynomials",
      "A garden has sides x + 2 and x + 5 metres. A path takes up 10 square metres inside it.",
      [
        "At x = 3, what area in square metres is left?",
        30,
        "Multiply the side lengths before subtracting the path.",
      ],
      [
        "Expand the area left. What is the coefficient of x?",
        7,
        "Both products, 2 times x and 5 times x, matter.",
      ],
      "Explain why the constant term disappears. Would a path of area 8 do the same?",
    ],
    [
      "Linear equations in two variables",
      "A fair sells ₹20 and ₹35 tickets. The total is ₹280.",
      [
        "If four ₹35 tickets sold, how many ₹20 tickets sold?",
        7,
        "Take out the amount earned from the ₹35 tickets.",
      ],
      [
        "What is the greatest possible number of tickets sold if both types sold?",
        11,
        "Try 1, 2, 3 and 4 expensive tickets. The rest must divide exactly by 20.",
      ],
      "Plot two possible sales combinations. Why are some points on the line impossible here?",
    ],
  ],
  10: [
    [
      "Pair of linear equations",
      "Two notebooks and three pens cost ₹96. Three notebooks and two pens cost ₹104.",
      [
        "What does one notebook cost in rupees?",
        24,
        "Add both bills, then subtract the first bill from the second.",
      ],
      [
        "A shop offers four pens and one notebook for ₹85. How many rupees does that save?",
        3,
        "Use the two unit prices to check the offer.",
      ],
      "Change the second bill so it gives no new information. What happens to the solution?",
    ],
    [
      "Arithmetic progressions",
      "An auditorium starts with 12 seats in row 1. Each row adds 3 seats.",
      ["How many seats are in row 10?", 39, "There are nine jumps from row 1."],
      [
        "How many rows are needed for at least 256 people?",
        11,
        "Pair the first and last rows to find the total through row 10.",
      ],
      "Why does using the last row times the number of rows overestimate capacity?",
    ],
  ],
};
export function sheetsFor(grade: number, board?: string | null) {
  if (board !== "CBSE" && board !== "Maharashtra State Board") return [];
  return maths[grade] ?? [];
}
export function showEVS(grade: number, board?: string | null) {
  return grade === 5 && board === "Maharashtra State Board";
}
