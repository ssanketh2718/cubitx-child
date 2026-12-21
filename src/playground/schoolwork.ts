// Each sheet has a chapter, a model to reason from, two checks and a transfer task.
// Board-specific chapter names distinguish CBSE (NCERT) and Maharashtra State Board (Balbharati).
export type Sheet = [
  string,
  string,
  [string, number, string],
  [string, number, string],
  string,
];

type BoardKey = "CBSE" | "Maharashtra State Board";

const boardChapters: Record<number, Partial<Record<BoardKey, string[]>>> = {
  5: {
    CBSE: [
      "Parts and Wholes (Fractions)",
      "Area and Its Boundary",
      "Ways to Multiply and Divide",
      "Time and Timetables",
    ],
    "Maharashtra State Board": [
      "Fractions (Ch. 5)",
      "Perimeter and Area (Ch. 12)",
      "Multiplication and Division (Money)",
      "Measuring Time (Ch. 10)",
    ],
  },
  6: {
    CBSE: [
      "Fractions",
      "Mensuration",
      "Ratio and Proportion",
      "Integers",
    ],
    "Maharashtra State Board": [
      "Operations on Fractions (Ch. 4)",
      "Perimeter and Area",
      "Ratio – Proportion (Ch. 11)",
      "Integers (Ch. 3)",
    ],
  },
  7: {
    CBSE: [
      "Algebraic Expressions",
      "Fractions and Decimals",
      "Simple Equations",
      "Comparing Quantities",
    ],
    "Maharashtra State Board": [
      "Algebraic Expressions (Ch. 8)",
      "Operations on Rational Numbers",
      "Equations in One Variable",
      "Percentage & Profit-Loss",
    ],
  },
  8: {
    CBSE: [
      "Squares and Square Roots",
      "Algebraic Expressions and Identities",
      "Comparing Quantities (Compound Interest)",
      "Linear Equations in One Variable",
    ],
    "Maharashtra State Board": [
      "Indices and Cube Root / Squares",
      "Expansion Formulae (Ch. 5)",
      "Compound Interest (Ch. 14)",
      "Equations in One Variable (Ch. 12)",
    ],
  },
  9: {
    CBSE: [
      "Polynomials",
      "Linear Equations in Two Variables",
      "Heron’s Formula & Right Triangles",
      "Surface Areas and Volumes",
    ],
    "Maharashtra State Board": [
      "Polynomials (Ch. 3)",
      "Linear Equations in Two Variables (Ch. 5)",
      "Triangles & Pythagoras",
      "Surface Area and Volume (Ch. 9)",
    ],
  },
  10: {
    CBSE: [
      "Pair of Linear Equations in Two Variables",
      "Arithmetic Progressions",
      "Quadratic Equations",
      "Triangles (Similarity & Shadows)",
      "Statistics & Probability",
    ],
    "Maharashtra State Board": [
      "Linear Equations in Two Variables (Ch. 1)",
      "Arithmetic Progression (Ch. 3)",
      "Quadratic Equations (Ch. 2)",
      "Similarity (Ch. 1 · Part II)",
      "Statistics & Probability (Ch. 5–6)",
    ],
  },
};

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
        "If 1/4 of the tray must stay for Mother, how many more can you eat?",
        2,
        "Reserve one group of three from what is left.",
      ],
      "Draw the pieces. Why would 1/4 of the leftovers give a different answer?",
    ],
    [
      "Perimeter and area",
      "Each garden has 24 m of fencing. The long sides of Garden A are 8 m each. Garden B is a square.",
      [
        "Garden A • How long is one short side in metres?",
        4,
        "8 + 8 = 16 m. Share the remaining 8 m equally between the two short sides.",
      ],
      [
        "How many more square metres does Garden B have than A?",
        4,
        "A covers 8 × 4 = 32 squares. B covers 6 × 6 = 36 squares. How many extra squares is that?",
      ],
      "Draw a 7 m by 5 m garden. It uses the same fence. Which garden has the most space?",
    ],
    [
      "Money and bills",
      "A shop sells 4 pencils at ₹12 each and 3 erasers at ₹7 each. You pay with a ₹100 note.",
      [
        "What is the total cost in rupees?",
        69,
        "Multiply pencils and erasers separately, then add both amounts.",
      ],
      [
        "How many rupees should you get back as change?",
        31,
        "Subtract the total bill from ₹100.",
      ],
      "If someone billed ₹76 instead, which mistake could they have made?",
    ],
    [
      "Time and timetables",
      "A bus leaves Pune at 7:40 AM, takes 95 minutes to reach Lonavala, and stops for 15 minutes along the way.",
      [
        "How many minutes is the entire trip including the stop?",
        110,
        "Add the travel time and the stop time together.",
      ],
      [
        "A faster bus leaves 20 minutes later and takes 85 minutes with no stop. How many minutes after 7:40 AM does it arrive?",
        105,
        "Add its waiting delay and travel time. Compare with the first bus.",
      ],
      "Which bus arrives first, and by how many minutes? Draw a number line from 7:40 AM.",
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
    [
      "Ratio and proportion",
      "Orange squash mixes 2 cups of syrup with 5 cups of water to make 1 jug (7 cups total).",
      [
        "To make 28 cups at the same strength, how many cups of syrup do you need?",
        8,
        "Find how many full 7-cup jugs fit in 28 cups, then multiply syrup by that number.",
      ],
      [
        "Someone mixes 6 cups of syrup with 18 cups of water. How many extra cups of water did they pour beyond the recipe?",
        3,
        "Scale 2:5 up so syrup is 6 first, then compare water.",
      ],
      "Explain why adding 1 cup of syrup and 1 cup of water changes the taste.",
    ],
    [
      "Integers",
      "A lift starts at floor 4, goes down 6 floors to the basement (−2), then goes up 5 floors.",
      [
        "Which floor number does the lift stop at?",
        3,
        "Move down 6 from 4 first, then count up 5.",
      ],
      [
        "How many total floors did the lift travel altogether?",
        11,
        "Distance adds both moves without cancelling direction.",
      ],
      "Draw a vertical number line. Why is final position different from total distance moved?",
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
    [
      "Simple equations",
      "Three equal ribbons tied with a 7 cm knot measure 52 cm altogether.",
      [
        "How many centimetres long is one ribbon?",
        15,
        "Remove the knot first, then divide equally by 3.",
      ],
      [
        "If you cut 4 ribbons of the same length with no knot, how many cm more than 52 cm do you need?",
        8,
        "Find the length of 4 ribbons and compare with 52.",
      ],
      "Write the equation for r cm. Why must you subtract 7 before dividing by 3?",
    ],
    [
      "Percentage and profit",
      "A bag bought for ₹400 is marked up by 25%, then sold with a ₹60 discount.",
      [
        "What is the selling price in rupees?",
        440,
        "First find 25% of ₹400, add it to get the marked price, then subtract ₹60.",
      ],
      [
        "What is the profit in rupees?",
        40,
        "Compare the selling price with the original ₹400 cost.",
      ],
      "If the ₹60 discount were applied before marking up, would the profit change? Check it.",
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
    [
      "Compound interest",
      "₹1,000 earns 10% per year for 2 years. Compare simple interest with compound interest.",
      [
        "What is the total simple interest after 2 years (in rupees)?",
        200,
        "Simple interest adds 10% of the original ₹1,000 each year.",
      ],
      [
        "How many extra rupees does compound interest earn over simple interest after 2 years?",
        10,
        "In year 2, compound interest also earns 10% on year 1’s ₹100 interest.",
      ],
      "Explain why year 1 gives the same interest in both methods, while year 2 splits apart.",
    ],
    [
      "Linear equations",
      "Asha is 4 years older than her brother. In 6 years, the sum of their ages will be 38.",
      [
        "How old is her brother today?",
        11,
        "In 6 years both ages grow by 6 (12 total). Write (b + 6) + (b + 4 + 6) = 38.",
      ],
      [
        "How old will Asha be in 6 years?",
        21,
        "Add 4 to her brother’s current age, then add 6 years.",
      ],
      "Check why subtracting only 6 from 38 gives the wrong answer.",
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
    [
      "Triangles and area",
      "A triangular park has sides 6 m, 8 m and 10 m (a right-angled triangle).",
      [
        "What is the park’s area in square metres?",
        24,
        "Check 6² + 8² = 10², then use half of base × height.",
      ],
      [
        "If every side is doubled to 12 m, 16 m and 20 m, what is the new area in square metres?",
        96,
        "Both base and height double when every side doubles.",
      ],
      "Why did doubling the sides make the area 4 times larger instead of 2 times?",
    ],
    [
      "Surface area and volume",
      "An open rectangular water tank (no lid) is 4 m long, 3 m wide and 2 m high.",
      [
        "How many cubic metres of water can it hold?",
        24,
        "Multiply length × width × height.",
      ],
      [
        "How many square metres of metal sheet cover the base and four walls (no lid)?",
        40,
        "Add the base area (4 × 3) and the four walls.",
      ],
      "Which face disappears without a lid? How much extra metal would a lid require?",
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
    [
      "Quadratic equations",
      "A rectangular garden is 3 m longer than it is wide, and its area is 40 m².",
      [
        "What is the width of the garden in metres?",
        5,
        "Solve w(w + 3) = 40. Remember width must be positive.",
      ],
      [
        "How many metres of fencing are needed around all four sides?",
        26,
        "Find both length and width, then compute 2 × (length + width).",
      ],
      "The equation w² + 3w − 40 = 0 also gives w = −8. Why do we reject that root here?",
    ],
    [
      "Similarity and shadows",
      "A 6 m lamp post casts a 4 m shadow. At the exact same moment, a school building casts a 16 m shadow.",
      [
        "How tall is the school building in metres?",
        24,
        "The height-to-shadow ratio stays equal in similar right triangles.",
      ],
      [
        "At the same moment, a 9 m tree stands nearby. How many metres long is its shadow?",
        6,
        "Use the same ratio: height / shadow = 6 / 4.",
      ],
      "Why does this ratio fail if you measure the second shadow two hours later?",
    ],
    [
      "Statistics and probability",
      "In a class test, four students scored 60, 70, 80 and 90.",
      [
        "What is the mean score of these four students?",
        75,
        "Add all four scores and divide by 4.",
      ],
      [
        "What score must a 5th student get so the new mean becomes 78?",
        90,
        "Find the total needed for 5 students (5 × 78), then subtract 300.",
      ],
      "Why is the required 5th score higher than 78? What would happen if the 5th scored 78?",
    ],
  ],
};

export function chapterLabel(grade: number, board: string, index: number) {
  const key = board === "CBSE" || board === "Maharashtra State Board" ? board : null;
  return (key && boardChapters[grade]?.[key]?.[index]) || maths[grade]?.[index]?.[0] || "";
}

export function sheetsFor(grade: number, board?: string | null): Sheet[] {
  if (board !== "CBSE" && board !== "Maharashtra State Board") return [];
  const base = maths[grade] ?? [];
  return base.map((sheet, idx) => {
    const label = chapterLabel(grade, board, idx);
    return [label, sheet[1], sheet[2], sheet[3], sheet[4]];
  });
}

export function showEVS(grade: number, board?: string | null) {
  return grade === 5 && board === "Maharashtra State Board";
}
