import { start } from "./start.mjs";
// Context and the three adjustable factors. No invented causal outcomes.
const tests = [
  "Paper planes|🛩️|wing size|paper|height|small|large|thin|thick|1 m|2 m",
  "Toy car race|🚗|ramp height|track|car|10 cm|20 cm|wood|cloth|A|B",
  "Ice on the balcony|🧊|shade|ice size|plate|yes|no|small|large|steel|wood",
  "Kabir’s cricket bats|🏏|bat|ball|bowler|A|B|red|white|Asha|Ravi",
  "The bouncing ball|🏀|floor|drop height|ball|tile|grass|1 m|2 m|A|B",
  "The spinning top|🌀|tip|floor|spin speed|round|flat|wood|tile|slow|fast",
  "Wet school socks|🧦|fan|cloth|sun|on|off|cotton|wool|yes|no",
  "Chalk on the court|🖍️|chalk|surface|water|A|B|stone|tile|dry|wet",
  "Anaya’s parachute|🪂|cloth size|load|height|10 cm|20 cm|10 g|20 g|2 m|3 m",
  "Boats in a tub|⛵|shape|paper|load|wide|thin|A|B|2 g|4 g",
  "The lunch box|🍱|lid|box|rice|open|shut|steel|glass|50 g|80 g",
  "Rohan’s torch|🔦|battery|bulb|distance|A|B|X|Y|1 m|2 m",
  "The paper bridge|🌉|fold|gap|paper|flat|zigzag|5 cm|8 cm|A|B",
  "Soap bubbles|🫧|soap|water|ring|A|B|1 cup|2 cups|small|big",
  "Shadows at noon|☀️|stick length|time|ground|1 m|2 m|noon|2 pm|flat|slope",
  "The towel advert|🧺|towel|water|time|A|B|50 ml|70 ml|5 s|8 s",
  "The rubber band|➰|load|band|time|10 g|20 g|A|B|2 s|5 s",
  "The skipping rope|🪢|rope|jumper|time|A|B|Neel|Ira|1 min|2 min",
  "Music in a bottle|🎵|water|bottle|stick|half|full|A|B|wood|steel",
  "The toy windmill|🎡|blades|fan|distance|3|6|low|high|1 m|2 m",
  "Kolhapur cycle test|🚲|tyres|rider|road|A|B|Raj|Diya|flat|slope",
  "The paper fan|🪭|width|folds|speed|8 cm|12 cm|4|8|slow|fast",
  "Which cup stays hot?|☕|cup|lid|milk|clay|steel|on|off|50 ml|90 ml",
  "Design a seed trial|🌾|seed type|sunlight|water|rice|moong|3 h|6 h|10 ml|20 ml",
].map((s) => ["test", ...s.split("|")]);
const fruit =
  "Laddoos 🍘,Marbles 🔵,Grapes 🍇,Badges 🏅,Oranges 🍊,Shells 🐚,Kites 🪁,Modaks 🥟,Pencils ✏️,Diyas 🪔,Flowers 🌼,Lemons 🍋,Stamps 💮,Bananas 🍌,Footballs ⚽,Cups 🥤,Stars ⭐,Books 📚,Bells 🔔,Tomatoes 🍅,Sweets 🍬,Coconuts 🥥,Bangles 🟣,Medals 🥇,Paint pots 🎨".split(
    ",",
  );
const gear = [
  "🏏|Bat|Pads|Water|Cap|Ball",
  "🎨|Paper|Paint|Water|Brush|Chalk",
  "🏕️|Tent|Torch|Water|Radio|Map",
  "📚|Books|Lunch|Water|Atlas|Pen",
  "🌱|Seeds|Pot|Water|Spade|Tag",
  "🎭|Mask|Scarf|Water|Drum|Flute",
];
const groups = [
  "🏏|Bat|Pads|Ball|Stumps",
  "🧳|Goa|Pune|Kochi|Delhi",
  "🎨|Red|Blue|Gold|Pink",
  "🏃|Ravi|Mahi|Sana|Veer",
  "🍽️|Idli|Dosa|Poha|Upma",
  "🎵|Flute|Drum|Sitar|Veena",
];
const objects = [
  "🚌|bus|stars|flags|lights",
  "📦|box|dots|lines|stamps",
  "🎒|bag|zips|tags|badges",
  "🏠|house|doors|trees|steps",
  "🚂|train|cars|flags|lights",
  "🛶|boat|seats|flags|oars",
];
const names =
  "Ira Aarav Diya Asha Kabir Sana Om Dev Tara Neel Adi Zoya Ravi Rani Riya Pihu Sai Mira Arya Isha Arjun Noor Ved Pari Yash".split(
    " ",
  );
const cols = [
  [start[0], ...tests],
  fruit.map((v, i) => {
    const a = [
      12, 15, 16, 18, 20, 21, 24, 27, 28, 30, 32, 33, 35, 36, 40, 42, 44, 45,
      48, 49, 50, 54, 55, 56, 60,
    ][i];
    return [
      "rows",
      v.split(" ").slice(0, -1).join(" ") + " in rows",
      v.split(" ").at(-1),
      a,
      [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59][i % 13],
      i % 2 ? 36 : 25,
    ];
  }),
  [],
  [],
  [],
  [],
];
for (let i = 1; i < 25; i++) {
  const r = cols[1][i];
  if (i % 3 === 1) [r[4], r[5]] = [r[5], r[4]];
  if (i % 3 === 2) r[4] = i % 2 ? 22 : 26;
}
for (let i = 0; i < 25; i++) {
  const [icon, a, b, c, d, e] = gear[i % 6].split("|"),
    k = 50 * ((i % 5) + 1);
  cols[2][i] = [
    "pack",
    names[i] + "’s kit",
    icon,
    1400 + k + 100 * (i % 3) + 50 * (i % 2),
    a,
    b,
    c,
    d,
    e,
    300 + k,
    300,
    800 + 100 * (i % 3),
    350 + 50 * (i % 3),
    50 + 50 * (i % 2),
  ];
  const [pic, ...labels] = objects[i % 6].split("|");
  cols[3].push(["find", names[i] + "’s " + labels[0], pic, ...labels]);
  const [art, ...jobs] = groups[i % 6].split("|");
  cols[4].push(["order", names[i] + "’s line-up", art, ...jobs]);
  cols[5].push([
    "path",
    ["Pune", "Kochi", "Sangli", "Mysuru", "Surat"][i % 5] +
      " • " +
      ["Post run", "Milk route", "School bus", "Book van", "Fruit cart"][
        Math.floor(i / 5)
      ],
    ["📮", "🥛", "🚌", "📚", "🍎"][Math.floor(i / 5)],
  ]);
}
for (let i = 0; i < 5; i++) cols[i][0] = start[i];
// One rest day per engine in each six-day block. Keep the fair-test thread accessible.
const count = [0, 0, 0, 0, 0, 0];
const programme = Array.from({ length: 30 }, (_, i) => {
  const skip = [5, 4, 2, 0, 1, 3][i % 6];
  let keys = [0, 1, 2, 3, 4, 5].filter((k) => k !== skip);
  if (i) {
    const offset = (i * 3 + Math.floor(i / 6)) % 5;
    keys = keys.slice(offset).concat(keys.slice(0, offset));
  }
  if ([2, 6, 13, 21, 30].includes(i + 1) && keys.includes(0))
    keys = [0, ...keys.filter((k) => k !== 0)];
  return keys.map((k) => cols[k][count[k]++]);
});
export function trail(day, paid) {
  return Number.isInteger(day) && day >= 1 && day <= 30
    ? programme[day - 1].slice(0, paid ? 5 : 2)
    : [];
}
