import { fits, massOf } from "./rules";
import { Reason, type Check } from "./Reason";
import { useLayoutEffect } from "react";
import { useState } from "react";
import { Kit, tile, ScenePhoto } from "./Photo";
const labels = [
  "Add a coin|Fold|Unfold|Start over|In this model, folds help the paper hold more coins. Try both shapes.|Sun|Cover|Wait an hour|Change just one thing. Compare the water left in A and B.|Pack a book, water and lunch. Stay under 2 kg.|Book|Water|Lunch|Toy|Small bottle|Big bottle|Ready to go! Can you pack it another way?|Turn the box|A star and a fish can both be on the same box.|What would you like to find out?|Look in the branches, on the ground and in the sky.|Talk about it or write here|What did you notice?|Try the next one|Save my work|I wonder…|Back|The bridge bent!|Try it|Which shape will hold 4 coins?|Flat|Folded|Shade|Open|What could you change next?|How could you find out?|Different views can both be true.|Can both friends be right?|Yes|No|One sees a star. One sees a fish.|How many coins can you add?",
  "एक नाणे ठेव|घडी घाल|घडी उघड|पुन्हा कर|या प्रयोगात घडीचा कागद जास्त नाणी पेलतो. दोन्ही करून बघ.|ऊन|झाकण ठेव|एक तास थांब|एकच गोष्ट बदल. दोन्ही कपांत किती पाणी उरले ते बघ.|पुस्तक, पाणी आणि डबा भर. वजन 2 किलोपेक्षा कमी हवे.|पुस्तक|पाणी|डबा|खेळणे|लहान बाटली|मोठी बाटली|झाले! अजून एका पद्धतीने भरता येईल का?|खोका फिरव|एकाच खोक्यावर तारा आणि मासा असू शकतात.|तुला काय शोधायचे आहे?|फांद्या, जमीन आणि आकाश बघ.|बोलून सांग किंवा इथे लिही|काय दिसले?|पुढे|जतन कर|माझा प्रश्न…|मागे|कागद वाकला!|करून बघ|4 नाणी कोणता कागद पेलेल?|सपाट|घडीचा|सावली|झाकण काढ|आणखी काय बदलशील?|कसे शोधशील?|दोघांचेही बरोबर असू शकते.|दोघेही बरोबर असू शकतात का?|हो|नाही|एकाला तारा दिसतो. दुसऱ्याला मासा.|किती नाणी ठेवता येतील?",
  "एक सिक्का रखो|तह करो|तह खोलो|फिर से|इस प्रयोग में तह किया कागज़ ज़्यादा सिक्के संभालता है। दोनों आज़माओ।|धूप|ढक्कन लगाओ|एक घंटा रुको|एक चीज़ बदलो। दोनों कप में बचा पानी देखो।|किताब, पानी और खाना रखो। वज़न 2 किलो से कम रखो।|किताब|पानी|खाना|खिलौना|छोटी बोतल|बड़ी बोतल|हो गया! क्या कोई दूसरा तरीका है?|डिब्बा घुमाओ|एक ही डिब्बे पर तारा और मछली हो सकते हैं।|क्या जानना चाहोगे?|टहनियाँ, ज़मीन और आसमान देखो।|बताओ या यहाँ लिखो|क्या देखा?|आगे|सहेजें|मेरा सवाल…|पीछे|पुल झुक गया!|आज़माओ|4 सिक्के कौन संभालेगा?|सपाट|तह किया|छाँव|ढक्कन हटाओ|अब क्या बदलोगे?|कैसे पता लगाओगे?|दोनों सही हो सकते हैं।|क्या दोनों सही हो सकते हैं?|हाँ|नहीं|एक को तारा दिखता है। दूसरे को मछली।|कितने सिक्के रख सकते हो?",
].map((s) => s.split("|"));
export function Hands({
  i,
  l,
  finish,
  record,
}: {
  i: number;
  l: number;
  record: (s: string) => void;
  finish: (s: string) => void;
}) {
  const t = labels[l],
    [n, set] = useState(0),
    [mode, toggle] = useState(false),
    [tries, mark] = useState(0),
    [guess, pick] = useState(""),
    [note, write] = useState(""),
    [ask, question] = useState("");
  const cap = mode ? 6 : 1,
    bent = n > cap,
    k = mode ? 2 : 1;
  const [evidence, prove] = useState("");
  const mass = massOf(n);
  const limit = mode ? 1900 : 2000;
  const checks: Check[] = [
    [
      [
        "The flat paper bent on coin 2. How many did it hold safely?",
        "सपाट कागद दुसऱ्या नाण्याला वाकला. किती नाणी पेलली?",
        "दूसरे सिक्के पर कागज़ मुड़ा। कितने सिक्के संभाले?",
      ][l],
      1,
      [
        "Count only coins before it bent.",
        "वाकण्याआधीची नाणी मोज.",
        "मुड़ने से पहले के सिक्के गिनो।",
      ][l],
    ],
    [
      [
        "How many extra drops stayed in B with a lid?",
        "झाकणाने B मध्ये किती थेंब जास्त राहिले?",
        "ढक्कन से B में कितनी बूँदें अधिक रहीं?",
      ][l],
      3,
      ["Compare 10 with 7.", "10 आणि 7 मधला फरक शोध.", "10 और 7 का अंतर देखो।"][
        l
      ],
    ],
    [
      [
        "How many more grams can you add now?",
        "आता आणखी किती ग्रॅम भरता येतील?",
        "अब और कितने ग्राम रख सकते हो?",
      ][l],
      50,
      [
        "Take the weight away from the limit.",
        "मर्यादेतून वजन वजा कर.",
        "सीमा में से वज़न घटाओ।",
      ][l],
    ],
    [
      [
        "Start at the star. How many quarter turns in one direction bring it back?",
        "ताऱ्यापासून सुरुवात कर. एकाच दिशेने किती पाव वळणांनी तारा परत दिसेल?",
        "तारे से शुरू करो। एक ही दिशा में कितने चौथाई मोड़ के बाद तारा फिर दिखेगा?",
      ][l],
      4,
      [
        "Imagine walking around a square.",
        "चौरसाभोवती फिरून बघ.",
        "एक चौकोर डिब्बे के चारों ओर चलो।",
      ][l],
    ],
    [
      [
        "Which test fits your question? Enter its number.",
        "तुझ्या प्रश्नासाठी कोणती चाचणी योग्य? क्रमांक लिही.",
        "तुम्हारे सवाल के लिए कौन सा परीक्षण सही है? अंक लिखो।",
      ][l],
      tries,
      [
        "Match the test to what you want to find out.",
        "प्रश्नातला विषय शोध.",
        "सवाल का विषय देखो।",
      ][l],
    ],
  ];
  const ready = [
    tries === 3,
    tries === 3 && n > 0,
    mode && fits(n, true),
    tries >= 4,
    n === 7 && guess !== "" && tries > 0,
  ][i];
  const names = [t[10], t[15], t[12], t[13], t[14]];
  const log = [
    t[4],
    [
      "B open 7/10 · B covered 10/10",
      "B उघडा 7/10 · झाकलेला 10/10",
      "B खुला 7/10 · ढका 10/10",
    ][l],
    names.filter((_, j) => n & (1 << j)).join(", ") + " · " + mass + " g",
    t[18],
    guess,
  ][i];
  const detail = [
    guess && (i === 4 ? "Picked question" : "First") + " → " + guess,
    ready
      ? "Observed → " + log
      : i === 2
        ? "Bag → " + mass + " g · " + limit + " g"
        : "Exploring",
    i === 2 && mode && "First bag → " + massOf(7) + " g",
    evidence && "Checked → " + evidence,
    note.trim() && "Reason → " + note.trim().replace(/[\r\n]+/g, " "),
    ask.trim() && "Question → " + ask.trim().replace(/[\r\n]+/g, " "),
  ]
    .filter(Boolean)
    .join("\n");
  useLayoutEffect(() => {
    if (n || tries || mode || guess || note || ask) record(detail);
  }, [detail, record, n, tries, mode, guess, note, ask]);
  return (
    <section>
      <fieldset disabled={!!evidence}>
        {(i === 0 || i === 3) && (
          <>
            <h3>{i ? t[40] : t[29]}</h3>
            {i === 3 && <p>{t[37]}</p>}
            <div className="tools">
              {(i ? [t[38], t[39]] : [t[30], t[31]]).map((s) => (
                <button
                  key={s}
                  aria-pressed={guess === s}
                  disabled={!!guess}
                  onClick={() => pick(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </>
        )}
        <div className="bench">
          {i === 0 && (
            <>
              <svg viewBox="0 0 340 158" aria-hidden="true">
                <path d="M24 148V97H78V148M262 148V97H316V148" fill="#6451bd" />
                <path
                  stroke="#233067"
                  strokeWidth="5"
                  fill="none"
                  d={
                    bent
                      ? "M18 94H78Q170 190 262 94H322"
                      : mode
                        ? "M18 94l19 -9 19 9 19 -9 19 9 19 -9 19 9 19 -9 19 9 19 -9 19 9 19 -9 19 9 19 -9 19 9 19 -9 19 9"
                        : "M18 94H322"
                  }
                />
                {Array.from({ length: n }, (_, j) => (
                  <rect
                    key={j}
                    x="150"
                    y={(bent ? 131 : 80) - j * 10}
                    width="40"
                    height="10"
                    rx="5"
                    fill="#ffc83e"
                    stroke="#9a5915"
                  />
                ))}
              </svg>
              <b aria-live="polite">
                {mode ? t[31] : t[30]} · {n} {bent ? t[27] : ""}
              </b>
              <div className="tools">
                <button
                  disabled={bent || n >= 4 || !guess}
                  onClick={() => {
                    set(n + 1);
                    if (n + 1 > cap || n + 1 === 4) mark(tries | k);
                  }}
                >
                  {t[0]}
                </button>
                <button
                  disabled={!guess}
                  onClick={() => {
                    toggle(!mode);
                    set(0);
                  }}
                >
                  {mode ? t[2] : t[1]}
                </button>
              </div>
              {guess && !ready && (
                <p>
                  {tries & k
                    ? (mode ? t[2] : t[1]) + " → " + (mode ? t[30] : t[31])
                    : t[41]}
                </p>
              )}
            </>
          )}
          {i === 1 && (
            <>
              <p>{t[8]}</p>
              <p>
                {
                  [
                    "Try B open and covered. Wait each time.",
                    "B उघडा आणि झाकून पाहा. दोन्ही वेळा थांब.",
                    "B खुला और ढककर देखो। दोनों बार रुको।",
                  ][l]
                }
              </p>
              {tries > 0 && (
                <b>
                  {tries & 1 ? t[33] + " 7/10 " : ""}
                  {tries & 2 ? t[6] + " 10/10" : ""}
                </b>
              )}
              <div className="cxCups">
                <div>
                  <div style={tile(6, "kit")} />A · {n ? 7 : 10}/10
                  <progress max={10} value={n ? 7 : 10} />
                </div>
                <button
                  aria-label={mode ? t[33] : t[6]}
                  aria-pressed={mode}
                  onClick={() => {
                    toggle(!mode);
                    set(0);
                  }}
                >
                  <div style={tile(mode ? 7 : 6, "kit")} />B ·{" "}
                  {mode || !n ? 10 : 7}/10
                  <progress max={10} value={mode || !n ? 10 : 7} />
                </button>
              </div>
              <small>
                {
                  [
                    "Model · Tap glass B to change the lid.",
                    "नमुना · झाकण बदलण्यासाठी B वर स्पर्श कर.",
                    "मॉडल · ढक्कन बदलने के लिए B को छुओ।",
                  ][l]
                }
              </small>
              <div className="tools">
                <button
                  onClick={() => {
                    toggle(!mode);
                    set(0);
                  }}
                >
                  B · {mode ? t[33] : t[6]}
                </button>
                <button
                  onClick={() => {
                    set(1);
                    mark(tries | k);
                  }}
                  disabled={!!n}
                >
                  {t[7]}
                </button>
              </div>
            </>
          )}
          {i === 2 && (
            <>
              <h3>
                {mode
                  ? [
                      "You can refill at school. Add the toy. Keep the book, lunch and one bottle. Limit 1,900 g.",
                      "शाळेत पाणी मिळेल. खेळणे, पुस्तक, डबा आणि एक बाटली घे. मर्यादा 1900 ग्रॅम.",
                      "स्कूल में पानी मिलेगा। खिलौना, किताब, खाना और एक बोतल रखो। सीमा 1900 ग्राम।",
                    ][l]
                  : [
                      "No refill today. Pack the book, lunch, enough water (≥ 600 g) and the toy if it fits. Limit 2,000 g.",
                      "आज पाणी मिळणार नाही. पुस्तक, डबा, पुरेसे पाणी (≥ 600 ग्रॅम) आणि बसल्यास खेळणे घे. मर्यादा 2000 ग्रॅम.",
                      "आज पानी नहीं मिलेगा। किताब, खाना, पूरा पानी (≥ 600 ग्राम) और जगह हो तो खिलौना रखो। सीमा 2000 ग्राम।",
                    ][l]}
              </h3>
              {!mode && fits(n, false) && (
                <button className="primary" onClick={() => toggle(true)}>
                  {["Plans changed →", "बेत बदलला →", "योजना बदली →"][l]}
                </button>
              )}
              <Kit names={names} n={n} set={set} />
              <p aria-live="polite">
                {mass} g / {limit} g
              </p>
              <progress max={limit} value={mass} />
              {mass > limit && (
                <p>
                  {
                    [
                      "Too heavy. What could you leave behind?",
                      "खूप जड आहे. काय काढशील?",
                      "बहुत भारी है। क्या निकालोगे?",
                    ][l]
                  }
                </p>
              )}
              {ready && <b>{t[16]}</b>}
            </>
          )}
          {i === 3 && (
            <>
              <div
                className="turnbox"
                style={{
                  transform:
                    "rotateX(-13deg) rotateY(" + -90 * tries + "deg)",
                }}
              >
                <div>★</div>
                <div>🐟</div>
              </div>
              <button
                disabled={!guess || tries >= 4}
                onClick={() => {
                  toggle(!mode);
                  mark(tries + 1);
                }}
              >
                {t[17]} ({Math.min(tries, 4)}/4)
              </button>
              {tries > 0 && (
                <p>
                  {tries >= 4
                    ? t[18]
                    : [
                        "Turn again to watch the star return around the box.",
                        "तारा परत दिसण्यासाठी आणखी फिरव.",
                        "तारा फिर से देखने के लिए और घुमाओ।",
                      ][l]}
                </p>
              )}
            </>
          )}
          {i === 4 && (
            <>
              <h3>{t[19]}</h3>
              <p>
                {
                  [
                    "Tap each spot. Then choose a question.",
                    "तिन्ही चित्रांना स्पर्श कर. एक प्रश्न निवड.",
                    "तीनों चित्र छुओ। एक सवाल चुनो।",
                  ][l]
                }
              </p>
              <div className="grove fieldTree">
                <ScenePhoto day={1} index={4} />
                {["1", "2", "3"].map((s, j) => (
                  <button
                    key={j}
                    disabled={!!(n & (1 << j))}
                    aria-pressed={!!(n & (1 << j))}
                    onClick={() => set(n | (1 << j))}
                  >
                    {n & (1 << j) ? "✓" : s}
                  </button>
                ))}
              </div>
              {[
                "A nest between branches|फांद्यांमध्ये घरटे|टहनियों में घोंसला",
                "Ants near the roots|मुळांजवळ मुंग्या|जड़ों के पास चींटियाँ",
                "A falling leaf|गळणारे पान|गिरता पत्ता",
              ].map((x, j) =>
                n & (1 << j) ? (
                  <p key={j}>
                    {j + 1} · {x.split("|")[l]}
                  </p>
                ) : null,
              )}
            </>
          )}
        </div>
        {i === 4 && n === 7 && (
          <div className="proofCards">
            {[
              [
                "How does a nest stay up?",
                "Where do ants go when it rains?",
                "What makes a leaf fall?",
                "Which tree is the prettiest?",
              ],
              [
                "घरटे खाली का पडत नाही?",
                "पावसात मुंग्या कुठे जातात?",
                "पान का पडते?",
                "कोणते झाड सर्वात सुंदर आहे?",
              ],
              [
                "घोंसला क्यों नहीं गिरता?",
                "बारिश में चींटियाँ कहाँ जाती हैं?",
                "पत्ता क्यों गिरता है?",
                "सबसे सुंदर पेड़ कौन सा है?",
              ],
            ][l].map((x, j) => (
              <button
                key={x}
                aria-pressed={guess === x}
                onClick={() => {
                  pick(x);
                  mark(j === 3 ? 0 : [2, 3, 1][j]);
                }}
              >
                {x}
              </button>
            ))}
            {guess && tries === 0 && (
              <p role="alert">
                {
                  [
                    "“Prettiest” is an opinion, not a test. Pick a question you could investigate with observations.",
                    "“सुंदर” हे मत आहे, चाचणी नाही. निरीक्षणाने तपासता येईल असा प्रश्न निवड.",
                    "“सुंदर” एक राय है, परीक्षण नहीं। ऐसा सवाल चुनो जिसे देखकर जाँच सको।",
                  ][l]
                }
              </p>
            )}
            {guess && tries > 0 && (
              <p>
                {
                  [
                    "1. Compare leaves on windy and still days. 2. Watch how twigs rest on branches. 3. Watch an ant trail before and during rain.",
                    "1. वारा असताना व नसताना पाने पाहा. 2. फांद्यांवर काड्या कशा अडकतात ते पाहा. 3. पावसाआधी आणि पावसात मुंग्यांची रांग पाहा.",
                    "1. हवा में और बिना हवा के पत्ते देखो। 2. टहनियों पर तिनके कैसे टिकते हैं देखो। 3. बारिश से पहले और बारिश में चींटियों की कतार देखो।",
                  ][l]
                }
              </p>
            )}
          </div>
        )}
      </fieldset>
      {ready && !evidence && (
        <Reason key={i + "-" + guess} l={l} test={checks[i]} pass={prove} />
      )}
      {ready && evidence && (
        <>
          <button className="primary" onClick={() => finish(detail)}>
            {["See what I found", "मला काय कळले?", "मुझे क्या पता चला?"][l]} →
          </button>
          <details>
            <summary>
              {
                [
                  "Add a note or question (optional)",
                  "नोंद किंवा प्रश्न लिहा (ऐच्छिक)",
                  "नोट या सवाल लिखें (वैकल्पिक)",
                ][l]
              }
            </summary>
            {i < 4 && (
              <>
                <p>{i === 0 ? t[4] : t[22]}</p>
                <textarea
                  maxLength={110}
                  placeholder={t[21]}
                  aria-label={t[22]}
                  value={note}
                  onChange={(e) => write(e.target.value)}
                />
              </>
            )}
            <label>
              {i === 4 ? t[25] : t[34]}
              <textarea
                maxLength={100}
                placeholder={t[21]}
                value={ask}
                onChange={(e) => question(e.target.value)}
              />
            </label>
            {i === 4 && <p>{t[35]}</p>}
          </details>
        </>
      )}
    </section>
  );
}
