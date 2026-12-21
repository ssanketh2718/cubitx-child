import { reasons } from "./reasons.mjs";
import { week } from "./week.mjs";
import { month } from "./month.mjs";
const places =
  "Sangli Pune Jaipur Kochi Patna Mysuru Indore Chennai Lucknow Surat Nagpur Bhopal Mumbai Shillong Delhi Nashik Udupi Kolhapur Madurai Kutch Agra Thane Panaji Ranchi Guwahati Kolkata Amritsar Hyderabad Bengaluru".split(
    " ",
  );
const names =
  "Aarav Meera Kabir Zoya Tanvi Vihaan Diya Arjun Kavya Rohan Sana Ishaan Pari Nikhil Anaya Dev Anika Farah Ved Ira Om Tara Aditi Arnav Noor Neel Amol Riya Sai".split(
    " ",
  );
// Each entry supplies what we can see before getting help. The last field invites a first idea.
const starts =
  `After lunch, Aarav sees paw marks in Sangli.|A big dog lives by the gate. A cat visits too.|Who made the marks?
Meera has two pots of seeds.|She wants to test water, not sunlight.|Which test shows what water does?
Kabir leaves at 8:50. He must arrive by 9.|The park path looks shorter than the road.|Which way should he go?
A robot says it never rains in Kochi in May.|Zoya opens a rain diary from Kochi.|Can she prove the robot wrong?
Tanvi draws a chalk line.|It stops at the gate after a shower.|What most likely happened?
Vihaan fills a bird feeder.|By noon it is empty. It was windy.|Where did the seeds go?
Diya finds red marks in class.|A path of red soil leads to the door.|What left the marks?
Arjun sees a hole in a spider web.|There are birds and trees nearby.|What made the hole?
Kavya sees drops on a window.|It is cold indoors. It rained outside.|Which side has the drops?
Rohan plays a red drum and a blue drum.|He counts beats until each sound stops.|Which sound lasts longer?
Sana has two photos of poles.|The left pole has a longer shadow.|Which pole is taller?
Ishaan has a wide jar and a tall jar.|He fills each with the same small cup.|Which jar holds more?
Pari watches Asha and Ali walk.|Ali goes farther. Asha stops sooner.|Who walks faster?
Nikhil hears a doorbell and a bike bell.|The doorbell sounds louder from his seat.|Which bell is louder at the same distance?
Anaya wants to test sunlight on plants.|The pots have soil and seeds.|Which test shows what sunlight does?
Dev wants to see if wind dries socks faster.|He has a fan and two pairs of socks.|Which pair should he use?
Anika wants to test a toy ramp.|Will a higher ramp make the car go farther?|Which test changes just the height?
Farah tries a steel cup and a clay cup.|She wants to see which keeps milk warm.|Which test is fair?
Ved has two kinds of seeds.|He wants to see which sprouts first.|Which test checks the seeds fairly?
Ira has ₹30 for three friends.|Each friend needs one fruit.|Which basket works?
Om must take eight books upstairs.|His cart has to fit in the lift.|Which cart works?
Tara has 18 guests at the school fair.|They want to eat together.|Can they all sit at one table?
Aditi sees two paths to a well.|Red has a gate. Blue is open.|Which path takes less time?
Arnav must fit 13 players in a photo.|The steps have room for two rows.|Will everyone fit?
Noor reads a sign in a garden.|It says every leaf here is green.|Is the sign right?
Neel asks five friends about lunch.|All five want a longer break.|Does every child in school agree?
Amol wins a race in new shoes.|He ran faster than last month.|What can we say about the shoes?
Riya reads a bus stop poster.|It says all buses came before nine.|Is the poster right?
Sai sees a sale sign in Bengaluru.|It says the price fell by half.|Is the sign right?`
    .split("\n")
    .map((s) => s.split("|"));
// Two useful things a child could try, each with a different consequence.
const voices =
  `Aarav is new to your cricket team.|I have never played here.|Offer to practise together|I can try a ball before the match.|Ask what he likes to play|I like to keep wickets!
Meera is quiet at the school fair.|It is too loud near the stage.|Find a quiet bench|I can hear you here.|Ask where she wants to go|Can we visit the book stall?
Kabir lost his kite.|I made it with my sister.|Help him look|I saw it near the tree.|Offer to make another|I want to find the old one first.
Zoya missed the boat ride.|I came all this way.|Check the next boat|I can wait ten minutes.|Draw the boats with her|I like that green one.
Tanvi is last in the race.|Everyone is watching.|Run beside her|Let's finish together.|Ask if she wants space|I want to finish on my own.
Vihaan broke a toy.|I am scared to tell Aai.|Offer to go with him|Stay with me while I tell her.|Ask what happened|The wheel came off when it fell.
Diya wants to join a game.|I don't know the rules.|Show one turn|Now let me try.|Explain one rule|Can you show me too?
Arjun left his lunch at home.|I feel shy asking for help.|Go to the teacher together|Will you walk with me?|Ask him in private|Can we call home?
Kavya is waiting for the swing.|I have waited a long time.|Suggest ten swings each|Can we count together?|Ask who came first|There is another child before me.
Rohan forgot his line in a play.|My mind went blank.|Whisper the first word|Now I remember!|Offer a short break|Let me try it slowly.
Sana wants a turn with the paint.|I only need blue.|Offer the blue pot|I can finish the sky.|Mix colours together|Can we make a lighter blue?
Ishaan missed a class.|The new sums look hard.|Solve one together|Let me do the next one.|Ask where he got stuck|I don't know what this sign means.
Pari is sad after a match.|I dropped the last catch.|Ask how she feels|I thought everyone was angry.|Offer to practise|Maybe tomorrow.
Nikhil sits alone at lunch.|I am reading a story.|Ask to sit with him|Yes, but let me finish this page.|Invite him to your table|I might come after this chapter.
Anaya and her friend both want to lead.|I planned the dance.|Suggest two leaders|She can lead the second song.|Ask what matters to her|I want to teach the first step.`
    .split("\n")
    .map((s) => s.split("|"));
const inventions =
  `Move a marble without touching it with your hands|paper tube|spoon|card
Help a lost visitor find the school gate|chalk|ribbon|map
Make a shady spot for a toy|old scarf|sticks|box
Help a friend carry three loose balls|bag|cloth|basket
Keep a book open in the wind|stones|clips|string
Show when the class is too loud|colour cards|bell|paper dial
Make a puppet for a little child|sock|paper eyes|spoon
Catch rain for a plant|bowl|funnel|bottle
Show a story without speaking|shadow|mask|picture
Build a tiny bridge for a toy car|card|blocks|sticks
Help a friend read a map at night|torch|bright tape|paper arrows
Design a game for someone who cannot see the board|bell|soft ball|raised dots
Save a seat for a friend without using words|picture|ribbon|bag
Make a small home for a toy bird|leaves|box|wool`
    .split("\n")
    .map((s) => s.split("|"));
export function daily(day, paid) {
  if (!Number.isInteger(day) || day < 2 || day > 30) return;
  const d = day - 2,
    person = names[d],
    city = places[d],
    stage = Math.floor((day - 1) / 6);
  const base = day <= 5 ? week[day - 2][0] : month[day - 6][(day - 6) % 2];
  const [one, two, prompt] = starts[d],
    mystery = [...base];
  mystery[1] = prompt;
  if (day === 2)
    mystery[4] =
      "The ground was smooth at lunch. The big dog stayed inside after lunch.";
  if (day === 3) {
    mystery[2] = "Test A";
    mystery[3] = "Test B";
  }
  if (day === 5) {
    mystery[4] = "The diary shows 20 dry days in May.";
  }
  if (day === 17) {
    mystery[4] = "Two wet socks match. Only one gets wind.";
    mystery[5] =
      "The other socks are different sizes and made of different cloth.";
  }
  if (day === 28) mystery[3] = "The shoes did nothing";
  if (day === 18) {
    mystery[2] = "Test A";
    mystery[3] = "Test B";
    mystery[4] = "A changes the car and the ramp height.";
    mystery[5] = "B uses the same car and floor. Only the height changes.";
    mystery[6] = "1";
    mystery[7] = "In B, a different car or floor cannot explain the result.";
  }
  if (day === 28) mystery[5] = "Amol also trained for six weeks.";
  if (day === 17) mystery[2] = "Two matching socks";
  if (day === 23) mystery[2] = "Yes";
  if (day === 15) mystery[4] = "The doorbell sounded louder near the door.";
  if (day === 6) {
    mystery[7] = "Chalk stayed under cover. Rain is the better guess.";
  }
  const comparisons = {
    3: ["Test A and Test B test water on two pots.", "Check what changes in each test."],
    16: ["Test A and Test B test sunlight on plants.", "Check what stays the same in each test."],
    17: [
      "Two pairs of wet socks are ready for the wind test.",
      "Check how the two socks in each pair compare.",
    ],
    18: ["Test A and Test B roll a toy car down ramps.", "Check what changes besides ramp height."],
    19: ["Test A and Test B compare a steel and a clay cup.", "Check the milk amount and starting heat."],
    20: ["Test A and Test B compare two kinds of seeds.", "Check water, soil and light in each test."],
    21: ["Basket A holds bananas. Basket B holds apples.", "Check both the fruit count and the ₹30 budget."],
    22: ["The wide cart is 80 cm across.", "The slim cart is 60 cm across."],
    25: ["Six can sit in front.", "Seven can stand behind them."],
  };
  const hints = [
    "Can a small dog leave marks too?",
    "What must stay the same?",
    "Can he use both paths right now?",
    "How many rainy days would prove it wrong?",
    "Look for chalk under cover.",
    "What could show who took the seeds?",
    "Can two things leave the same colour?",
    "What happened just before the hole appeared?",
    "Try wiping one side at a time.",
    "Count how long each sound lasts.",
    "Was the sun in the same place?",
    "Use one cup for both jars.",
    "Compare one minute each.",
    "How far away was each bell?",
    "Change only the light.",
    "Do both socks start the same?",
    "Check the car and the floor.",
    "Keep the amount of milk the same.",
    "What does each pot get?",
    "Count the fruit before adding the prices.",
    "Check the width of the door.",
    "Do late guests still need seats?",
    "Does either path have a wait?",
    "Add the two rows.",
    "Look for a single leaf of another colour.",
    "Who has not been asked?",
    "What else changed before the race?",
    "Is nine before nine?",
    "Double the new price.",
  ];
  mystery.push(
    "case",
    ...(comparisons[day] || [one, two]),
    hints[d],
    comparisons[day] ? one + " " + two : "",
  );
  const [reason, alt1, alt2, question] = reasons[d];
  mystery[8] = question;
  mystery.push(reason, alt1, alt2);
  if (day === 11) mystery[7] = "The beat stayed steady. Blue rang for two beats longer than red.";
  if (day === 16) mystery[7] = "If the soil changes too, we cannot tell what helped the plant grow.";
  if (day === 30) mystery[7] = "Sai pays ₹40 and saves ₹40. That splits the old price into two equal parts.";
  if (day === 6) {
    mystery[4] = "A photo shows the full line before the rain.";
    mystery[5] = "After rain, only the dry part under a bench is clear.";
    mystery[2] = "Tanvi left a gap";
  }
  if (day === 14) mystery[1] = "Who walks farther in one minute on average?";
  if (day === 16) mystery[5] = "B uses the same soil. Only sunlight changes.";
  if (day === 19)
    mystery[4] =
      "A uses equal amounts. Both tests use matching cup shapes and the same starting heat.";
  if (day === 20)
    mystery[4] =
      "In A both pots get the same light, but different amounts of water.";
  if (day === 22)
    mystery[13] =
      "Om must take eight books in one trip. His cart must fit through the lift door.";
  if (day === 28) mystery[2] = "Only the shoes helped";
  const game = (kind, title, goal, ...args) => [
    title,
    goal,
    ...Array(7).fill(""),
    kind,
    ...args,
  ];
  const count =
    d % 3 === 0
      ? game(
          "runs",
          city + " cricket",
          person +
            " needs exactly " +
            (7 + stage * 3 + (d % 4)) +
            " runs. Use all " +
            (3 + stage) +
            " balls.",
          String(7 + stage * 3 + (d % 4)),
          String(3 + stage),
        )
      : d % 3 === 1
        ? game(
            "coins",
            city + " bazaar",
            person + " must pay ₹" + (12 + stage * 6 + (d % 5)) + " exactly.",
            String(12 + stage * 6 + (d % 5)),
          )
        : game(
            "scale",
            person + "’s balance",
            "Match the fruit’s weight. Use each weight once.",
            String(6 + stage * 3 + (d % 5)),
          );
  const space =
    d % 3 === 0
      ? game(
          "mirror",
          city + " rangoli",
          "Copy the left side as a mirror image.",
        )
      : d % 3 === 1
        ? game(
            "route",
            city + " delivery",
            "Pick up the tiffin. Take it to " + person + ".",
          )
        : game(
            "lights",
            city + " lanterns",
            "Light all the lamps. Tap one to see which others change.",
          );
  const experiment =
    day === 3
      ? game("spin", "The long spin", "Test both tops on wood.")
      : d % 3 === 0
        ? game(
            "water",
            person + "’s garden",
            "Water each plant. Work out how much Mint needs.",
          )
        : d % 3 === 1
          ? game(
              "ramp",
              city + " toy track",
              "Help " + person + " reach both flags, one at a time.",
            )
          : game(
              "mix",
              person + "’s paint shop",
              "Match the recipe. How many yellow drops do you need?",
            );
  const human =
    d % 2 === 0
      ? game(
          "listen",
          voices[d / 2][0].split(" ")[0] + "’s turn",
          ...voices[d / 2],
        )
      : game("invent", person + "’s workshop", ...inventions[(d - 1) / 2]);
  const group = [mystery, count, space, experiment, human];
  // Rotate the starting point and vary the order. Keep the original spinning top in its slot.
  const order =
    day === 3
      ? [1, 3, 0, 4, 2]
      : [
          [0, 1, 2, 3, 4],
          [1, 2, 4, 0, 3],
          [2, 4, 3, 1, 0],
          [3, 0, 1, 4, 2],
          [4, 3, 0, 2, 1],
        ][d % 5];
  return order.slice(0, paid ? 5 : 2).map((k) => group[k]);
}
