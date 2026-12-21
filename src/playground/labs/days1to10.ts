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
      [T("6 wks", "६ आठवडे", "6 हफ़्ते"), T("12 wks", "१२ आठवडे", "12 हफ़्ते")],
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

  const trapIdx = day % 4;
  const trapData =
    trapIdx === 1
      ? {
          title: T("Check the May diary", "मे डायरी तपासा", "मई डायरी जाँचो"),
          prompt: T("A robot says it NEVER rains in May. Tap to check!", "रोबोट म्हणतो मेमध्ये कधीच पाऊस नसतो. तपासा!", "रोबोट कहता है मई में कभी बारिश नहीं। जाँचो!"),
          claim: T("It NEVER rains in May.", "मेमध्ये कधीच पाऊस पडत नाही.", "मई में कभी बारिश नहीं होती।"),
          cards: [
            { top: T("May 3", "३ मे", "3 मई"), reveal: T("Dry", "कोरडा", "सूखा") },
            { top: T("May 9", "९ मे", "9 मई"), reveal: T("Dry", "कोरडा", "सूखा") },
            { top: T("May 16", "१६ मे", "16 मई"), reveal: T("Dry", "कोरडा", "सूखा") },
            { top: T("May 27", "२७ मे", "27 मई"), reveal: T("14 mm rain!", "१४ मिमी पाऊस!", "14 mm बारिश!"), catch: true },
          ],
          note: T("1 rainy day breaks ‘NEVER’!", "१ पावसाळी दिवस ‘कधीच नाही’ खोडतो!", "1 बारिश का दिन ‘कभी नहीं’ तोड़ता है!"),
          why: T("One real example disproves ‘never’.", "एका उदाहरणाने ‘कधीच नाही’ खोटे ठरते.", "एक उदाहरण से ‘कभी नहीं’ ग़लत होता है।"),
        }
      : trapIdx === 2
        ? {
            title: T("Check the AI bill", "AI बिल तपासा", "AI बिल जाँचो"),
            prompt: T("Tap each line to catch the wrong total!", "चुकीचे गणित असलेली ओळ टॅप करा!", "ग़लत हिसाब वाली लाइन पर टैप करो!"),
            claim: T("Bakery total = ₹120", "बेकरी एकूण = ₹१२०", "बेकरी टोटल = ₹120"),
            cards: [
              { top: T("2 samosas × ₹20", "२ समोसे × ₹२०", "2 समोसे × ₹20"), reveal: T("₹40 OK", "₹४० ठीक", "₹40 सही") },
              { top: T("2 juices × ₹10", "२ ज्यूस × ₹१०", "2 जूस × ₹10"), reveal: T("₹20 OK", "₹२० ठीक", "₹20 सही") },
              { top: T("3 puffs × ₹15", "३ पफ × ₹१५", "3 पफ़ × ₹15"), reveal: T("₹60! (Really ₹45)", "₹६०! (खरे ₹४५)", "₹60! (असली ₹45)"), catch: true },
            ],
            note: T("3 × ₹15 = ₹45, not ₹60!", "३ × ₹१५ = ₹४५ होतात!", "3 × ₹15 = ₹45 होते हैं!"),
            why: T("Always check AI maths line by line.", "AI चे गणित नेहमी ओळीनुसार तपासा.", "AI का हिसाब हमेशा लाइन से जाँचो।"),
          }
        : trapIdx === 3
          ? {
              title: T("School poll trap", "सर्वेक्षणातील चूक", "सर्वे की चालाकी"),
              prompt: T("Did every student agree? Tap the cards!", "सगळ्यांनी हो म्हटले का? कार्ड टॅप करा!", "क्या सबने हाँ कहा? कार्ड टैप करो!"),
              claim: T("Every student wants a longer break!", "प्रत्येकाला मोठी सुट्टी हवी!", "हर बच्चे को लंबी छुट्टी चाहिए!"),
              cards: [
                { top: T("Friend 1", "मित्र १", "दोस्त 1"), reveal: T("Yes", "हो", "हाँ") },
                { top: T("Friend 2", "मित्र २", "दोस्त 2"), reveal: T("Yes", "हो", "हाँ") },
                { top: T("Friend 3", "मित्र ३", "दोस्त 3"), reveal: T("Yes", "हो", "हाँ") },
                { top: T("55 others", "इतर ५५ मुले", "बाक़ी 55"), reveal: T("Not asked!", "विचारलेच नाही!", "पूछा ही नहीं!"), catch: true },
              ],
              note: T("55 of 60 were never asked!", "६० पैकी ५५ जणांना विचारले नाही!", "60 में से 55 से पूछा नहीं!"),
              why: T("Small groups can’t speak for everyone.", "थोडे मित्र सगळ्यांचे मत नसतात.", "कुछ दोस्त सबकी राय नहीं होते।"),
            }
          : {
              title: T("Bus time trap", "बस वेळेची चूक", "बस समय की चूक"),
              prompt: T("Tap each bus to check ‘BEFORE 9:00 AM’!", "‘९:०० च्या आधी’ तपासण्यासाठी बस टॅप करा!", "‘9:00 से पहले’ जाँचने को बस टैप करो!"),
              claim: T("Every bus came BEFORE 9:00 AM.", "प्रत्येक बस ९:०० च्या आधी आली.", "हर बस 9:00 से पहले आई।"),
              cards: [
                { top: T("Bus 1", "बस १", "बस 1"), reveal: T("8:52 AM", "८:५२", "8:52 AM") },
                { top: T("Bus 2", "बस २", "बस 2"), reveal: T("8:55 AM", "८:५५", "8:55 AM") },
                { top: T("Bus 3", "बस ३", "बस 3"), reveal: T("8:58 AM", "८:५८", "8:58 AM") },
                { top: T("Bus 4", "बस ४", "बस 4"), reveal: T("9:00 AM!", "बरोबर ९:००!", "ठीक 9:00!"), catch: true },
              ],
              note: T("AT 9:00 is not BEFORE 9:00!", "बरोबर ९ म्हणजे आधी नाही!", "ठीक 9 पहले नहीं होता!"),
              why: T("Read exact words on any claim.", "कोणत्याही दाव्याचे अचूक शब्द वाचा.", "किसी भी दावे के सही शब्द पढ़ो।"),
            };

  const spotMode = day <= 4 ? "tap" : "fix";
  const spotPrompt =
    spotMode === "tap"
      ? T("Tap the ONE setting that is different.", "वेगळी असलेली एकच गोष्ट टॅप करा.", "जो एक चीज़ अलग है उस पर टैप करो।")
      : T(`Change A or B so ONLY ${st.labels[targetIdx].en} differs.`, `फक्त ${st.labels[targetIdx].mr} वेगळे ठेवा, बाकी समान करा.`, `सिर्फ़ ${st.labels[targetIdx].hi} अलग रखो, बाक़ी बराबर करो।`);

  const roadSize: 3 | 4 | 5 = day <= 3 ? 3 : day <= 7 ? 4 : 5;
  const roadCfg =
    roadSize === 3
      ? { size: 3 as const, start: 0, end: 8, blocked: [4], maxSteps: 4 }
      : roadSize === 4
        ? { size: 4 as const, start: 0, end: 15, stop: day >= 6 ? 3 : undefined, blocked: [5, 10], maxSteps: 6 }
        : { size: 5 as const, start: 0, end: 24, stop: 4, blocked: [6, 12, 18], maxSteps: 8 };

  const gear3 = day >= 6;
  const orderHard = day >= 6;

  return [
    // 1. Shadow Match (Visual reasoning)
    {
      id: `d${day}s1`,
      day,
      step: 1,
      difficulty: diff,
      city: c(0),
      skill: T("Visual match", "आकार ओळखा", "आकार पहचानो"),
      title: T("The odd shadow", "वेगळी सावली", "अजीब परछाई"),
      prompt: T("Tap the TRUE shadow of the blue shape.", "निळ्या आकाराची खरी सावली टॅप करा.", "नीले आकार की सही परछाई पर टैप करो।"),
      why: T("Real shadows keep every corner and handle in place.", "खऱ्या सावलीत प्रत्येक कोपरा आणि मूठ योग्य जागी असते.", "सही परछाई में हर कोना और हिस्सा सही जगह होता है।"),
      config: { kind: "shadowMatch", shape: shapes[(day - 1) % shapes.length], correctIdx: ((day - 1) % 3) as 0 | 1 | 2, twist: day % 2 ? "flip" : "tall" },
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
        ? T(`Can ${shareTotal} ${fr[1].en.toLowerCase()} fit in equal rows with 0 left?`, `${shareTotal} ${fr[1].mr} शिल्लक न उरता ओळीत बसतील का?`, `क्या ${shareTotal} ${fr[1].hi} बिना बचे बराबर कतार में आएँगे?`)
        : T(`Pick a row size so ALL ${shareTotal} ${fr[1].en.toLowerCase()} fit evenly!`, `सर्व ${shareTotal} ${fr[1].mr} समान बसतील अशी ओळ निवडा!`, `सभी ${shareTotal} ${fr[1].hi} बराबर आएँ, ऐसी कतार चुनो!`),
      why: sharePrime
        ? T(`${shareTotal} can’t split into equal rows (prime number!).`, `${shareTotal} ची समान विभागणी होऊ शकत नाही!`, `${shareTotal} बराबर कतारों में नहीं बँटता!`)
        : T(`Equal rows leave zero leftovers.`, `समान ओळी केल्यास काहीही शिल्लक राहत नाही.`, `बराबर कतार में कुछ नहीं बचता।`),
      config: { kind: "shareEqual", emoji: fr[0], total: shareTotal, options: shareOpts, allowNone: sharePrime },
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
      why: T("To see what ONE thing does, keep everything else equal.", "एका गोष्टीचा परिणाम पाहायला बाकी सर्व समान ठेवा.", "एक चीज़ का असर देखने को बाक़ी सब बराबर रखो।"),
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
      title: T("Fix the broken road", "तुटलेला रस्ता", "टूटा रास्ता"),
      prompt: roadCfg.stop !== undefined
        ? T("Guide the bus through ★ to the flag!", "★ वरून बस झेंड्याकडे न्या!", "बस को ★ से होते हुए झंडे तक ले जाओ!")
        : T("Tap tiles to help the bus reach school!", "बस शाळेत पोहोचवायला चौकोन टॅप करा!", "बस स्कूल पहुँचाने को खाने टैप करो!"),
      why: T("Count steps before moving to dodge dead ends.", "चालण्यापूर्वी पावले मोजल्यास चुकून बंद रस्त्यात जात नाही.", "पहले गिनने से बंद रास्ते से बच जाते हैं।"),
      config: { kind: "roadTile", vehicle: ["🚌", "🚗", "🚲", "🛺", "🛶"][day % 5], ...roadCfg },
    },
    // 5. Perspective / Who is right?
    {
      id: `d${day}s5`,
      day,
      step: 5,
      difficulty: diff,
      city: c(4),
      skill: T("Two views", "दोन दृष्टिकोन", "दो नज़रिये"),
      title: T("Who is right?", "कोण बरोबर?", "कौन सही?"),
      prompt: T(`Turn the box and see what ${nm(1).en} & ${nm(2).en} see!`, `खोका फिरवा आणि कोणाला काय दिसते ते पहा!`, `डिब्बा घुमाओ और देखो किसे क्या दिखता है!`),
      why: T("Two friends can both be right from different sides!", "वेगळ्या बाजूने पाहिल्यास दोघेही बरोबर असू शकतात!", "अलग तरफ़ से देखने पर दोनों सही हो सकते हैं!"),
      config: {
        kind: "viewBox",
        leftName: nm(1),
        rightName: nm(2),
        leftColor: day % 2 ? "#ef4444" : "#3b82f6",
        rightColor: day % 2 ? "#10b981" : "#f59e0b",
        targetView: "both",
      },
    },
    // 6. Balance Beam (equal dist on Days 1-6, lever dist on Days 7-10!)
    {
      id: `d${day}s6`,
      day,
      step: 6,
      difficulty: diff,
      city: c(5),
      skill: T("Balance", "समतोल", "तराजू"),
      title: day <= 6 ? T("Make it level", "तराजू सरळ करा", "तराजू बराबर करो") : T("The distance trick", "अंतराची युक्ती", "दूरी की चाल"),
      prompt: day <= 6
        ? T("Pick the weight that balances the left side.", "डाव्या बाजूइतके योग्य वजन निवडा.", "बाईं तरफ़ के बराबर वज़न चुनो।")
        : T("Pick weight & distance slot so both sides balance!", "योग्य वजन आणि अंतर निवडून समतोल साधा!", "वज़न और दूरी चुनकर तराजू सीधा करो!"),
      why: day <= 6
        ? T("Same weight at the same distance keeps the beam flat.", "समान अंतरावर समान वजन ठेवल्यास तराजू सरळ राहतो.", "बराबर दूरी पर बराबर वज़न तराजू सीधा रखता है।")
        : T("Weight × distance must match on both sides!", "दोन्ही बाजूंचा (वजन × अंतर) समान हवा!", "दोनों तरफ़ (वज़न × दूरी) बराबर हो!"),
      config: day <= 6
        ? { kind: "miniBalance", leftW: 2 + (day % 3), leftD: 2, optionsW: [1, 2, 3, 4], allowMoveDist: false, emoji: "🍉" }
        : { kind: "miniBalance", leftW: day >= 9 ? 6 : 4, leftD: 2, optionsW: day >= 9 ? [3, 4, 6] : [2, 4], allowMoveDist: true, emoji: "🎃" },
    },
    // 7. Tap Trap (Evidence / Claim checking)
    {
      id: `d${day}s7`,
      day,
      step: 7,
      difficulty: diff,
      city: c(6),
      skill: T("Spot mistakes", "चूक पकडा", "ग़लती पकड़ो"),
      title: trapData.title,
      prompt: trapData.prompt,
      why: trapData.why,
      config: { kind: "tapTrap", claim: trapData.claim, cards: trapData.cards, note: trapData.note },
    },
    // 8. Bag / Bridge / Condense (rotating tactile physics!)
    day % 3 === 1
      ? {
          id: `d${day}s8`,
          day,
          step: 8,
          difficulty: diff,
          city: c(7),
          skill: T("Weight limit", "वजनाची मर्यादा", "वज़न की सीमा"),
          title: T("Pack the trip bag", "सहलीची बॅग भरा", "ट्रिप का बैग भरो"),
          prompt: day >= 7
            ? T("Pack ★ items under 1,800 g. Pick only ONE bottle!", "★ वस्तू १८०० ग्रॅमच्या आत घ्या. एकच बाटली!", "★ चीज़ें 1,800 g में रखो। एक ही बोतल!")
            : T("Pack ★ items under 1,500 g!", "★ वस्तू १५०० ग्रॅमच्या आत घ्या!", "★ चीज़ें 1,500 g में रखो!"),
          why: T("Swapping a heavy item frees room for what matters.", "जड वस्तू बदलल्यास गरजेच्या वस्तू बसतात.", "भारी चीज़ बदलने से ज़रूरी सामान आ जाता है।"),
          config: day >= 7
            ? {
                kind: "bagLite",
                limit: 1800,
                must: [0, 1, 2],
                swapPair: [3, 4],
                items: [
                  { name: T("Lunch", "डबा", "टिफ़िन"), w: 500, emoji: "🍱" },
                  { name: T("Coat", "रेनकोट", "रेनकोट"), w: 400, emoji: "🧥" },
                  { name: T("Camera", "कॅमेरा", "कैमरा"), w: 500, emoji: "📷" },
                  { name: T("Big bottle", "मोठी बाटली", "बड़ी बोतल"), w: 800, emoji: "💧" },
                  { name: T("Small bottle", "लहान बाटली", "छोटी बोतल"), w: 350, emoji: "🧴" },
                ],
              }
            : {
                kind: "bagLite",
                limit: 1500,
                must: [0, 1],
                items: [
                  { name: T("Book", "पुस्तक", "किताब"), w: 500, emoji: "📘" },
                  { name: T("Water", "पाणी", "पानी"), w: 600, emoji: "💧" },
                  { name: T("Toy", "खेळणे", "खिलौना"), w: 300, emoji: "🧸" },
                  { name: T("Bricks", "वीट", "ईंट"), w: 900, emoji: "🧱" },
                ],
              },
        }
      : day % 3 === 2
        ? {
            id: `d${day}s8`,
            day,
            step: 8,
            difficulty: diff,
            city: c(7),
            skill: T("Strong shapes", "मजबूत आकार", "मज़बूत मोड़"),
            title: T("Paper bridge test", "कागदाचा पूल", "कागज़ का पुल"),
            prompt: T(`Fold paper to hold ${day >= 8 ? 6 : 4} ₹5 coins!`, `${day >= 8 ? "६" : "४"} नाणी धरण्यासाठी घडी निवडा!`, `${day >= 8 ? 6 : 4} सिक्के रोकने को कागज़ मोड़ो!`),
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
            title: T("Trap the steam", "वाफ अडवा", "भाप बचाओ"),
            prompt: T("Stop the water escaping — catch 8 drops back!", "पाणी उडण्यापासून थांबवा — ८ थेंब वाचवा!", "पानी उड़ना रोको — 8 बूँदें वापस बचाओ!"),
            why: T("A lid cools steam back into water drops.", "झाकणामुळे वाफ थंड होऊन परत पाणी बनते.", "ढक्कन से भाप ठंडी होकर वापस पानी बनती है।"),
            config: { kind: "condense", targetDrops: 8 },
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
          title: T("Match the shadow", "सावली जुळवा", "परछाई मिलाओ"),
          prompt: T("Slide the light until the shadow hits the yellow bar!", "सावली पिवळ्या खुणेपर्यंत येईल असे सरकवा!", "परछाई पीले निशान तक आने को स्लाइडर हिलाओ!"),
          why: T("Closer light or lower sun makes shadows bigger.", "जवळचा प्रकाश किंवा खालचा सूर्य सावली मोठी करतो.", "पास की रोशनी से परछाई बड़ी होती है।"),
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
            title: T("Light the diya", "दिवा पेटवा", "दीया जलाओ"),
            prompt: T("Tap blue mirrors to bend the sunbeam to the diya!", "निळे आरसे फिरवून किरण दिव्यापर्यंत न्या!", "नीले शीशे घुमाकर किरण दीये तक पहुँचाओ!"),
            why: T("Angled mirrors turn light neatly around corners.", "तिरपे आरसे प्रकाश कोपऱ्यावरून वळवतात.", "तिरछे शीशे रोशनी को कोनों से मोड़ते हैं।"),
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
              title: T("Beat the 9:00 AM bell", "९:०० ची घंटा गाठा", "9:00 की घंटी"),
              prompt: T("Run the clock — which path gets in before 9:00?", "वेळ चालवा — कोणता रस्ता वेळेवर नेईल?", "घड़ी चलाओ — कौन-सा रास्ता समय पर पहुँचाएगा?"),
              why: T("A shortcut with a locked gate wastes time!", "बंद गेटमुळे छोटा रस्ताही उशीर करतो!", "बंद गेट से छोटा रास्ता भी देर कराता है!"),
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
              title: T("Keep Bulb 2 glowing", "बल्ब २ चालू ठेवा", "बल्ब 2 जलता रखो"),
              prompt: T("Remove B1 and pick wiring so B2 stays ON!", "B1 काढा आणि B2 चालू राहील अशी जोडणी निवडा!", "B1 निकालो और B2 जलता रहे ऐसी तार चुनो!"),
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
          title: T("Line up the show", "कार्यक्रमाचा क्रम", "प्रोग्राम का क्रम"),
          prompt: T("Tap all 3 cards in the right order!", "३ कार्ड योग्य क्रमाने टॅप करा!", "तीनों कार्ड सही क्रम में टैप करो!"),
          why: T("Check each clue together before finalizing.", "सर्व सुचना एकत्र वाचून क्रम लावा.", "सारे इशारे साथ पढ़कर क्रम बनाओ।"),
          config: {
            kind: "order",
            cards: [
              { label: T("Dance", "नृत्य", "नृत्य"), emoji: "💃" },
              { label: T("Drums", "ढोल", "ढोल"), emoji: "🥁" },
              { label: T("Song", "गाणे", "गाना"), emoji: "🎤" },
            ],
            clues: [
              T("Song comes first.", "गाणे सर्वात आधी.", "गाना सबसे पहले।"),
              T("Drums come right after Dance.", "नृत्यानंतर लगेच ढोल.", "नृत्य के तुरंत बाद ढोल।"),
            ],
            answer: [2, 0, 1],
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
            title: gear3 ? T("3-Gear chain", "३ चक्रांची साखळी", "3 गीयर चेन") : T("2-Gear spin", "२ चक्रे फिरवा", "2 गीयर घुमाओ"),
            prompt: T("Spin G1, then pick which way the LAST gear turns!", "G1 फिरवा आणि शेवटचे चक्र कोणत्या दिशेने फिरेल सांगा!", "G1 घुमाओ, फिर आख़िरी गीयर की दिशा बताओ!"),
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
              prompt: T("Tap all 4 players in the exact order!", "४ खेळाडू योग्य क्रमाने टॅप करा!", "4 खिलाड़ी सही क्रम में टैप करो!"),
              why: T("Lock the fixed clue first, then fill the rest!", "आधी पक्की सूचना बसवा, मग बाकी भरा!", "पहले पक्की बात बिठाओ, फिर बाक़ी!"),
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
                  T("Dev is in the middle (slot 2 or 3).", "देव मधोमध (२ किंवा ३).", "देव बीच में (2 या 3)।"),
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
              title: day === 10 ? T("Measure 4 L", "४ लिटर मोजा", "4 L नापो") : T("Measure 2 L", "२ लिटर मोजा", "2 L नापो"),
              prompt: day === 10
                ? T("Get EXACTLY 4 L using the 5 L and 3 L jugs!", "५ व ३ लिटर भांड्याने बरोबर ४ लिटर आणा!", "5 L और 3 L जग से ठीक 4 L लाओ!")
                : T("Get EXACTLY 2 L using the 5 L and 3 L jugs!", "५ व ३ लिटर भांड्याने बरोबर २ लिटर आणा!", "5 L और 3 L जग से ठीक 2 L लाओ!"),
              why: T("Pouring between different sizes reveals hidden amounts!", "वेगळ्या भांड्यात ओतल्यावर अचूक माप मिळते!", "अलग जग में डालने से सही नाप मिलता है!"),
              config: { kind: "jugs", capA: 5, capB: 3, target: day === 10 ? 4 : 2 },
            },
  ];
}

export const days1to10: OneScreenMission[] = Array.from({ length: 10 }, (_, i) => buildDay(i + 1)).flat();
