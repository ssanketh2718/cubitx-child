import { useState, useCallback, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Check, Volume2, VolumeX, Sparkles } from "lucide-react";
import { days1to10, dayLabel, diffForDay } from "./days1to10";
import { OneScreenEngine } from "./OneScreenEngines";
import type { Lang, OneScreenMission, TriText } from "./oneScreenTypes";
import "./labs.css";


const t = (x: TriText, l: Lang) => x[l];

const U = {
  home: { en: "Home", mr: "मुख्य पान", hi: "होम" },
  allDays: { en: "← Missions", mr: "सर्व १० दिवस", hi: "सभी 10 दिन" },
  lvl1Tag: { en: "LEVEL 1 · CLASSES 5–7", mr: "स्तर १ · इयत्ता ५–७", hi: "लेवल 1 · कक्षा 5–7" },
  lvl1Title: { en: "One-Screen Daily Missions", mr: "सोपी एक-स्क्रीन मिशन्स", hi: "आसान एक-स्क्रीन मिशन" },
  lvl1Note: {
    en: "Pick any mission. Stop when you like.",
    mr: "आज कोणतीही ३–५ निवडा — सर्व १० करणे सक्तीचे नाही.",
    hi: "आज कोई भी 3–5 चुनो — सभी 10 करना ज़रूरी नहीं।",
  },
  day: { en: "Day", mr: "दिवस", hi: "दिन" },
  solved: { en: "Got it!", mr: "शाब्बास!", hi: "शाबाश!" },
  next: { en: "Next mission", mr: "पुढचे मिशन", hi: "अगला मिशन" },
  nextDay: { en: "Next day", mr: "पुढचा दिवस", hi: "अगला दिन" },
  reset: { en: "Reset", mr: "पुन्हा", hi: "रीसेट" },
  play: { en: "Play", mr: "खेळा", hi: "खेलो" },
  doneAll: { en: "Back to missions", mr: "मिशनकडे परत", hi: "मिशन पर लौटो" },
  diff: [
    { en: "", mr: "", hi: "" },
    { en: "Very Easy", mr: "खूप सोपे", hi: "बहुत आसान" },
    { en: "Easy", mr: "सोपे", hi: "आसान" },
    { en: "Easy+", mr: "सोपे+", hi: "आसान+" },
    { en: "Moderate", mr: "मध्यम", hi: "मध्यम" },
    { en: "Challenging", mr: "आव्हानात्मक", hi: "चुनौती" },
  ],
};

function chime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08);
    osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16);
    gain.gain.setValueAtTime(0.11, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.31);
  } catch {
    // ignore audio failures
  }
}

export function LabPlayer({profile}:{profile:string}) {
  const storageKey="cubitx_starters_v3_"+profile;
  const [params, setParams] = useSearchParams();
  const initialLang = (["en", "mr", "hi"].includes(params.get("lang") || "") ? params.get("lang") : "en") as Lang;
  const route = days1to10.find(m=>m.id===params.get("m"))
  const initialDay=route?.day??Math.max(1,Math.min(10,Math.floor(Number(params.get("day")))||1))
  const initialId=route?.id??"";

  const [lang, setLang] = useState<Lang>(initialLang);
  const [day, setDay] = useState<number>(initialDay);
  const [activeId, setActiveId] = useState<string>(initialId);
  const [sound, setSound] = useState(true);
  const [solvedNow, setSolvedNow] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [done, setDone] = useState<string[]>(() => {
    try {
      const ids=JSON.parse(localStorage.getItem(storageKey) || "[]")
      return days1to10.filter(m=>Array.isArray(ids)&&ids.includes(m.id)).map(m=>m.id)
    } catch {
      return [];
    }
  });

  const active: OneScreenMission | undefined = days1to10.find((m) => m.id === activeId);
  const list = days1to10.filter((m) => m.day === day);

  useEffect(() => {
    const next: Record<string, string> = { lang, day: String(day) };
    if (activeId) next.m = activeId;
    setParams(next, { replace: true });
  }, [lang, day, activeId, setParams]);

  const open = (m: OneScreenMission) => {
    setDay(m.day);
    setActiveId(m.id);
    setSolvedNow(false);
    setResetKey((k) => k + 1);
  };

  const handleSolve = useCallback(() => {
    if(!activeId||solvedNow)return
    setSolvedNow(true)
    if(sound)chime()
    setDone(prev=>prev.includes(activeId)?prev:[...prev,activeId])
  }, [activeId, sound, solvedNow]);
  useEffect(()=>{try{localStorage.setItem(storageKey,JSON.stringify(done))}catch{/* private browsing */}},[done,storageKey])
  useEffect(()=>{window.scrollTo(0,0)},[activeId,day])

  const nextMission = () => {
    if (!active) return;
    const idx = days1to10.findIndex((m) => m.id === active.id);
    if (idx >= 0 && idx < days1to10.length - 1) open(days1to10[idx + 1]);
    else setActiveId("");
  };

  return (
    <div className="cxLabsPage" lang={lang}>
      <div className="cxLabsTop">
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>

          {active && (
            <button
              type="button"
              onClick={() => setActiveId("")}
              style={{ border: 0, background: "none", fontWeight: 800, color: "#4f46e5", cursor: "pointer", fontSize: 14 }}
            >
              {t(U.allDays, lang)}
            </button>
          )}
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <button
            type="button"
            aria-label="Toggle sound"
            onClick={() => setSound((s) => !s)}
            style={{ border: "1.5px solid #cbd5e1", background: "#fff", borderRadius: 999, padding: "5px 10px", cursor: "pointer", display: "inline-flex", alignItems: "center" }}
          >
            {sound ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>
          <div className="cxLangSwitch" role="group" aria-label="Language">
            {([["en", "English"], ["mr", "मराठी"], ["hi", "हिन्दी"]] as const).map(([c, lbl]) => (
              <button key={c} type="button" aria-pressed={lang === c} onClick={() => setLang(c)}>
                {lbl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {!active ? (
        <>
          <div className="cxLabsHero">
            <small><Sparkles size={13} style={{ display: "inline", verticalAlign: "-2px" }} /> {t(U.lvl1Tag, lang)}</small>
            <h1>{t(U.day, lang)} {day}: {t(dayLabel(day), lang)}</h1>
            <p className="cxHeroSub">{t(U.lvl1Note, lang)} · <b>{done.length}/100</b></p>
          </div>

          <div className="osDayGrid" role="tablist" aria-label="Days 1 to 10">
            {Array.from({ length: 10 }, (_, k) => k + 1).map((d) => {
              const cnt = days1to10.filter((m) => m.day === d && done.includes(m.id)).length;
              return (
                <button
                  key={d}
                  type="button"
                  aria-pressed={day === d}
                  onClick={() => setDay(d)}
                  className={`osDiff${diffForDay(d)}`}
                >
                  <span>{t(U.day, lang)} {d}</span>
                  <small>{cnt}/10</small>
                </button>
              );
            })}
          </div>

          <div className="cxLabGrid">
            {list.map((m) => {
              const isDone = done.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  className={`cxLabTile ${isDone ? "done" : ""}`}
                  onClick={() => open(m)}
                >
                  <div className="cxLabTileTop">
                    <span>{String(m.step).padStart(2, "0")}</span>
                    <span>{isDone ? <Check size={16} color="#0e9f6e" /> : t(U.diff[m.difficulty], lang)}</span>
                  </div>
                  <h3>{t(m.title, lang)}</h3>
                  <p>{t(m.prompt, lang)}</p>
                  <b>{isDone ? "✓ " : ""}{t(U.play, lang)} →</b>
                </button>
              );
            })}
          </div>


        </>
      ) : (
        <article className="osCardMain">
          <div className="osCardTop">
            <span className={`osBadge osDiff${active.difficulty}`}>
              {t(U.day, lang)} {active.day} · {active.step}/10
            </span>
            <span className="osCity">{t(active.skill, lang)}</span>
          </div>
          <h2>{t(active.title, lang)}</h2>
          <p className="osOnePrompt">{t(active.prompt, lang)}</p>

          <div inert={solvedNow}><OneScreenEngine
            key={active.id + "-" + resetKey}
            cfg={active.config}
            lang={lang}
            onSolve={handleSolve}
          /></div>

          {solvedNow && (
            <div className="cxAhaBox" role="status">
              <strong>✓ {t(U.solved, lang)}</strong>
              <p>{t(active.why, lang)}</p>
            </div>
          )}

          <div className="cxLabFoot">
            <button type="button" onClick={() => { setSolvedNow(false); setResetKey((k) => k + 1); }}>
              {t(U.reset, lang)}
            </button>
            {solvedNow && (
              <button type="button" className="go" onClick={nextMission}>
                {active.day === 10 && active.step === 10
                  ? t(U.doneAll, lang)
                  : active.step === 10
                    ? `${t(U.nextDay, lang)} →`
                    : `${t(U.next, lang)} →`}
              </button>
            )}
          </div>
        </article>
      )}
    </div>
  );
}
