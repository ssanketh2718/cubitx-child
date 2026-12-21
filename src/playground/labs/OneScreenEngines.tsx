import { useState, useEffect } from "react";
import type { Lang, OneScreenConfig, TriText } from "./oneScreenTypes";

const t = (x: TriText, lang: Lang) => x[lang];

const L = {
  check: { en: "Check", mr: "तपासा", hi: "जाँचो" },
  clear: { en: "Clear", mr: "पुसा", hi: "साफ़ करो" },
  tryAgain: { en: "Look closer — try again!", mr: "नीट पहा — पुन्हा प्रयत्न करा!", hi: "ध्यान से देखो — फिर कोशिश करो!" },
  good: { en: "Nice! You got it.", mr: "छान! बरोबर आहे.", hi: "बढ़िया! बिल्कुल सही।" },
  leftOver: { en: "left over!", mr: "शिल्लक!", hi: "बचे!" },
  equalRows: { en: "No leftovers — equal!", mr: "शिल्लक नाही — समान!", hi: "कुछ नहीं बचा — बराबर!" },
  noneFit: { en: "No equal rows fit", mr: "समान ओळी बसत नाहीत", hi: "बराबर कतार नहीं बनती" },
  noFitRight: { en: "Exact! This number cannot split evenly.", mr: "बरोबर! ही संख्या समान वाटता येत नाही.", hi: "सही! यह संख्या बराबर नहीं बँटती।" },
  checkRest: { en: "Check all sizes first!", mr: "आधी सर्व आकार तपासा!", hi: "पहले सारे आकार जाँचो!" },
  sameNow: { en: "All match! Only the right thing differs.", mr: "सर्व जुळते! योग्य गोष्ट वेगळी आहे.", hi: "सब बराबर! सही चीज़ अलग है।" },
  tooMany: { en: "More than one thing is different — make the others match!", mr: "एकापेक्षा जास्त फरक आहेत — बाकी समान करा!", hi: "एक से ज़्यादा फ़र्क़ हैं — बाक़ी बराबर करो!" },
  noDiff: { en: "Both look identical — change just one!", mr: "दोन्ही सारखेच आहेत — एक बदला!", hi: "दोनों एक जैसे हैं — एक बदलो!" },
  rotate: { en: "Turn box", mr: "खोका फिरवा", hi: "डिब्बा घुमाओ" },
  seenBy: { en: "Who sees this face?", mr: "ही बाजू कोणाला दिसते?", hi: "यह हिस्सा किसे दिखता है?" },
  bothSee: { en: "Both friends", mr: "दोघे मित्र", hi: "दोनों दोस्त" },
  flat: { en: "Flat", mr: "सपाट", hi: "सीधा" },
  vfold: { en: "V-Fold", mr: "V-घडी", hi: "V-मोड़" },
  accord: { en: "Zigzag", mr: "झिगझॅग", hi: "ज़िगज़ैग" },
  dropCoin: { en: "Drop ₹5", mr: "₹५ टाका", hi: "₹5 रखो" },
  snapped: { en: "Oops, snapped! Try a stronger fold.", mr: "पडला! मजबूत घडी करा.", hi: "टूट गया! मज़बूत मोड़ बनाओ।" },
  fill: { en: "Fill", mr: "भरा", hi: "भरो" },
  empty: { en: "Empty", mr: "रिकामे", hi: "खाली" },
  lidOn: { en: "Lid: ON", mr: "झाकण: बंद", hi: "ढक्कन: बंद" },
  lidOff: { en: "Lid: OFF", mr: "झाकण: उघडे", hi: "ढक्कन: खुला" },
  spin: { en: "Spin G1 ↻", mr: "G1 फिरवा ↻", hi: "G1 घुमाओ ↻" },
  cw: { en: "Clockwise ↻", mr: "उजवीकडे ↻", hi: "सीधा ↻" },
  ccw: { en: "Anti-clockwise ↺", mr: "डावीकडे ↺", hi: "उल्टा ↺" },
  series: { en: "Series", mr: "सरळ (Series)", hi: "सीरीज़" },
  parallel: { en: "Parallel", mr: "समांतर (Parallel)", hi: "पैरेलल" },
  removeB1: { en: "Remove B1", mr: "B1 काढा", hi: "B1 निकालो" },
  putB1: { en: "Put B1 back", mr: "B1 लावा", hi: "B1 लगाओ" },
  startClock: { en: "Start clock ▶", mr: "वेळ सुरू ▶", hi: "घड़ी चलाओ ▶" },
  runTest: { en: "Run Test ▶", mr: "चाचणी करा ▶", hi: "टेस्ट चलाओ ▶" },
  tooHeavy: { en: "Too heavy!", mr: "जास्त वजन!", hi: "ज़्यादा वज़न!" },
  pickNeed: { en: "Remember to pack the marked items!", mr: "खूण केलेल्या वस्तू घ्या!", hi: "निशान वाली चीज़ें रखो!" },
  oneBottle: { en: "Pick only ONE bottle.", mr: "फक्त एकच बाटली घ्या.", hi: "सिर्फ़ एक बोतल चुनो।" },
  visitStar: { en: "Go through ★ first!", mr: "आधी ★ वरून जा!", hi: "पहले ★ से जाओ!" },
  shorter: { en: "You can reach in fewer steps!", mr: "कमी पावलांत पोहोचता येईल!", hi: "कम कदमों में पहुँचो!" },
  keepChecking: { en: "That one looks OK — keep tapping!", mr: "हे ठीक आहे — पुढचे तपासा!", hi: "यह ठीक है — आगे टैप करो!" },
  tapOrder: { en: "Tap cards in order:", mr: "क्रमाने टॅप करा:", hi: "क्रम में टैप करो:" },
};

/* ---------- 1. SHADOW MATCH ---------- */
function drawShape(shape: string, fill: string, mode: "normal" | "flip" | "tall" | "missing" = "normal") {
  const tr =
    mode === "flip"
      ? "translate(100,0) scale(-1,1)"
      : mode === "tall"
        ? "translate(0,-12) scale(1,1.25)"
        : undefined;
  const g = (nodes: React.ReactNode) => <g transform={tr} fill={fill}>{nodes}</g>;
  switch (shape) {
    case "umbrella":
      return g(<><path d="M18 52 Q50 8 82 52 Z" /><rect x="47" y="50" width="6" height="32" rx="3" />{mode !== "missing" && <path d="M47 80 Q58 92 66 80" fill="none" stroke={fill} strokeWidth="6" strokeLinecap="round" />}</>);
    case "cup":
    case "mug":
      return g(<><rect x="24" y="28" width="44" height="50" rx="8" />{mode !== "missing" && <path d="M68 38 Q86 50 68 66" fill="none" stroke={fill} strokeWidth="8" strokeLinecap="round" />}</>);
    case "kite":
      return g(<><polygon points="50,12 80,44 50,76 20,44" />{mode !== "missing" && <path d="M50 76 Q64 86 42 94" fill="none" stroke={fill} strokeWidth="5" />}</>);
    case "house":
      return g(<><polygon points="16,46 50,16 84,46" /><rect x="24" y="44" width="52" height="38" rx="4" />{mode !== "missing" && <rect x="64" y="18" width="10" height="20" />}</>);
    case "boat":
      return g(<><path d="M14 64 H86 L74 84 H26 Z" /><rect x="46" y="20" width="6" height="44" />{mode !== "missing" && <polygon points="52,22 80,54 52,54" />}</>);
    case "rocket":
      return g(<><path d="M50 12 Q68 34 66 72 H34 Q32 34 50 12 Z" />{mode !== "missing" && <polygon points="66,56 82,74 66,72" />}<polygon points="34,56 18,74 34,72" /></>);
    case "bell":
      return g(<><path d="M26 70 Q28 24 50 20 Q72 24 74 70 Z" /><rect x="18" y="68" width="64" height="10" rx="5" />{mode !== "missing" && <circle cx="50" cy="84" r="9" />}</>);
    case "chair":
      return g(<><rect x="24" y="16" width="12" height="68" rx="4" /><rect x="24" y="48" width="52" height="12" rx="4" />{mode !== "missing" && <rect x="64" y="48" width="12" height="36" rx="4" />}</>);
    default: // tree
      return g(<><rect x="44" y="56" width="12" height="28" rx="3" /><circle cx="50" cy="38" r="24" />{mode !== "missing" && <circle cx="70" cy="46" r="14" />}</>);
  }
}

function ShadowMatch({ cfg, lang, onSolve }: { cfg: Extract<OneScreenConfig, { kind: "shadowMatch" }>; lang: Lang; onSolve: () => void }) {
  const [wrong, setWrong] = useState<number | null>(null);
  const [hit, setHit] = useState(false);
  const pick = (i: number) => {
    if (i === cfg.correctIdx) {
      setWrong(null);
      setHit(true);
      onSolve();
    } else setWrong(i);
  };
  return (
    <div className="osStage">
      <div className="osHeroObj">
        <svg viewBox="0 0 100 100" width="96" height="96">{drawShape(cfg.shape, "#4f46e5", "normal")}</svg>
      </div>
      <div className="osTriRow">
        {[0, 1, 2].map((i) => {
          const isOk = i === cfg.correctIdx;
          const m = isOk ? "normal" : i === (cfg.correctIdx + 1) % 3 ? cfg.twist : cfg.twist === "missing" ? "flip" : "missing";
          return (
            <button
              key={i}
              type="button"
              className={`osShadowBtn ${hit && isOk ? "good" : wrong === i ? "bad" : ""}`}
              onClick={() => pick(i)}
            >
              <svg viewBox="0 0 100 100" width="76" height="76">{drawShape(cfg.shape, "#1e293b", m)}</svg>
            </button>
          );
        })}
      </div>
      {wrong !== null && <div className="osPill bad">{t(L.tryAgain, lang)}</div>}
    </div>
  );
}

/* ---------- 2. SHARE EQUAL (Mango / Laddoo Rows) ---------- */
function ShareEqual({ cfg, lang, onSolve }: { cfg: Extract<OneScreenConfig, { kind: "shareEqual" }>; lang: Lang; onSolve: () => void }) {
  const [cols, setCols] = useState<number>(0);
  const [tried, setTried] = useState<number[]>([]);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const hasFit = cfg.options.some((n) => cfg.total % n === 0);

  const choose = (n: number) => {
    setCols(n);
    const nextTried = tried.includes(n) ? tried : [...tried, n];
    setTried(nextTried);
    const left = cfg.total % n;
    if (left === 0) {
      setMsg({ ok: true, text: `${cfg.total / n} × ${n} = ${cfg.total} · ${t(L.equalRows, lang)}` });
      onSolve();
    } else {
      setMsg({ ok: false, text: `${left} ${t(L.leftOver, lang)}` });
    }
  };

  const sayNone = () => {
    if (hasFit) {
      setMsg({ ok: false, text: t(L.tryAgain, lang) });
    } else if (cfg.options.some((n) => !tried.includes(n))) {
      setMsg({ ok: false, text: t(L.checkRest, lang) });
    } else {
      setMsg({ ok: true, text: t(L.noFitRight, lang) });
      onSolve();
    }
  };

  const showCols = cols || Math.min(5, Math.ceil(Math.sqrt(cfg.total)));
  return (
    <div className="osStage">
      <div className="osFruitBox" style={{ gridTemplateColumns: `repeat(${showCols}, minmax(0, 1fr))` }}>
        {Array.from({ length: cfg.total }, (_, i) => {
          const isLeftover = cols > 0 && cfg.total % cols !== 0 && i >= cfg.total - (cfg.total % cols);
          return (
            <span key={i} className={isLeftover ? "leftover" : ""}>
              {cfg.emoji}
            </span>
          );
        })}
      </div>
      <div className="osBtnRow">
        {cfg.options.map((n) => (
          <button key={n} type="button" aria-pressed={cols === n} onClick={() => choose(n)}>
            {n}
          </button>
        ))}
        {cfg.allowNone && (
          <button type="button" className="alt" onClick={sayNone}>
            {t(L.noneFit, lang)}
          </button>
        )}
      </div>
      {msg && <div className={`osPill ${msg.ok ? "good" : "bad"}`}>{msg.text}</div>}
    </div>
  );
}

/* ---------- 3. SPOT DIFF / FIX / BUILD FAIR TEST ---------- */
function SpotDiff({ cfg, lang, onSolve }: { cfg: Extract<OneScreenConfig, { kind: "spotDiff" }>; lang: Lang; onSolve: () => void }) {
  const [l, setL] = useState<[number, number, number]>(cfg.left);
  const [r, setR] = useState<[number, number, number]>(cfg.right);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const flip = (side: "L" | "R", i: 0 | 1 | 2) => {
    setMsg(null);
    if (side === "L") {
      const next: [number, number, number] = [...l];
      next[i] = 1 - next[i];
      setL(next);
    } else {
      const next: [number, number, number] = [...r];
      next[i] = 1 - next[i];
      setR(next);
    }
  };

  const tapSpot = (i: number) => {
    if (l[i] !== r[i]) {
      setMsg({ ok: true, text: t(L.good, lang) });
      onSolve();
    } else {
      setMsg({ ok: false, text: t(L.tryAgain, lang) });
    }
  };

  const checkFair = () => {
    const diffs = [l[0] !== r[0], l[1] !== r[1], l[2] !== r[2]];
    const cnt = diffs.filter(Boolean).length;
    if (cnt === 0) setMsg({ ok: false, text: t(L.noDiff, lang) });
    else if (cnt === 1 && diffs[cfg.targetIdx]) {
      setMsg({ ok: true, text: t(L.sameNow, lang) });
      onSolve();
    } else setMsg({ ok: false, text: t(L.tooMany, lang) });
  };

  return (
    <div className="osStage">
      {cfg.mode === "tap" ? (
        <div className="osPair">
          <div className="osCard">
            <strong>A</strong>
            {([0, 1, 2] as const).map((i) => (
              <button key={i} type="button" onClick={() => tapSpot(i)}>
                <span>{t(cfg.labels[i], lang)}</span>
                <b>{t(cfg.vals[i][l[i]], lang)}</b>
              </button>
            ))}
          </div>
          <div className="osCard">
            <strong>B</strong>
            {([0, 1, 2] as const).map((i) => (
              <button key={i} type="button" onClick={() => tapSpot(i)}>
                <span>{t(cfg.labels[i], lang)}</span>
                <b>{t(cfg.vals[i][r[i]], lang)}</b>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="osPair">
            {(["L", "R"] as const).map((side) => {
              const vals = side === "L" ? l : r;
              return (
                <div className="osCard" key={side}>
                  <strong>{side === "L" ? "A" : "B"}</strong>
                  {([0, 1, 2] as const).map((i) => (
                    <button key={i} type="button" aria-pressed={vals[i] === 1} onClick={() => flip(side, i)}>
                      <span>{t(cfg.labels[i], lang)}</span>
                      <b>{t(cfg.vals[i][vals[i]], lang)}</b>
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
          <div className="osBtnRow">
            <button type="button" className="go" onClick={checkFair}>{t(L.runTest, lang)}</button>
          </div>
        </>
      )}
      {msg && <div className={`osPill ${msg.ok ? "good" : "bad"}`}>{msg.text}</div>}
    </div>
  );
}

/* ---------- 4. ROAD TILE PATH ---------- */
function RoadTile({ cfg, lang, onSolve }: { cfg: Extract<OneScreenConfig, { kind: "roadTile" }>; lang: Lang; onSolve: () => void }) {
  const [seq, setSeq] = useState<number[]>([cfg.start]);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const last = seq.at(-1)!;
  const adj = (a: number, b: number) =>
    Math.abs((a % cfg.size) - (b % cfg.size)) + Math.abs(Math.floor(a / cfg.size) - Math.floor(b / cfg.size)) === 1;

  const tap = (idx: number) => {
    setMsg(null);
    if (cfg.blocked.includes(idx)) return;
    if (seq.length > 1 && idx === seq.at(-2)) {
      setSeq(seq.slice(0, -1));
      return;
    }
    if (!adj(last, idx) || seq.includes(idx)) return;
    const next = [...seq, idx];
    setSeq(next);
    if (idx === cfg.end) {
      if (cfg.stop !== undefined && !next.includes(cfg.stop)) {
        setMsg({ ok: false, text: t(L.visitStar, lang) });
      } else if (next.length - 1 > cfg.maxSteps) {
        setMsg({ ok: false, text: t(L.shorter, lang) });
      } else {
        setMsg({ ok: true, text: t(L.good, lang) });
        onSolve();
      }
    }
  };

  return (
    <div className="osStage">
      <div className="osRoad" style={{ gridTemplateColumns: `repeat(${cfg.size}, minmax(0, 1fr))` }}>
        {Array.from({ length: cfg.size * cfg.size }, (_, i) => {
          const isBlock = cfg.blocked.includes(i);
          const isIn = seq.includes(i);
          const isLast = i === last;
          return (
            <button
              key={i}
              type="button"
              disabled={isBlock}
              className={`${isBlock ? "block" : ""} ${isIn ? "in" : ""} ${isLast ? "head" : ""}`}
              onClick={() => tap(i)}
            >
              {isLast ? cfg.vehicle : i === cfg.end ? "🏁" : i === cfg.stop ? "★" : isBlock ? "🚧" : isIn ? "•" : ""}
            </button>
          );
        })}
      </div>
      <div className="osBtnRow">
        <button type="button" onClick={() => { setSeq([cfg.start]); setMsg(null); }}>{t(L.clear, lang)}</button>
        <span className="osCount">{seq.length - 1} / {cfg.maxSteps}</span>
      </div>
      {msg && <div className={`osPill ${msg.ok ? "good" : "bad"}`}>{msg.text}</div>}
    </div>
  );
}

/* ---------- 5. PERSPECTIVE BOX (Who is right?) ---------- */
function ViewBox({ cfg, lang, onSolve }: { cfg: Extract<OneScreenConfig, { kind: "viewBox" }>; lang: Lang; onSolve: () => void }) {
  const [rot, setRot] = useState(0); // 0 = left color, 1 = both, 2 = right color, 3 = both
  const [wrong, setWrong] = useState(false);
  const current = rot % 4 === 0 ? "left" : rot % 4 === 2 ? "right" : "both";
  const answer = (who: "left" | "right" | "both") => {
    if (who === cfg.targetView) {
      setWrong(false);
      onSolve();
    } else setWrong(true);
  };
  return (
    <div className="osStage">
      <svg viewBox="0 0 360 120" role="img" aria-label="Painted box view">
        <rect width="360" height="120" rx="14" fill="#f1f5f9" />
        <text x="38" y="66" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="800">{t(cfg.leftName, lang)}</text>
        <text x="322" y="66" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="800">{t(cfg.rightName, lang)}</text>
        {/* Box rotated */}
        {current === "left" ? (
          <rect x="135" y="25" width="90" height="70" rx="12" fill={cfg.leftColor} stroke="#1e293b" strokeWidth="3" />
        ) : current === "right" ? (
          <rect x="135" y="25" width="90" height="70" rx="12" fill={cfg.rightColor} stroke="#1e293b" strokeWidth="3" />
        ) : (
          <g>
            <rect x="125" y="25" width="55" height="70" rx="6" fill={cfg.leftColor} stroke="#1e293b" strokeWidth="3" />
            <rect x="180" y="25" width="55" height="70" rx="6" fill={cfg.rightColor} stroke="#1e293b" strokeWidth="3" />
          </g>
        )}
      </svg>
      <div className="osBtnRow">
        <button type="button" onClick={() => setRot((x) => x + 1)}>↻ {t(L.rotate, lang)}</button>
      </div>
      <div className="osSmallPrompt">{t(L.seenBy, lang)}</div>
      <div className="osBtnRow">
        <button type="button" onClick={() => answer("left")}>{t(cfg.leftName, lang)}</button>
        <button type="button" onClick={() => answer("right")}>{t(cfg.rightName, lang)}</button>
        <button type="button" onClick={() => answer("both")}>{t(L.bothSee, lang)}</button>
      </div>
      {wrong && <div className="osPill bad">{t(L.tryAgain, lang)}</div>}
    </div>
  );
}

/* ---------- 6. MINI BALANCE ---------- */
function MiniBalance({ cfg, onSolve }: { cfg: Extract<OneScreenConfig, { kind: "miniBalance" }>; onSolve: () => void }) {
  const [rw, setRw] = useState(cfg.optionsW[0]);
  const [rd, setRd] = useState(cfg.allowMoveDist ? 1 : cfg.leftD);
  const diff = rw * rd - cfg.leftW * cfg.leftD;
  const angle = Math.max(-18, Math.min(18, diff * 3.2));
  const ok = diff === 0;
  useEffect(() => {
    if (ok) onSolve();
  }, [ok, onSolve]);

  return (
    <div className="osStage">
      <svg viewBox="0 0 420 148" role="img" aria-label="Balance beam">
        <rect width="420" height="148" rx="14" fill="#f8fafc" />
        <polygon points="210,88 188,132 232,132" fill="#334155" />
        <g transform={`translate(210, 88) rotate(${angle})`} style={{ transition: "transform 0.28s cubic-bezier(.34,1.56,.64,1)" }}>
          <rect x="-170" y="-5" width="340" height="10" rx="5" fill={ok ? "#10b981" : "#4f46e5"} />
          {[-4, -3, -2, -1, 1, 2, 3, 4].map((s) => (
            <circle key={s} cx={s * 38} cy="0" r="3" fill="#fff" />
          ))}
          <g transform={`translate(${-cfg.leftD * 38}, -30)`}>
            <rect x="-24" y="0" width="48" height="26" rx="8" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
            <text x="0" y="18" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="900">{cfg.leftW} kg</text>
          </g>
          <g transform={`translate(${rd * 38}, -30)`}>
            <rect x="-24" y="0" width="48" height="26" rx="8" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2" />
            <text x="0" y="18" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="900">{rw} kg</text>
          </g>
        </g>
      </svg>
      <div className="osBtnRow">
        {cfg.optionsW.map((w) => (
          <button key={w} type="button" aria-pressed={rw === w} onClick={() => setRw(w)}>{w} kg</button>
        ))}
        {cfg.allowMoveDist && [1, 2, 3, 4].map((d) => (
          <button key={d} type="button" className="alt" aria-pressed={rd === d} onClick={() => setRd(d)}>@{d}</button>
        ))}
      </div>
    </div>
  );
}

/* ---------- 7. TAP TRAP (Diary / Survey / Bus / AI Bill) ---------- */
function TapTrap({ cfg, lang, onSolve }: { cfg: Extract<OneScreenConfig, { kind: "tapTrap" }>; lang: Lang; onSolve: () => void }) {
  const [open, setOpen] = useState<number[]>([]);
  const [caught, setCaught] = useState(false);
  const tap = (i: number) => {
    if (!open.includes(i)) setOpen([...open, i]);
    if (cfg.cards[i].catch) {
      setCaught(true);
      onSolve();
    }
  };
  return (
    <div className="osStage">
      <div className="osClaimBox">“{t(cfg.claim, lang)}”</div>
      <div className="osTrapGrid">
        {cfg.cards.map((c, i) => {
          const isOpen = open.includes(i);
          return (
            <button key={i} type="button" className={isOpen ? (c.catch ? "catch" : "ok") : ""} onClick={() => tap(i)}>
              <span>{t(c.top, lang)}</span>
              <b>{isOpen ? t(c.reveal, lang) : "?"}</b>
            </button>
          );
        })}
      </div>
      {caught ? (
        <div className="osPill good">{t(cfg.note, lang)}</div>
      ) : open.length > 0 ? (
        <div className="osPill">{t(L.keepChecking, lang)}</div>
      ) : null}
    </div>
  );
}

/* ---------- 8. BAG LITE (Weight constraints) ---------- */
function BagLite({ cfg, lang, onSolve }: { cfg: Extract<OneScreenConfig, { kind: "bagLite" }>; lang: Lang; onSolve: () => void }) {
  const [sel, setSel] = useState<number[]>([]);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const mass = sel.reduce((s, i) => s + cfg.items[i].w, 0);
  const toggle = (i: number) => {
    setMsg(null);
    setSel((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  };
  const check = () => {
    if (cfg.swapPair && sel.includes(cfg.swapPair[0]) && sel.includes(cfg.swapPair[1])) {
      setMsg({ ok: false, text: t(L.oneBottle, lang) });
    } else if (cfg.must.some((m) => !sel.includes(m))) {
      setMsg({ ok: false, text: t(L.pickNeed, lang) });
    } else if (cfg.swapPair && !sel.includes(cfg.swapPair[0]) && !sel.includes(cfg.swapPair[1])) {
      setMsg({ ok: false, text: t(L.pickNeed, lang) });
    } else if (mass > cfg.limit) {
      setMsg({ ok: false, text: `${t(L.tooHeavy, lang)} (${mass} / ${cfg.limit} g)` });
    } else {
      setMsg({ ok: true, text: `${mass} / ${cfg.limit} g ✓` });
      onSolve();
    }
  };
  return (
    <div className="osStage">
      <div className="osBarWrap">
        <div className="osBarTrack">
          <div className="osBarFill" style={{ width: `${Math.min(100, (mass / cfg.limit) * 100)}%`, background: mass > cfg.limit ? "#dc2626" : "#0e9f6e" }} />
        </div>
        <b>{mass} / {cfg.limit} g</b>
      </div>
      <div className="osTrapGrid">
        {cfg.items.map((item, i) => (
          <button key={i} type="button" aria-pressed={sel.includes(i)} onClick={() => toggle(i)}>
            <span style={{ fontSize: 22 }}>{item.emoji}</span>
            <span>{t(item.name, lang)}{cfg.must.includes(i) ? " ★" : ""}</span>
            <b>{item.w} g</b>
          </button>
        ))}
      </div>
      <div className="osBtnRow">
        <button type="button" className="go" onClick={check}>{t(L.check, lang)}</button>
      </div>
      {msg && <div className={`osPill ${msg.ok ? "good" : "bad"}`}>{msg.text}</div>}
    </div>
  );
}

/* ---------- 9. BRIDGE ---------- */
function BridgeLite({ cfg, lang, onSolve }: { cfg: Extract<OneScreenConfig, { kind: "bridge" }>; lang: Lang; onSolve: () => void }) {
  const [fold, setFold] = useState<"flat" | "v" | "accord">("flat");
  const [coins, setCoins] = useState(0);
  const [snapped, setSnapped] = useState(false);
  const cap = fold === "flat" ? cfg.maxFlat : fold === "v" ? cfg.maxV : cfg.maxAccord;
  const sag = snapped ? 48 : Math.min(28, (coins / Math.max(1, cap)) * 20);
  const drop = () => {
    if (snapped) return;
    const n = coins + 1;
    setCoins(n);
    if (n > cap) setSnapped(true);
    else if (n >= cfg.targetCoins) onSolve();
  };
  return (
    <div className="osStage">
      <svg viewBox="0 0 420 140">
        <rect width="420" height="140" rx="14" fill="#eef4ff" />
        <rect x="24" y="76" width="46" height="50" rx="6" fill="#92400e" />
        <rect x="350" y="76" width="46" height="50" rx="6" fill="#92400e" />
        <path d={`M 64 76 Q 210 ${76 + sag} 356 76`} fill="none" stroke={snapped ? "#dc2626" : fold === "accord" ? "#0e9f6e" : fold === "v" ? "#4f46e5" : "#64748b"} strokeWidth={fold === "accord" ? 9 : fold === "v" ? 6 : 4} strokeLinecap="round" strokeDasharray={fold === "accord" ? "9 4" : undefined} />
        {Array.from({ length: Math.min(coins, 8) }, (_, i) => (
          <circle key={i} cx={125 + i * 24} cy={snapped ? 116 : 64 + sag * 0.5} r="10" fill="#facc15" stroke="#a16207" strokeWidth="2" />
        ))}
        <text x="210" y="24" textAnchor="middle" fill="#1e293b" fontSize="13" fontWeight="900">{coins} / {cfg.targetCoins} × ₹5</text>
      </svg>
      <div className="osBtnRow">
        {(["flat", "v", "accord"] as const).map((f) => (
          <button key={f} type="button" aria-pressed={fold === f} onClick={() => { setFold(f); setCoins(0); setSnapped(false); }}>
            {t(f === "flat" ? L.flat : f === "v" ? L.vfold : L.accord, lang)}
          </button>
        ))}
        <button type="button" className="go" disabled={snapped} onClick={drop}>{t(L.dropCoin, lang)}</button>
      </div>
      {snapped && <div className="osPill bad">{t(L.snapped, lang)}</div>}
    </div>
  );
}

/* ---------- 10. SHADOW SLIDER ---------- */
function ShadowSlide({ cfg, onSolve }: { cfg: Extract<OneScreenConfig, { kind: "shadowSlide" }>; onSolve: () => void }) {
  const [pos, setPos] = useState(cfg.mode === "torch" ? 25 : 75);
  const sh = Math.round(126 - pos * 0.85);
  const hit = Math.abs(sh - cfg.targetHeight) <= cfg.tolerance;
  useEffect(() => { if (hit) onSolve(); }, [hit, onSolve]);
  return (
    <div className="osStage">
      <svg viewBox="0 0 420 148">
        <rect width="420" height="148" rx="14" fill="#0f172a" />
        <rect x="380" y="14" width="12" height="120" rx="4" fill="#cbd5e1" />
        <rect x="373" y={134 - cfg.targetHeight - cfg.tolerance} width="8" height={cfg.tolerance * 2} rx="3" fill={hit ? "#10b981" : "#facc15"} />
        <rect x="380" y={134 - sh} width="12" height={sh} fill={hit ? "#34d399" : "#1e293b"} stroke="#fff" strokeWidth="1.5" />
        <circle cx={42 + pos * 1.3} cy={cfg.mode === "torch" ? 104 : 134 - pos * 1.05} r="13" fill="#fde047" />
        <rect x="218" y="84" width="10" height="50" rx="4" fill="#38bdf8" />
        <text x="20" y="24" fill="#fff" fontSize="12" fontWeight="800">{sh} / {cfg.targetHeight}</text>
      </svg>
      <div className="osBtnRow">
        <input type="range" min={8} max={92} value={pos} onChange={(e) => setPos(Number(e.target.value))} style={{ width: "min(100%, 300px)", accentColor: "#4f46e5" }} />
      </div>
    </div>
  );
}

/* ---------- 11. JUGS ---------- */
function JugsLite({ cfg, lang, onSolve }: { cfg: Extract<OneScreenConfig, { kind: "jugs" }>; lang: Lang; onSolve: () => void }) {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  useEffect(() => { if (a === cfg.target || b === cfg.target) onSolve(); }, [a, b, cfg.target, onSolve]);
  return (
    <div className="osStage">
      <svg viewBox="0 0 380 135">
        <rect width="380" height="135" rx="14" fill="#eef4ff" />
        {[[84, a, cfg.capA, "A"], [224, b, cfg.capB, "B"]].map(([x, val, cap, name]) => {
          const h = ((val as number) / (cap as number)) * 78;
          return (
            <g key={name as string} transform={`translate(${x}, 22)`}>
              <rect width="72" height="82" rx="10" fill="#fff" stroke="#334155" strokeWidth="3.5" />
              <rect x="3" y={82 - h} width="66" height={Math.max(0, h - 2)} rx="7" fill="#38bdf8" style={{ transition: "all 0.25s" }} />
              <text x="36" y="102" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="900">{name}: {val}/{cap} L</text>
            </g>
          );
        })}
      </svg>
      <div className="osBtnRow">
        <button type="button" onClick={() => setA(cfg.capA)}>{t(L.fill, lang)} A</button>
        <button type="button" onClick={() => setB(cfg.capB)}>{t(L.fill, lang)} B</button>
        <button type="button" className="alt" onClick={() => { const m = Math.min(a, cfg.capB - b); setA(a - m); setB(b + m); }}>A → B</button>
        <button type="button" className="alt" onClick={() => { const m = Math.min(b, cfg.capA - a); setB(b - m); setA(a + m); }}>B → A</button>
        <button type="button" onClick={() => setA(0)}>{t(L.empty, lang)} A</button>
        <button type="button" onClick={() => setB(0)}>{t(L.empty, lang)} B</button>
      </div>
    </div>
  );
}

/* ---------- 12. CONDENSE ---------- */
function CondenseLite({ cfg, lang, onSolve }: { cfg: Extract<OneScreenConfig, { kind: "condense" }>; lang: Lang; onSolve: () => void }) {
  const [lid, setLid] = useState(false);
  const [drops, setDrops] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => {
      if (lid) setDrops((d) => { const n = d + 2; if (n >= cfg.targetDrops) onSolve(); return n; });
    }, 550);
    return () => window.clearInterval(id);
  }, [lid, cfg.targetDrops, onSolve]);
  return (
    <div className="osStage">
      <svg viewBox="0 0 360 130">
        <rect width="360" height="130" rx="14" fill="#fff7ed" />
        <rect x="115" y="54" width="130" height="52" rx="10" fill="#64748b" />
        <rect x="122" y="68" width="116" height="32" rx="6" fill="#38bdf8" />
        <ellipse cx="180" cy="116" rx="34" ry="8" fill="#f97316" />
        {lid ? (
          <rect x="108" y="42" width="144" height="13" rx="6" fill="#1e293b" />
        ) : (
          [145, 180, 215].map((x) => <circle key={x} cx={x} cy="48" r="6" fill="#cbd5e1" className="cxSteam" />)
        )}
        <text x="180" y="24" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="900">💧 {drops} / {cfg.targetDrops}</text>
      </svg>
      <div className="osBtnRow">
        <button type="button" className={lid ? "go" : ""} aria-pressed={lid} onClick={() => setLid((v) => !v)}>
          {t(lid ? L.lidOn : L.lidOff, lang)}
        </button>
      </div>
    </div>
  );
}

/* ---------- 13. MIRROR ---------- */
function MirrorLite({ cfg, onSolve }: { cfg: Extract<OneScreenConfig, { kind: "mirror" }>; onSolve: () => void }) {
  const [angles, setAngles] = useState<("/" | "\\")[]>(() => cfg.solution.map((s) => (s === "/" ? "\\" : "/")));
  const cell = 64;
  const pts: [number, number][] = [];
  let [c, r] = cfg.start;
  let dir: "R" | "L" | "U" | "D" = cfg.start[2];
  let hit = false;
  pts.push([c, r]);
  const deltas = { R: [1, 0], L: [-1, 0], U: [0, -1], D: [0, 1] };
  for (let s = 0; s < 20; s++) {
    c += deltas[dir][0];
    r += deltas[dir][1];
    if (c < 0 || r < 0 || c >= cfg.cols || r >= cfg.rows) break;
    if (cfg.blocks.some(([bc, br]) => bc === c && br === r)) { pts.push([c, r]); break; }
    pts.push([c, r]);
    if (c === cfg.target[0] && r === cfg.target[1]) { hit = true; break; }
    const mi = cfg.mirrors.findIndex(([mc, mr]) => mc === c && mr === r);
    if (mi >= 0) {
      const m = angles[mi];
      if (m === "/") dir = dir === "R" ? "U" : dir === "L" ? "D" : dir === "U" ? "R" : "L";
      else dir = dir === "R" ? "D" : dir === "L" ? "U" : dir === "U" ? "L" : "R";
    }
  }
  useEffect(() => { if (hit) onSolve(); }, [hit, onSolve]);
  return (
    <div className="osStage">
      <svg viewBox={`0 0 ${cfg.cols * cell} ${cfg.rows * cell}`}>
        <rect width={cfg.cols * cell} height={cfg.rows * cell} rx="12" fill="#1e293b" />
        {cfg.blocks.map(([bc, br], i) => <rect key={i} x={bc * cell + 8} y={br * cell + 8} width={cell - 16} height={cell - 16} rx="8" fill="#7c2d12" />)}
        <polyline points={pts.map(([pc, pr]) => `${pc * cell + cell / 2},${pr * cell + cell / 2}`).join(" ")} fill="none" stroke={hit ? "#34d399" : "#fde047"} strokeWidth="5" strokeLinecap="round" />
        <circle cx={cfg.start[0] * cell + cell / 2} cy={cfg.start[1] * cell + cell / 2} r="15" fill="#facc15" />
        <circle cx={cfg.target[0] * cell + cell / 2} cy={cfg.target[1] * cell + cell / 2} r="17" fill={hit ? "#10b981" : "#475569"} stroke="#fff" strokeWidth="2.5" />
        <text x={cfg.target[0] * cell + cell / 2} y={cfg.target[1] * cell + cell / 2 + 5} textAnchor="middle" fontSize="15">🪔</text>
        {cfg.mirrors.map(([mc, mr], i) => {
          const cx = mc * cell + cell / 2, cy = mr * cell + cell / 2, s = angles[i] === "/";
          return (
            <g key={i} style={{ cursor: "pointer" }} onClick={() => setAngles((p) => p.map((a, j) => (j === i ? (a === "/" ? "\\" : "/") : a)))}>
              <rect x={mc * cell + 5} y={mr * cell + 5} width={cell - 10} height={cell - 10} rx="10" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="2" />
              <line x1={cx - 18} y1={s ? cy + 18 : cy - 18} x2={cx + 18} y2={s ? cy - 18 : cy + 18} stroke="#e0f2fe" strokeWidth="6" strokeLinecap="round" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ---------- 14. GEAR ---------- */
function GearLite({ cfg, lang, onSolve }: { cfg: Extract<OneScreenConfig, { kind: "gear" }>; lang: Lang; onSolve: () => void }) {
  const [rot, setRot] = useState(0);
  const [wrong, setWrong] = useState(false);
  const xs = cfg.teeth.length === 2 ? [130, 270] : [90, 200, 310];
  const answer = (d: "CW" | "CCW") => {
    if (d === cfg.askDir) { setWrong(false); onSolve(); }
    else setWrong(true);
  };
  return (
    <div className="osStage">
      <svg viewBox="0 0 400 130">
        <rect width="400" height="130" rx="14" fill="#f1f5f9" />
        {cfg.teeth.map((th, i) => {
          const r = 18 + th * 2;
          return (
            <g key={i} transform={`translate(${xs[i]}, 65)`}>
              <g transform={`rotate(${rot * (i % 2 ? -1 : 1) * (cfg.teeth[0] / th)})`} style={{ transition: "transform 0.5s" }}>
                <circle r={r} fill={["#4f46e5", "#0d9488", "#d97706"][i % 3]} stroke="#1e293b" strokeWidth="3" strokeDasharray="8 5" />
                <line x1="0" y1={-r + 6} x2="0" y2={-r + 16} stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
              </g>
              <text y="5" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="900">G{i + 1}</text>
            </g>
          );
        })}
      </svg>
      <div className="osBtnRow">
        <button type="button" className="alt" onClick={() => setRot((x) => x + 180)}>{t(L.spin, lang)}</button>
        <button type="button" onClick={() => answer("CW")}>{t(L.cw, lang)}</button>
        <button type="button" onClick={() => answer("CCW")}>{t(L.ccw, lang)}</button>
      </div>
      {wrong && <div className="osPill bad">{t(L.tryAgain, lang)}</div>}
    </div>
  );
}

/* ---------- 15. CIRCUIT ---------- */
function CircuitLite({ cfg, lang, onSolve }: { cfg: Extract<OneScreenConfig, { kind: "circuit" }>; lang: Lang; onSolve: () => void }) {
  const [mode, setMode] = useState<"series" | "parallel">("series");
  const [removed, setRemoved] = useState(cfg.removedStart);
  const b2 = mode === "parallel" ? true : !removed;
  useEffect(() => { if (removed && mode === "parallel") onSolve(); }, [removed, mode, onSolve]);
  return (
    <div className="osStage">
      <svg viewBox="0 0 380 128">
        <rect width="380" height="128" rx="14" fill="#0f172a" />
        <rect x="20" y="38" width="38" height="52" rx="7" fill="#facc15" />
        {mode === "series" ? (
          <path d="M58 52 H340 V96 H58 V76" fill="none" stroke={b2 ? "#fde047" : "#475569"} strokeWidth="5" />
        ) : (
          <>
            <path d="M58 46 H340 V96 H58" fill="none" stroke="#38bdf8" strokeWidth="5" />
            <line x1="168" y1="46" x2="168" y2="96" stroke={removed ? "#475569" : "#fde047"} strokeWidth="5" />
            <line x1="286" y1="46" x2="286" y2="96" stroke="#fde047" strokeWidth="5" />
          </>
        )}
        <circle cx="168" cy={mode === "series" ? 52 : 71} r="16" fill={removed ? "#1e293b" : "#fef08a"} stroke={removed ? "#ef4444" : "#facc15"} strokeWidth="3" />
        <text x="168" y={mode === "series" ? 56 : 75} textAnchor="middle" fill={removed ? "#fca5a5" : "#854d0e"} fontSize="10" fontWeight="900">{removed ? "OUT" : "B1"}</text>
        <circle cx="286" cy={mode === "series" ? 52 : 71} r="16" fill={b2 ? "#fef08a" : "#334155"} stroke="#facc15" strokeWidth="3" />
        <text x="286" y={mode === "series" ? 56 : 75} textAnchor="middle" fill={b2 ? "#854d0e" : "#94a3b8"} fontSize="10" fontWeight="900">B2</text>
      </svg>
      <div className="osBtnRow">
        <button type="button" aria-pressed={mode === "series"} onClick={() => setMode("series")}>{t(L.series, lang)}</button>
        <button type="button" aria-pressed={mode === "parallel"} onClick={() => setMode("parallel")}>{t(L.parallel, lang)}</button>
        <button type="button" className="alt" onClick={() => setRemoved((x) => !x)}>{t(removed ? L.putB1 : L.removeB1, lang)}</button>
      </div>
    </div>
  );
}

/* ---------- 16. ORDER CARDS ---------- */
function OrderLite({ cfg, lang, onSolve }: { cfg: Extract<OneScreenConfig, { kind: "order" }>; lang: Lang; onSolve: () => void }) {
  const [seq, setSeq] = useState<number[]>([]);
  const [wrong, setWrong] = useState(false);
  const tap = (i: number) => {
    setWrong(false);
    if (seq.includes(i)) { setSeq(seq.filter((x) => x !== i)); return; }
    const next = [...seq, i];
    setSeq(next);
    if (next.length === cfg.answer.length) {
      if (next.every((v, k) => v === cfg.answer[k])) onSolve();
      else setWrong(true);
    }
  };
  return (
    <div className="osStage">
      <div className="osClues">
        {cfg.clues.map((c, i) => <div key={i}>• {t(c, lang)}</div>)}
      </div>
      <div className="osSmallPrompt">{t(L.tapOrder, lang)}</div>
      <div className="osTrapGrid">
        {cfg.cards.map((c, i) => {
          const pos = seq.indexOf(i);
          return (
            <button key={i} type="button" aria-pressed={pos >= 0} onClick={() => tap(i)}>
              <span style={{ fontSize: 22 }}>{c.emoji}</span>
              <span>{t(c.label, lang)}</span>
              <b>{pos >= 0 ? `#${pos + 1}` : "—"}</b>
            </button>
          );
        })}
      </div>
      {wrong && <div className="osPill bad">{t(L.tryAgain, lang)}</div>}
    </div>
  );
}

/* ---------- 17. LIVE ROUTE CLOCK ---------- */
function RouteLite({ cfg, lang, onSolve }: { cfg: Extract<OneScreenConfig, { kind: "route" }>; lang: Lang; onSolve: () => void }) {
  const [pick, setPick] = useState<"short" | "safe">("short");
  const [run, setRun] = useState(false);
  const [p, setP] = useState(0);
  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => {
      setP((v) => {
        if (v >= 100) {
          setRun(false);
          if (pick === cfg.best) onSolve();
          return 100;
        }
        return v + 12.5;
      });
    }, 120);
    return () => window.clearInterval(id);
  }, [run, pick, cfg.best, onSolve]);
  const mins = pick === "short" ? Math.round((p / 100) * cfg.shortTotal) : Math.round((p / 100) * cfg.safeWalk);
  return (
    <div className="osStage">
      <svg viewBox="0 0 420 110">
        <rect width="420" height="110" rx="14" fill="#eef2ff" />
        <text x="18" y="24" fill="#1e293b" fontSize="12" fontWeight="900">{cfg.startClock} → {cfg.deadline} ({cfg.limitMin}m) · +{mins}m</text>
        <rect x="18" y="42" width="360" height="20" rx="10" fill="#cbd5e1" />
        <rect x="18" y="42" width={Math.min(360, (p / 100) * (pick === "short" ? 360 : 270))} height="20" rx="10" fill={pick === "short" ? "#f59e0b" : "#0e9f6e"} />
        <line x1="305" y1="32" x2="305" y2="74" stroke="#dc2626" strokeWidth="3" strokeDasharray="4 3" />
        {p === 100 && pick === "short" && <text x="18" y="96" fill="#b45309" fontSize="11" fontWeight="800">{t(cfg.shortNote, lang)}</text>}
      </svg>
      <div className="osBtnRow">
        <button type="button" aria-pressed={pick === "short"} onClick={() => { setPick("short"); setP(0); setRun(false); }}>{t(cfg.shortName, lang)} ({cfg.shortWalk}m)</button>
        <button type="button" aria-pressed={pick === "safe"} onClick={() => { setPick("safe"); setP(0); setRun(false); }}>{t(cfg.safeName, lang)} ({cfg.safeWalk}m)</button>
        <button type="button" className="go" onClick={() => { setP(0); setRun(true); }}>{t(L.startClock, lang)}</button>
      </div>
    </div>
  );
}

export function OneScreenEngine({ cfg, lang, onSolve }: { cfg: OneScreenConfig; lang: Lang; onSolve: () => void }) {
  switch (cfg.kind) {
    case "shadowMatch": return <ShadowMatch cfg={cfg} lang={lang} onSolve={onSolve} />;
    case "shareEqual": return <ShareEqual cfg={cfg} lang={lang} onSolve={onSolve} />;
    case "spotDiff": return <SpotDiff cfg={cfg} lang={lang} onSolve={onSolve} />;
    case "roadTile": return <RoadTile cfg={cfg} lang={lang} onSolve={onSolve} />;
    case "viewBox": return <ViewBox cfg={cfg} lang={lang} onSolve={onSolve} />;
    case "miniBalance": return <MiniBalance cfg={cfg} onSolve={onSolve} />;
    case "tapTrap": return <TapTrap cfg={cfg} lang={lang} onSolve={onSolve} />;
    case "bagLite": return <BagLite cfg={cfg} lang={lang} onSolve={onSolve} />;
    case "bridge": return <BridgeLite cfg={cfg} lang={lang} onSolve={onSolve} />;
    case "shadowSlide": return <ShadowSlide cfg={cfg} onSolve={onSolve} />;
    case "jugs": return <JugsLite cfg={cfg} lang={lang} onSolve={onSolve} />;
    case "condense": return <CondenseLite cfg={cfg} lang={lang} onSolve={onSolve} />;
    case "mirror": return <MirrorLite cfg={cfg} onSolve={onSolve} />;
    case "gear": return <GearLite cfg={cfg} lang={lang} onSolve={onSolve} />;
    case "circuit": return <CircuitLite cfg={cfg} lang={lang} onSolve={onSolve} />;
    case "order": return <OrderLite cfg={cfg} lang={lang} onSolve={onSolve} />;
    case "route": return <RouteLite cfg={cfg} lang={lang} onSolve={onSolve} />;
  }
}
