import {trips,shop,evidence} from './stories.ts'
import type { Difficulty, OneScreenMission, TriText } from "./oneScreenTypes";

const T = (en: string, mr: string, hi: string): TriText => ({ en, mr, hi });

const cities: TriText[] = [
  T("Pune", "पुणे", "पुणे"),
  T("Mumbai", "मुंबई", "मुंबई"),
  T("Jaipur", "जयपूर", "जयपुर"),
  T("Bengaluru", "बेंगळुरू", "बेंगलुरु"),
  T("Chennai", "चेन्नई", "चेन्नई"),
  T("Kolkata", "कोलकाता", "कोलकाता"),
  T("Kochi", "कोची", "कोच्चि"),
  T("Ratnagiri", "रत्नागिरी", "रत्नागिरी"),
  T("Nagpur", "नागपूर", "नागपुर"),
  T("Ahmedabad", "अहमदाबाद", "अहमदाबाद"),
  T("Hyderabad", "हैदराबाद", "हैदराबाद"),
  T("Lucknow", "लखनौ", "लखनऊ"),
  T("Surat", "सुरत", "सूरत"),
  T("Patna", "पटना", "पटना"),
  T("Indore", "इंदूर", "इंदौर"),
  T("Bhopal", "भोपाळ", "भोपाल"),
  T("Mysuru", "म्हैसूर", "मैसूर"),
  T("Nashik", "नाशिक", "नासिक"),
  T("Amritsar", "अमृतसर", "अमृतसर"),
  T("Kolhapur", "कोल्हापूर", "कोल्हापुर"),
  T("Udaipur", "उदयपूर", "उदयपुर"),
  T("Jodhpur", "जोधपूर", "जोधपुर"),
  T("Madurai", "मदुराई", "मदुरै"),
  T("Shillong", "शिलाँग", "शिलांग"),
  T("Udupi", "उडुपी", "उडुपी"),
  T("Panaji", "पणजी", "पणजी"),
  T("Agra", "आग्रा", "आगरा"),
  T("Shimla", "शिमला", "शिमला"),
  T("Anand", "आणंद", "आणंद"),
  T("Ranchi", "रांची", "रांची"),
];

const names: TriText[] = [
  T("Meera", "मीरा", "मीरा"),
  T("Aarav", "आरव", "आरव"),
  T("Kabir", "कबीर", "कबीर"),
  T("Zoya", "झोया", "ज़ोया"),
  T("Diya", "दिया", "दिया"),
  T("Arjun", "अर्जुन", "अर्जुन"),
  T("Riya", "रिया", "रिया"),
  T("Om", "ओम", "ओम"),
  T("Sana", "सना", "सना"),
  T("Dev", "देव", "देव"),
  T("Anaya", "अनाया", "अनाया"),
  T("Neel", "नील", "नील"),
  T("Tara", "तारा", "तारा"),
  T("Vihaan", "विहान", "विहान"),
  T("Ira", "इरा", "इरा"),
  T("Amol", "अमोल", "अमोल"),
  T("Kavya", "काव्या", "काव्या"),
  T("Rohan", "रोहन", "रोहन"),
  T("Noor", "नूर", "नूर"),
  T("Ved", "वेद", "वेद"),
];

const shapes = ["umbrella", "cup", "kite", "house", "tree", "boat", "rocket", "mug", "bell", "chair"] as const;
const fruits: [string, TriText][] = [
  ["🥭", T("Mangoes", "आंबे", "आम")],
  ["🍘", T("Laddoos", "लाडू", "लड्डू")],
  ["🥟", T("Modaks", "मोदक", "मोदक")],
  ["🍊", T("Oranges", "संत्री", "संतरे")],
  ["🪔", T("Diyas", "दिवे", "दीये")],
  ["🪁", T("Kites", "पतंग", "पतंग")],
  ["🌼", T("Flowers", "फुले", "फूल")],
  ["🍌", T("Bananas", "केळी", "केले")],
  ["✏️", T("Pencils", "पेन्सिली", "पेंसिलें")],
  ["⚽", T("Balls", "चेंडू", "गेंदें")],
];

const dayTheme: Record<number, TriText> = {
  1: T("Very Easy · Look & Notice", "खूप सोपे · पहा आणि ओळखा", "बहुत आसान · देखो और पहचानो"),
  2: T("Very Easy · Explore & Play", "खूप सोपे · खेळून शिका", "बहुत आसान · खेलकर सीखो"),
  3: T("Easy · Compare Two Things", "सोपे · दोन गोष्टींची तुलना", "आसान · दो चीज़ों की तुलना"),
  4: T("Easy · Spot the Difference", "सोपे · फरक शोधा", "आसान · फ़र्क़ ढूँढो"),
  5: T("Easy+ · Keep One Rule", "सोपे+ · एक नियम पाळा", "आसान+ · एक नियम मानो"),
  6: T("Easy+ · Plan a Step Ahead", "सोपे+ · एक पाऊल पुढे", "आसान+ · एक कदम आगे"),
  7: T("Moderate · Test Carefully", "मध्यम · नीट तपासा", "मध्यम · ध्यान से जाँचो"),
  8: T("Moderate · Two Clues Together", "मध्यम · दोन पुरावे एकत्र", "मध्यम · दो सबूत साथ"),
  9: T("Challenging · Catch Hidden Tricks", "आव्हानात्मक · लपलेली चूक", "चुनौती · छुपी चालाकी"),
  10: T("Challenging · Put It All Together", "आव्हानात्मक · सर्व एकत्र", "चुनौती · सब साथ लगाओ"),
};

export function dayLabel(day: number) {
  return dayTheme[day] ?? dayTheme[1];
}

export function diffForDay(day: number): Difficulty {
  return (day <= 2 ? 1 : day <= 4 ? 2 : day <= 6 ? 3 : day <= 8 ? 4 : 5) as Difficulty;
}

const spotThemes = [
  {
    name: T("Thirsty plant", "तहानलेले रोप", "प्यासा पौधा"),
    labels: [T("Water", "पाणी", "पानी"), T("Sun", "ऊन", "धूप"), T("Soil", "माती", "मिट्टी")] as [TriText, TriText, TriText],
    vals: [
      [T("1 cup", "१ कप", "1 कप"), T("2 cups", "२ कप", "2 कप")],
      [T("Bright", "ऊन", "धूप"), T("Shade", "सावली", "छाँव")],
      [T("Sandy", "वाळू", "रेत"), T("Clay", "माती", "मिट्टी")],
    ] as [[TriText, TriText], [TriText, TriText], [TriText, TriText]],
  },
  {
    name: T("Milk cups", "दुधाचे कप", "दूध के कप"),
    labels: [T("Milk", "दूध", "दूध"), T("Lid", "झाकण", "ढक्कन"), T("Cup", "कप", "कप")] as [TriText, TriText, TriText],
    vals: [
      [T("150 ml", "१५० मि", "150 ml"), T("300 ml", "३०० मि", "300 ml")],
      [T("Open", "उघडे", "खुला"), T("Closed", "बंद", "बंद")],
      [T("Steel", "स्टील", "स्टील"), T("Clay", "माती", "मिट्टी")],
    ] as [[TriText, TriText], [TriText, TriText], [TriText, TriText]],
  },
  {
    name: T("Toy car ramp", "गाडीचा उतार", "कार रैंप"),
    labels: [T("Car", "गाडी", "कार"), T("Floor", "जमीन", "फ़र्श"), T("Height", "उंची", "ऊँचाई")] as [TriText, TriText, TriText],
    vals: [
      [T("Light", "हलकी", "हल्की"), T("Heavy", "जड", "भारी")],
      [T("Tile", "फरशी", "फ़र्श"), T("Mat", "चटई", "मैट")],
      [T("Low", "कमी", "नीचा"), T("High", "उंच", "ऊँचा")],
    ] as [[TriText, TriText], [TriText, TriText], [TriText, TriText]],
  },
  {
    name: T("Wet socks", "ओले मोजे", "गीले मोज़े"),
    labels: [T("Cloth", "कापड", "कपड़ा"), T("Size", "माप", "साइज़"), T("Fan", "पंखा", "पंखा")] as [TriText, TriText, TriText],
    vals: [
      [T("Cotton", "सुती", "सूती"), T("Wool", "लोकर", "ऊनी")],
      [T("Small", "लहान", "छोटा"), T("Big", "मोठा", "बड़ा")],
      [T("Off", "बंद", "बंद"), T("On", "चालू", "चालू")],
    ] as [[TriText, TriText], [TriText, TriText], [TriText, TriText]],
  },
  {
    name: T("Running shoes", "धावण्याचे बूट", "दौड़ने के जूते"),
    labels: [T("Track", "ट्रॅक", "ट्रैक"), T("Practice", "सराव", "अभ्यास"), T("Shoes", "बूट", "जूते")] as [TriText, TriText, TriText],
    vals: [
      [T("Ground", "मैदान", "मैदान"), T("Mud", "चिखल", "मिट्टी")],
      [T("6 weeks", "६ आठवडे", "6 हफ़्ते"), T("12 weeks", "१२ आठवडे", "12 हफ़्ते")],
      [T("Old", "जुने", "पुराने"), T("New", "नवीन", "नए")],
    ] as [[TriText, TriText], [TriText, TriText], [TriText, TriText]],
  },
];

function buildDay(day: number): OneScreenMission[] {
  const diff = diffForDay(day);
  const c = (k: number) => cities[(day * 3 + k) % cities.length];
  const nm = (k: number) => names[(day * 5 + k) % names.length];
  const fr = fruits[(day - 1) % fruits.length];
  const st = spotThemes[(day - 1) % spotThemes.length];
  const targetIdx = ((day - 1) % 3) as 0 | 1 | 2;
  const otherA = ((targetIdx + 1) % 3) as 0 | 1 | 2;
  const leftArr: [number, number, number] = [0, 0, 0];
  const rightArr: [number, number, number] = [0, 0, 0];
  rightArr[targetIdx] = 1;
  if (day >= 5) rightArr[otherA] = 1; // two differences on Day 5+ so child fixes one!

  const shareTotal = [6, 8, 10, 12, 15, 16, 18, 11, 13, 17][day - 1];
  const sharePrime = [11, 13, 17].includes(shareTotal);
  const shareOpts = sharePrime ? [2, 3, 4] : day <= 2 ? [2, 3, 4] : [2, 3, 4, 5];

  const mirrorHard = day >= 7;
  const mirrorCfg = mirrorHard
    ? {
        cols: 5,
        rows: 4,
        start: [0, 0, "R"] as [number, number, "R"],
        target: [3, 1] as [number, number],
        blocks: [[2, 0], [2, 1], [2, 2]] as [number, number][],
        mirrors: [[1, 0], [1, 3], [3, 3]] as [number, number][],
        solution: ["\\", "\\", "/"] as ("/" | "\\")[],
      }
    : {
        cols: 5,
        rows: 3,
        start: [0, 1, "R"] as [number, number, "R"],
        target: [4, 0] as [number, number],
        blocks: [[2, 1]] as [number, number][],
        mirrors: [[1, 1], [1, 0]] as [number, number][],
        solution: ["/", "/"] as ("/" | "\\")[],
      };

  const spotMode = day <= 4 ? "tap" : "fix";
  const spotPrompt =
    spotMode === "tap"
      ? T(["Look at both plants. Tap the row that is different.","Compare the two cups. What is different? Tap that row.","Two toy cars roll down ramps. Tap the row that is different.","Two socks are drying. Tap the row that is different."][day-1], "वेगळी असलेली एकच गोष्ट टॅप करा.", "जो एक चीज़ अलग है उस पर टैप करो।")
      : T(["Keep practice time different. Make the shoes and track the same.","Try two kinds of soil. Give both plants the same water and sunlight.","Keep different amounts of milk. Match the cups and lids.","Try two floors. Use the same car and ramp height.","Test the fan. Use socks of the same size and cloth.","Try two tracks. Keep shoes and practice time the same."][day-5], `फक्त ${st.labels[targetIdx].mr} वेगळे ठेवा, बाकी समान करा.`, `सिर्फ़ ${st.labels[targetIdx].hi} अलग रखो, बाक़ी बराबर करो।`);

  const roadSize: 3 | 4 | 5 = day <= 3 ? 3 : day <= 7 ? 4 : 5;
  const roadCfg =
    roadSize === 3
      ? { size: 3 as const, start: 0, end: 8, blocked: [[4],[1,7],[3,5]][day-1], maxSteps: 4 }
      : roadSize === 4
        ? { size: 4 as const, start: 0, end: 15, stop: day===6?3:day===7?12:undefined, blocked: day===5?[1,9]:[5,10], maxSteps: 6 }
        : { size: 5 as const, start: 0, end: 24, stop: [4,20,8][day-8], blocked: [6,12,18], maxSteps: 8 };

  const gear3 = day === 6;
  const orderHard = day >= 6;

  const deck:OneScreenMission[] = [
    // 1. Shadow Match (Visual reasoning)
    {
      id: `d${day}s1`,
      day,
      step: 1,
      difficulty: diff,
      city: c(0),
      skill: T("Visual match", "आकार ओळखा", "आकार पहचानो"),
      title: T(`${nm(1).en}’s ${shapes[day-1]}`, "वेगळी सावली", "अजीब परछाई"),
      prompt: T("Which shadow matches the blue picture?", "निळ्या आकाराची खरी सावली टॅप करा.", "नीले आकार की सही परछाई पर टैप करो।"),
      why: T(["The handle bends to the right.","The cup has a handle on the right.","The kite has a curved tail.","The chimney is on the right.","The small branch sticks out on the right.","The sail is on the right.","The rocket needs both fins.","The handle and height both match.","The bell has a little ball below it.","The chair faces right and has two legs in the picture."][day-1], "खऱ्या सावलीत प्रत्येक कोपरा आणि मूठ योग्य जागी असते.", "सही परछाई में हर कोना और हिस्सा सही जगह होता है।"),
      config: { kind: "shadowMatch", shape: shapes[(day - 1) % shapes.length], correctIdx: ((day - 1) % 3) as 0 | 1 | 2, twist: day % 2 && day!==7 && day!==9 ? "flip" : "tall" },
    },
    // 2. Mango / Laddoo Equal Sharing
    {
      id: `d${day}s2`,
      day,
      step: 2,
      difficulty: diff,
      city: c(1),
      skill: T("Equal groups", "समान गट", "बराबर गट"),
      title: T(`${fr[1].en} in rows`, `${fr[1].mr} ओळीत`, `${fr[1].hi} कतार में`),
      prompt: sharePrime
        ? T(`How many in each row? Try the numbers. Can you use all ${shareTotal}?`, `${shareTotal} ${fr[1].mr} शिल्लक न उरता ओळीत बसतील का?`, `क्या ${shareTotal} ${fr[1].hi} बिना बचे बराबर कतार में आएँगे?`)
        : T(`${nm(2).en} has ${shareTotal} ${fr[1].en.toLowerCase()}. Make equal rows. How many in each row?`, `सर्व ${shareTotal} ${fr[1].mr} समान बसतील अशी ओळ निवडा!`, `सभी ${shareTotal} ${fr[1].hi} बराबर आएँ, ऐसी कतार चुनो!`),
      why: sharePrime
        ? T(`With 2, 3 or 4 in each row, some are always left over.`, `${shareTotal} ची समान विभागणी होऊ शकत नाही!`, `${shareTotal} बराबर कतारों में नहीं बँटता!`)
        : T(`Each row has the same number. All ${shareTotal} fit.`, `समान ओळी केल्यास काहीही शिल्लक राहत नाही.`, `बराबर कतार में कुछ नहीं बचता।`),
      config: { kind: "shareEqual", emoji: fr[0], total: shareTotal, options: shareOpts, allowNone: day>=6 },
    },
    // 3. Spot / Fix Difference (Fair testing gently introduced!)
    {
      id: `d${day}s3`,
      day,
      step: 3,
      difficulty: diff,
      city: c(2),
      skill: spotMode === "tap" ? T("Compare", "तुलना", "तुलना") : T("Fair test", "योग्य चाचणी", "सही टेस्ट"),
      title: T(`${nm(0).en}’s ${st.name.en.toLowerCase()}`, `${nm(0).mr}चे ${st.name.mr}`, `${nm(0).hi} का ${st.name.hi}`),
      prompt: spotPrompt,
      why: T(`${st.labels[targetIdx].en} is different. The other two rows match.`, "एका गोष्टीचा परिणाम पाहायला बाकी सर्व समान ठेवा.", "एक चीज़ का असर देखने को बाक़ी सब बराबर रखो।"),
      config: { kind: "spotDiff", mode: spotMode, labels: st.labels, vals: st.vals, left: leftArr, right: rightArr, targetIdx },
    },
    // 4. Broken Road Path
    {
      id: `d${day}s4`,
      day,
      step: 4,
      difficulty: diff,
      city: c(3),
      skill: T("Path planning", "रस्ता योजना", "रास्ता योजना"),
      title: T(`The school bus in ${c(3).en}`, "तुटलेला रस्ता", "टूटा रास्ता"),
      prompt: roadCfg.stop !== undefined
        ? T("Tap the next square. Pick up a friend at ★ before you reach 🏁.", "★ वरून बस झेंड्याकडे न्या!", "बस को ★ से होते हुए झंडे तक ले जाओ!")
        : T("Take the bus to 🏁. Tap the next square.", "बस शाळेत पोहोचवायला चौकोन टॅप करा!", "बस स्कूल पहुँचाने को खाने टैप करो!"),
      why: T(`You reached school in ${roadCfg.maxSteps} steps${roadCfg.stop!==undefined?" and picked up your friend":""}.`, "चालण्यापूर्वी पावले मोजल्यास चुकून बंद रस्त्यात जात नाही.", "पहले गिनने से बंद रास्ते से बच जाते हैं।"),
      config: { kind: "roadTile", vehicle: "🚌", ...roadCfg },
    },
    {id:`d${day}s5`,day,step:5,difficulty:diff,city:c(4),...shop(day,nm(2))},
    // 6. Balance Beam (equal dist on Days 1-6, lever dist on Days 7-10!)
    {
      id: `d${day}s6`,
      day,
      step: 6,
      difficulty: diff,
      city: c(5),
      skill: T("Balance", "समतोल", "तराजू"),
      title: day <= 6 ? T(`${nm(day).en}’s seesaw`, "तराजू सरळ करा", "तराजू बराबर करो") : T(`${nm(1).en} balances the seesaw`, "अंतराची युक्ती", "दूरी की चाल"),
      prompt: day <= 6
        ? T("Which weight will keep the seesaw level?", "डाव्या बाजूइतके योग्य वजन निवडा.", "बाईं तरफ़ के बराबर वज़न चुनो।")
        : T("Choose a weight and a spot. Keep the seesaw level.", "योग्य वजन आणि अंतर निवडून समतोल साधा!", "वज़न और दूरी चुनकर तराजू सीधा करो!"),
      why: day <= 6
        ? T("Same weight at the same distance keeps the beam flat.", "समान अंतरावर समान वजन ठेवल्यास तराजू सरळ राहतो.", "बराबर दूरी पर बराबर वज़न तराजू सीधा रखता है।")
        : T("A lighter weight can balance a heavier one if you move it further out.", "दोन्ही बाजूंचा (वजन × अंतर) समान हवा!", "दोनों तरफ़ (वज़न × दूरी) बराबर हो!"),
      config: day <= 6
        ? { kind: "miniBalance", leftW: day+1, leftD: 2, optionsW: [[1,2,3,4],[1,2,4,3],[2,3,4,5],[3,4,5,6],[4,5,7,6],[5,7,6,8]][day-1], allowMoveDist: false, emoji: "🍉" }
        : { kind: "miniBalance", leftW: day >= 9 ? 6 : 4, leftD: 2, optionsW: day===10?[3,4]:day===9?[3,4,6]:day===8?[1,2]:[2,4], allowMoveDist: true, emoji: "🎃" },
    },
    {id:`d${day}s7`,day,step:7,difficulty:diff,city:c(6),...evidence(day)},
    day % 3 === 1
      ? {id:`d${day}s8`,day,step:8,difficulty:diff,city:c(7),...trips[day]}
      : day % 3 === 2
        ? {
            id: `d${day}s8`,
            day,
            step: 8,
            difficulty: diff,
            city: c(7),
            skill: T("Strong shapes", "मजबूत आकार", "मज़बूत मोड़"),
            title: T(`${nm(1).en}’s paper bridge`, "कागदाचा पूल", "कागज़ का पुल"),
            prompt: T(`Choose a fold. Add ${day >= 8 ? 6 : 4} ₹5 coins without breaking the bridge.`, `${day >= 8 ? "६" : "४"} नाणी धरण्यासाठी घडी निवडा!`, `${day >= 8 ? 6 : 4} सिक्के रोकने को कागज़ मोड़ो!`),
            why: T("Folds make paper stronger without adding weight.", "घड्यांमुळे वजन न वाढता कागद मजबूत होतो.", "मोड़ से बिना वज़न बढ़े कागज़ मज़बूत होता है।"),
            config: { kind: "bridge", targetCoins: day >= 8 ? 6 : 4, maxFlat: 1, maxV: 4, maxAccord: 8 },
          }
        : {
            id: `d${day}s8`,
            day,
            step: 8,
            difficulty: diff,
            city: c(7),
            skill: T("Spot steam", "वाफ ओळखा", "भाप पहचानो"),
            title: T(`In ${nm(1).en}’s kitchen`, "वाफ अडवा", "भाप बचाओ"),
            prompt: day===6?T("Which lid will cool the steam faster?","कोणते झाकण वाफ लवकर थंड करेल?","कौन सा ढक्कन भाप जल्दी ठंडी करेगा?"):day===9?T("Drops form under the lid. Where did the water come from?","झाकणाखाली थेंब जमले. पाणी कुठून आले?","ढक्कन के नीचे बूँदें बनीं। पानी कहाँ से आया?"):T("A cool lid covers the pot. Where will steam turn into drops?", "वाफ वर जाते. थेंब कुठे दिसतील?", "भाप ऊपर जाती है। बूँदें कहाँ दिखेंगी?"),
            why: T(day===6?"The cold lid takes heat away from the steam faster.":"Water from the pot rises as steam and cools into drops on the lid.", "झाकणामुळे वाफ थंड होऊन परत पाणी बनते.", "ढक्कन से भाप ठंडी होकर वापस पानी बनती है।"),
            config: { kind: "condense", targetDrops: 8, question:day===6?1:day===9?2:0 },
          },
    // 9. Optics / Circuits / Route clock
    day <= 3
      ? {
          id: `d${day}s9`,
          day,
          step: 9,
          difficulty: diff,
          city: c(8),
          skill: T("Light & shadow", "प्रकाश आणि सावली", "रोशनी और परछाई"),
          title: T(`${nm(1).en}’s shadow game`, "सावली जुळवा", "परछाई मिलाओ"),
          prompt: T("Slide the light until the shadow hits the yellow bar!", "सावली पिवळ्या खुणेपर्यंत येईल असे सरकवा!", "परछाई पीले निशान तक आने को स्लाइडर हिलाओ!"),
          why: T("Watch the top of the shadow. It moves when the light moves.", "जवळचा प्रकाश किंवा खालचा सूर्य सावली मोठी करतो.", "पास की रोशनी से परछाई बड़ी होती है।"),
          config: { kind: "shadowSlide", targetHeight: day === 1 ? 92 : day === 2 ? 70 : 54, tolerance: 10, mode: day === 3 ? "sun" : "torch" },
        }
      : day <= 7
        ? {
            id: `d${day}s9`,
            day,
            step: 9,
            difficulty: diff,
            city: c(8),
            skill: T("Bounce light", "प्रकाश वळवा", "रोशनी मोड़ो"),
            title: T(`${nm(1).en}’s mirrors`, "दिवा पेटवा", "दीया जलाओ"),
            prompt: T("Turn the blue mirrors. Send the light to the diya.", "निळे आरसे फिरवून किरण दिव्यापर्यंत न्या!", "नीले शीशे घुमाकर किरण दीये तक पहुँचाओ!"),
            why: T("Each mirror turns the light towards the next square.", "तिरपे आरसे प्रकाश कोपऱ्यावरून वळवतात.", "तिरछे शीशे रोशनी को कोनों से मोड़ते हैं।"),
            config: { kind: "mirror", ...mirrorCfg },
          }
        : day === 8
          ? {
              id: `d${day}s9`,
              day,
              step: 9,
              difficulty: diff,
              city: c(8),
              skill: T("Smart route", "हुशार रस्ता", "सही रास्ता"),
              title: T("On the way to school", "९:०० ची घंटा गाठा", "9:00 की घंटी"),
              prompt: T("Leave at 8:50. There is a 10 minute wait at the park gate. Which way gets you to school before 9?", "८:५० ला निघा. बागेत १० मिनिटे थांबावे लागेल. ९ आधी कसे पोहोचाल?", "8:50 पर निकलो। पार्क में 10 मिनट रुकना है। 9 से पहले कैसे पहुँचोगे?"),
              why: T("The park takes 6 + 10 minutes. The main road takes just 9.", "बंद गेटमुळे छोटा रस्ताही उशीर करतो!", "बंद गेट से छोटा रास्ता भी देर कराता है!"),
              config: {
                kind: "route",
                startClock: "8:50",
                deadline: "9:00",
                limitMin: 10,
                shortName: T("Park", "बाग", "पार्क"),
                shortWalk: 6,
                shortTotal: 16,
                shortNote: T("Gate closed → arrived 9:06!", "गेट बंद → ९:०६ ला पोहोचला!", "गेट बंद → 9:06 पर पहुँचा!"),
                safeName: T("Main road", "मुख्य रस्ता", "मेन रोड"),
                safeWalk: 9,
                best: "safe",
              },
            }
          : {
              id: `d${day}s9`,
              day,
              step: 9,
              difficulty: diff,
              city: c(8),
              skill: T("Circuits", "सर्किट", "सर्किट"),
              title: T(`${nm(1).en}’s two bulbs`, "बल्ब २ चालू ठेवा", "बल्ब 2 जलता रखो"),
              prompt: T(day===9?"Bulb 1 is missing. Which connection lights bulb 2?":"Remove bulb 1. Can you keep bulb 2 on?", "B1 काढा आणि B2 चालू राहील अशी जोडणी निवडा!", "B1 निकालो और B2 जलता रहे ऐसी तार चुनो!"),
              why: T("Parallel wires give every bulb its own loop.", "समांतर जोडणीत प्रत्येक बल्बचा वेगळा मार्ग असतो.", "पैरेलल में हर बल्ब का अलग रास्ता होता है।"),
              config: { kind: "circuit", removedStart: day === 9 },
            },
    // 10. Gears / Order / Water Jugs
    day <= 4
      ? {
          id: `d${day}s10`,
          day,
          step: 10,
          difficulty: diff,
          city: c(9),
          skill: T("Order clues", "क्रम लावा", "क्रम लगाओ"),
          title: T(["The school show","Annual day","The Ganpati programme","A show for grandparents"][day-1], "कार्यक्रमाचा क्रम", "प्रोग्राम का क्रम"),
          prompt: T("What comes first? Tap all three in order.", "३ कार्ड योग्य क्रमाने टॅप करा!", "तीनों कार्ड सही क्रम में टैप करो!"),
          why: T(["Song, dance, then drums. The drums follow the dance.","Drums first and dance last leave the song in the middle.","The song goes between the dance and the drums.","The drums go after the song but before the dance."][day-1], "सर्व सुचना एकत्र वाचून क्रम लावा.", "सारे इशारे साथ पढ़कर क्रम बनाओ।"),
          config: {
            kind: "order",
            cards: [
              { label: T("Dance", "नृत्य", "नृत्य"), emoji: "💃" },
              { label: T("Drums", "ढोल", "ढोल"), emoji: "🥁" },
              { label: T("Song", "गाणे", "गाना"), emoji: "🎤" },
            ],
            clues: [
              [T("Song comes first.","गाणे आधी.","गाना पहले।"),T("Drums come just after Dance.","नृत्यानंतर लगेच ढोल.","नृत्य के तुरंत बाद ढोल।")],
              [T("Drums come first.","ढोल आधी.","ढोल पहले।"),T("Dance comes last.","नृत्य शेवटी.","नृत्य अंत में।")],
              [T("Dance comes before Song.","नृत्य गाण्याआधी.","नृत्य गाने से पहले।"),T("Song is just before Drums.","गाण्यानंतर लगेच ढोल.","गाने के तुरंत बाद ढोल।")],
              [T("Dance is last.","नृत्य शेवटी.","नृत्य अंत में।"),T("Drums come after Song.","ढोल गाण्यानंतर.","ढोल गाने के बाद।")]
            ][day-1],
            answer: [[2,0,1],[1,2,0],[0,2,1],[2,1,0]][day-1],
          },
        }
      : day <= 7
        ? {
            id: `d${day}s10`,
            day,
            step: 10,
            difficulty: diff,
            city: c(9),
            skill: T("Gear direction", "चक्रांची दिशा", "गीयर की दिशा"),
            title: gear3 ? T("3-Gear chain", "३ चक्रांची साखळी", "3 गीयर चेन") : T(`${nm(1).en}’s two wheels`, "२ चक्रे फिरवा", "2 गीयर घुमाओ"),
            prompt: T("Spin the first wheel. Which way does the last wheel turn?", "G1 फिरवा आणि शेवटचे चक्र कोणत्या दिशेने फिरेल सांगा!", "G1 घुमाओ, फिर आख़िरी गीयर की दिशा बताओ!"),
            why: gear3
              ? T("3 gears go CW → CCW → CW!", "३ चक्रे: उजवी → डावी → उजवी!", "3 गीयर: सीधा → उल्टा → सीधा!")
              : T("Touching gears always spin opposite ways!", "एकमेकांना जोडलेली चक्रे नेहमी उलट फिरतात!", "जुड़े गीयर हमेशा उलटा घूमते हैं!"),
            config: { kind: "gear", teeth: gear3 ? [12, 6, 12] : [12, 6], askDir: gear3 ? "CW" : "CCW" },
          }
        : orderHard && day === 8
          ? {
              id: `d${day}s10`,
              day,
              step: 10,
              difficulty: diff,
              city: c(9),
              skill: T("Logic order", "तर्काने क्रम", "तर्क क्रम"),
              title: T("Cricket batting order", "फलंदाजीचा क्रम", "बल्लेबाज़ी क्रम"),
              prompt: T("Who bats first? Tap the players in batting order.", "४ खेळाडू योग्य क्रमाने टॅप करा!", "4 खिलाड़ी सही क्रम में टैप करो!"),
              why: T("Om bats first. Dev goes next so Asha can bat just after Riya.", "आधी पक्की सूचना बसवा, मग बाकी भरा!", "पहले पक्की बात बिठाओ, फिर बाक़ी!"),
              config: {
                kind: "order",
                cards: [
                  { label: T("Riya", "रिया", "रिया"), emoji: "🏏" },
                  { label: T("Om", "ओम", "ओम"), emoji: "🧢" },
                  { label: T("Asha", "आशा", "आशा"), emoji: "⭐" },
                  { label: T("Dev", "देव", "देव"), emoji: "🏆" },
                ],
                clues: [
                  T("Om bats before Riya.", "ओम रियाच्या आधी खेळतो.", "ओम रिया से पहले खेलता है।"),
                  T("Asha bats right after Riya.", "आशा रियाच्या लगेच नंतर.", "आशा रिया के तुरंत बाद।"),
                  T("Dev bats second or third.", "देव मधोमध (२ किंवा ३).", "देव बीच में (2 या 3)।"),
                ],
                answer: [1, 3, 0, 2],
              },
            }
          : {
              id: `d${day}s10`,
              day,
              step: 10,
              difficulty: diff,
              city: c(9),
              skill: T("Pour & measure", "ओतून मोजा", "डालकर नापो"),
              title: day === 10 ? T("Measure 1 L", "१ लिटर मोजा", "1 L नापो") : T("Measure 2 L", "२ लिटर मोजा", "2 L नापो"),
              prompt: day === 10
                ? T("Leave 1 litre in the small jug. Try pouring two small jugs into the big one.", "५ व ३ लिटर भांड्याने बरोबर १ लिटर आणा!", "5 L और 3 L जग से ठीक 1 L लाओ!")
                : T("Leave 2 litres in the big jug. Fill it first.", "५ व ३ लिटर भांड्याने बरोबर २ लिटर आणा!", "5 L और 3 L जग से ठीक 2 L लाओ!"),
              why: T("Pouring stops when one jug is full or the other is empty.", "वेगळ्या भांड्यात ओतल्यावर अचूक माप मिळते!", "अलग जग में डालने से सही नाप मिलता है!"),
              config: { kind: "jugs", capA: 5, capB: 3, target: day === 10 ? 1 : 2 },
            },
  ];
  // Alternate the opening activity. Stable URLs use the visible position.
  const first=[7,4,3,6,2,1,7,9,6,4][day-1]
  const order=[first,...Array.from({length:10},(_,i)=>(i*3+day)%10).filter(i=>i!==first)]
  return order.map((index,i)=>({...deck[index],step:i+1,id:`d${day}s${i+1}`}))
}

export const days1to10: OneScreenMission[] = Array.from({ length: 10 }, (_, i) => buildDay(i + 1)).flat();
