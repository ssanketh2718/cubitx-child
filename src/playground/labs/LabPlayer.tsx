import { useState, useCallback, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check, Volume2, VolumeX, ArrowRight, Sparkles } from "lucide-react";
import { days1to10, dayLabel, diffForDay } from "./days1to10";
import { OneScreenEngine } from "./OneScreenEngines";
import type { Lang, OneScreenMission, TriText } from "./oneScreenTypes";
import "./labs.css";

const STORAGE_KEY = "cubitx_level1_done_v2";
const t = (x: TriText, l: Lang) => x[l];

const U = {
  home: { en: "Home", mr: "मुख्य पान", hi: "होम" },
  allDays: { en: "All 10 days", mr: "सर्व १० दिवस", hi: "सभी 10 दिन" },
  lvl1Tag: { en: "LEVEL 1 · CLASSES 5–7", mr: "स्तर १ · इयत्ता ५–७", hi: "लेवल 1 · कक्षा 5–7" },
  lvl1Title: { en: "One-Screen Daily Missions", mr: "सोपी एक-स्क्रीन मिशन्स", hi: "आसान एक-स्क्रीन मिशन" },
  lvl1Note: {
    en: "Pick any 3–5 today — you never have to finish all 10.",
    mr: "आज कोणतीही ३–५ निवडा — सर्व १० करणे सक्तीचे नाही.",
    hi: "आज कोई भी 3–5 चुनो — सभी 10 करना ज़रूरी नहीं।",
  },
  day: { en: "Day", mr: "दिवस", hi: "दिन" },
  solved: { en: "Got it!", mr: "शाब्बास!", hi: "शाबाश!" },
  next: { en: "Next mission", mr: "पुढचे मिशन", hi: "अगला मिशन" },
  nextDay: { en: "Next day", mr: "पुढचा दिवस", hi: "अगला दिन" },
  reset: { en: "Reset", mr: "पुन्हा", hi: "रीसेट" },
  play: { en: "Play", mr: "खेळा", hi: "खेलो" },
  doneAll: { en: "Day 10 complete!", mr: "दिवस १० पूर्ण!", hi: "दिन 10 पूरा!" },
  lvl2Title: {
    en: "In Class 8–10? Open Level 2 →",
    mr: "इयत्ता ८–१० साठी? स्तर २ पहा →",
    hi: "कक्षा 8–10 के लिए? लेवल 2 खोलो →",
  },
  lvl2Sub: {
    en: "Longer multi-step missions with uncertainty, trade-offs and planning.",
    mr: "मोठ्या विद्यार्थ्यांसाठी अधिक आव्हानात्मक मिशन्स.",
    hi: "बड़े बच्चों के लिए ज़्यादा चुनौती भरे मिशन।",
  },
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

export function LabPlayer() {
  const [params, setParams] = useSearchParams();
  const initialLang = (["en", "mr", "hi"].includes(params.get("lang") || "") ? params.get("lang") : "en") as Lang;
  const initialDay = Math.min(10, Math.max(1, Number(params.get("day")) || 1));
  const initialId = params.get("m") || "";

  const [lang, setLang] = useState<Lang>(initialLang);
  const [day, setDay] = useState<number>(initialDay);
  const [activeId, setActiveId] = useState<string>(initialId);
  const [sound, setSound] = useState(true);
  const [solvedNow, setSolvedNow] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [done, setDone] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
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
    setSolvedNow((already) => {
      if (!already && activeId) {
        if (sound) chime();
        setDone((prev) => {
          const next = prev.includes(activeId) ? prev : [...prev, activeId];
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
          } catch {
            // ignore storage errors
          }
          return next;
        });
      }
      return true;
    });
  }, [activeId, sound]);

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
          <Link to="/">← {t(U.home, lang)}</Link>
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
                    <span>{String(m.step).padStart(2, "0")} · {t(m.city, lang)}</span>
                    <span>{isDone ? <Check size={16} color="#0e9f6e" /> : t(U.diff[m.difficulty], lang)}</span>
                  </div>
                  <h3>{t(m.title, lang)}</h3>
                  <p>{t(m.prompt, lang)}</p>
                  <b>{isDone ? "✓ " : ""}{t(U.play, lang)} →</b>
                </button>
              );
            })}
          </div>

          <Link to="/challenge" className="osLvl2Banner">
            <div>
              <strong>{t(U.lvl2Title, lang)}</strong>
              <span>{t(U.lvl2Sub, lang)}</span>
            </div>
            <ArrowRight size={20} />
          </Link>
        </>
      ) : (
        <article className="osCardMain">
          <div className="osCardTop">
            <span className={`osBadge osDiff${active.difficulty}`}>
              {t(U.day, lang)} {active.day} · {active.step}/10 · {t(U.diff[active.difficulty], lang)}
            </span>
            <span className="osCity">{t(active.city, lang)} · {t(active.skill, lang)}</span>
          </div>
          <h2>{t(active.title, lang)}</h2>
          <p className="osOnePrompt">{t(active.prompt, lang)}</p>

          <OneScreenEngine
            key={active.id + "-" + resetKey}
            cfg={active.config}
            lang={lang}
            onSolve={handleSolve}
          />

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
