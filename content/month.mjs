// Each context supplies an observation, two candidate outcomes and an investigation.
const cases =
  `Chalk trail|The chalk line ends at the gate.|Someone stopped|Rain washed it off|The next stretch is wet.|A dry line continues under the bench.|1|The line survives where the bench kept it dry.
Empty feeder|The seeds are gone.|Birds ate them|Wind blew them out|The feeder has a lid with small holes.|A camera shows sparrows eating all the seeds.|0|The camera shows the seeds being eaten.
Red footprints|Red marks lead into class.|Paint|Red soil|It rained before class.|A paint tin is open too.|2|Both could leave a red mark.
Broken web|A spider web has a hole.|A twig fell|A bird flew through|A twig hangs in the hole.|A video shows it dropping through the web.|0|We can see the twig make the hole.
Cold window|Water dots cover the glass.|Inside|Outside|Wiping indoors leaves every dot.|Wiping outdoors removes the dots.|1|Only the outside cloth touched the water.
Two drums|Which drum rang longer?|Red|Blue|Red rang for 4 beats.|Blue rang for 6 beats at the same pace.|1|Six equal beats take longer than four.
Long shadows|Which pole is taller?|Left|Right|The left shadow is longer.|The photos were taken at different times.|2|A low Sun can make a short pole cast a long shadow.
Full jars|Which jar holds more when full?|Wide|Tall|The wide jar takes 8 cups.|The tall jar takes 6 of the same cups.|0|The same cup measures both jars.
Fast walkers|Who walked faster?|Asha|Ali|Asha walked 60 metres in one minute.|Ali walked 80 metres in two minutes.|0|Ali covered 40 metres per minute.
Soft sounds|Which bell is louder at the same distance?|Door|Bike|The door bell sounded louder.|The bike bell was much farther away.|2|Distance changed along with the bell.
Window garden|Which test checks light alone?|A|B|A changes sunlight and soil.|B changes only sunlight.|1|B keeps the soil the same.
Wet socks|Which test checks wind alone?|Fan on one sock|Two different socks|The first pair is equally wet and identical.|The second pair differs in cloth and size.|0|The first pair changes only airflow.
Toy ramp|Which test checks the ramp height?|A|B|A changes the car and the height.|B keeps the car but changes height and floor.|2|Both tests change more than height.
Warm milk|Which test checks the cup material?|A|B|A uses equal milk at the same heat in matching shapes.|B puts twice as much milk in one cup.|0|A changes only the material of the cups.
Sprout watch|Which test checks seed type?|A|B|A gives one pot extra water.|B uses different seeds with equal water, soil and light.|1|B keeps the growing conditions alike.
Fruit stall|Which basket fits ₹30 and feeds three?|A|B|A has three bananas at ₹9 each.|B has two apples at ₹14 each. Everyone needs one fruit.|0|Only A has three fruits within budget.
Library cart|Which cart fits the lift and carries 8 books?|Wide|Slim|The lift door is 70 cm wide. The wide cart is 80 cm.|The slim cart is 60 cm wide and carries 10 books.|1|The slim cart meets both limits.
School fair|Can one table serve all 18 guests at once?|Yes|No|The table seats 15.|Three guests will arrive late but everyone eats together.|1|Arrival time cannot add seats.
Lost map|Which path reaches the well first?|Red|Blue|Red takes 8 minutes plus a wait.|Blue takes 10 minutes. The wait is unknown.|2|The wait could be shorter or longer than two minutes.
Team photo|Can two rows fit all 13 players?|Yes|No|The front row fits 6.|The back row fits 7.|0|Six and seven make thirteen.
Always green|A sign says all leaves here are green. Is it true?|Yes|No|Most leaves are green.|One living leaf here is purple.|1|One purple leaf breaks the claim.
School poll|Does every child want longer lunch?|Yes|No|All five children asked said yes.|There are 60 children. Nobody else was asked.|2|We have no answers from the other 55.
Winning shoes|Did the shoes alone cause the win?|Yes|No effect|The winner wore new shoes.|She also trained for six weeks.|2|We cannot separate training from the shoes.
Bus claim|A poster says every bus arrived before nine. True?|Yes|No|Two arrived at 8:55.|One arrived at 9:00.|1|At nine is different from before nine.
Half price|The shop says the price fell by half. True?|Yes|No|The old price was ₹80.|The new price is ₹40.|0|Two lots of ₹40 make ₹80.`
    .split("\n")
    .map((s) => s.split("|"));
const scenes = [
  ["School garden", "plants", "pots", "seedlings", "beds", "tools"],
  ["Beach survey", "shells", "pebbles", "crabs", "flags", "boats"],
  ["Sports day", "laps", "balls", "cones", "teams", "bats"],
  ["Art room", "brushes", "cards", "prints", "pots", "pens"],
  ["Market walk", "apples", "bags", "stalls", "boxes", "carts"],
  ["Bird count", "sparrows", "crows", "pigeons", "parrots", "ducks"],
  ["Library", "books", "maps", "stories", "shelves", "comics"],
  ["Station", "bags", "trains", "seats", "tickets", "buses"],
  [
    "Tree census",
    "mango trees",
    "palms",
    "saplings",
    "neem trees",
    "banana plants",
  ],
  ["Toy shop", "cars", "kites", "dolls", "blocks", "drums"],
  ["Music room", "bells", "drums", "flutes", "songs", "chairs"],
  ["Playground", "swings", "benches", "balls", "nets", "slides"],
  ["Nature walk", "ants", "beetles", "birds", "flowers", "butterflies"],
  ["Village fair", "tents", "lights", "stalls", "posters", "games"],
  ["Classroom", "desks", "pens", "books", "bags", "charts"],
  ["Kitchen", "cups", "plates", "spoons", "jars", "bowls"],
  ["Orchard", "mangoes", "lemons", "oranges", "guavas", "apples"],
  ["Science room", "lenses", "magnets", "models", "wires", "bulbs"],
  ["Craft stall", "beads", "ribbons", "cards", "toys", "baskets"],
  ["Festival", "lamps", "flags", "flowers", "drums", "chairs"],
];
function caseFor(k, j) {
  const [place, ...objects] = scenes[k],
    obj = objects[j],
    a = 3 + ((k * 7 + j * 3) % 13),
    b = a + 1 + (k % 4),
    x = (k + j) % 2 ? a : b,
    y = x === a ? b : a;
  const title = place + " · " + obj;
  const modes = [
    [
      "Which count is higher?",
      "A",
      "B",
      "A counted " + x + " " + obj + ".",
      "B counted " + y + " " + obj + ".",
      x > y ? 0 : 1,
      "Compare the two counts. " + b + " is larger than " + a + ".",
      "What could make a count hard to check?",
    ],
    [
      "How many different " + obj + " did they see together?",
      String(x + y),
      String(b),
      "A saw " + x + ".",
      "B saw " + y + ". They may have seen some of the same ones.",
      2,
      "We need to know how many were counted twice.",
      "How could you mark what was counted?",
    ],
    [
      "Which list has a counting error?",
      "A",
      "B",
      "A shows " +
        x +
        " and " +
        y +
        ". Total " +
        (x + y + (x > y ? 1 : 0)) +
        ".",
      "B shows " +
        a +
        " and " +
        b +
        ". Total " +
        (a + b + (y > x ? 1 : 0)) +
        ".",
      x > y ? 0 : 1,
      "Both pairs add to " + (x + y) + ". One total is too high.",
      "How could you check without adding again?",
    ],
    [
      "Which group counted more per minute?",
      "A",
      "B",
      "A counted " + 2 * x + " " + obj + " in 2 minutes.",
      "B counted " + y + " in 1 minute.",
      x > y ? 0 : 1,
      "In one minute A counted " + x + " and B counted " + y + ".",
      "Does a faster count mean a better count?",
    ],
    [
      "A helper says the count doubled. Is that true?",
      "Yes",
      "No",
      "The first count was " + x + ".",
      "The next count was " + (2 * x + (x > y ? 1 : 0)) + ".",
      x > y ? 1 : 0,
      "Twice " + x + " is " + 2 * x + ".",
      "What could change the count without changing the number there?",
    ],
  ];
  const phase = Math.floor(k / 4);
  const sets = [
    [
      modes[0],
      modes[2],
      [
        "Which label fits the photo?",
        "A",
        "B",
        "The photo shows " + x + " " + obj + ".",
        "A says " + a + ". B says " + b + ".",
        x === a ? 0 : 1,
        "Match the label to what you can see.",
        "What might be outside the photo?",
      ],
      [
        "Did the number change?",
        "Yes",
        "No",
        "The first photo showed " + x + ".",
        "In the second, " +
          (x - 1) +
          " are visible. One spot is behind a screen.",
        2,
        "The screen could hide one.",
        "Where would you stand to check?",
      ],
    ],
    [
      modes[1],
      modes[3],
      [
        "Which estimate is closer?",
        "A",
        "B",
        "The real count is " + (a + b) + ".",
        "A guessed " + (a + b + x) + ". B guessed " + (a + b - y) + ".",
        x < y ? 0 : 1,
        "The gaps are " + x + " and " + y + ". The smaller gap wins.",
        "Could two guesses tie?",
      ],
      [
        "Which count grew more?",
        "A",
        "B",
        "A grew from " + a + " to " + (a + x) + ".",
        "B grew from " + b + " to " + (b + y) + ".",
        x > y ? 0 : 1,
        "Compare the increases, " + x + " and " + y + ".",
        "Could a smaller group grow more?",
      ],
    ],
    [
      [
        "Which test compares two counting methods fairly?",
        "A",
        "B",
        "A uses two methods on the same photo.",
        "B uses two methods on different photos.",
        0,
        "The same photo keeps the objects fixed.",
        "How else could the photos differ?",
      ],
      [
        "Did better light alone improve the count?",
        "Yes",
        "Light made no difference",
        "The first team missed " + b + " in dim light.",
        "Another team missed " + a + " in bright light.",
        2,
        "The team changed too.",
        "Design a test with one team.",
      ],
      [
        "Which test checks how distance affects counting?",
        "A",
        "B",
        "A changes distance and light.",
        "B changes only distance from the same display.",
        1,
        "Light could change what you see in A.",
        "What should stay still?",
      ],
      [
        "Which note describes a repeat test?",
        "A",
        "B",
        "A counted a new group of " + a + " " + obj + ".",
        "B counted the very same photo again.",
        1,
        "Repeating the same task helps check consistency.",
        "What if the two counts disagree?",
      ],
    ],
    [
      [
        "Which photo album holds all " + (a + b) + " photos?",
        "A",
        "B",
        "A has " + 2 * x + " empty spaces.",
        "B has " + 2 * y + " empty spaces.",
        x > y ? 0 : 1,
        "You need " + (a + b) + " spaces in total.",
        "How many spaces stay empty?",
      ],
      [
        "Can two teams finish in 5 minutes?",
        "Yes",
        "No",
        "They need to check " + (x * 5 + 1) + " photos.",
        "Together they check " + x + " each minute.",
        1,
        "After five minutes one photo remains.",
        "What would save a minute?",
      ],
      [
        "Which route lets you see both displays in " + (a + b) + " minutes?",
        "A",
        "B",
        "A takes " + x + " minutes plus " + x + " more.",
        "B takes " + y + " minutes plus " + y + " more.",
        x < y ? 0 : 1,
        "Compare both totals to " + (a + b) + " minutes.",
        "What if you need a rest?",
      ],
      [
        "Will all the photos fit on one page?",
        "Yes",
        "No",
        "There are " + x + " photos.",
        "A page fits " + b + " small photos. The sizes are unknown.",
        2,
        "Larger photos might take more space.",
        "What would you measure?",
      ],
    ],
    [
      modes[4],
      [
        "A guide says both groups are equal. True?",
        "Yes",
        "No",
        "A has " + x + " pairs.",
        "B has " + 2 * y + " single items.",
        1,
        "Compare " + 2 * x + " with " + 2 * y + ".",
        "How could you show this with a drawing?",
      ],
      [
        "A post says every photo is clear. Is that proven?",
        "Yes",
        "At least one is blurry",
        "There are " + b + " photos.",
        "All " + a + " photos we checked were clear.",
        2,
        "We have not checked them all.",
        "What claim could you safely make?",
      ],
      [
        "The report says there are " + (a + b) + " in total. Correct?",
        "Yes",
        "No",
        "The two groups have " + a + " and " + b + ".",
        "No item belongs to both groups.",
        0,
        "There is no overlap, so adding works.",
        "What if one was counted twice?",
      ],
    ],
  ];
  return [title, ...sets[phase][(k + j) % 4]].map(String);
}
export const month = Array.from({ length: 25 }, (_, d) =>
  Array.from({ length: 5 }, (_, j) => {
    const n = d * 5 + j;
    if (j === d % 2) {
      const row = cases[d];
      return [
        ...row,
        [
          "How could you check another way?",
          "What might change your mind?",
          "What would you measure next?",
          "Which detail mattered most?",
          "What would you ask the person who made this claim?",
        ][d % 5],
      ];
    }
    const k = Math.floor((n - d - Number(j > d % 2)) / 5);
    return caseFor(k, (n - d - Number(j > d % 2)) % 5);
  }),
);
