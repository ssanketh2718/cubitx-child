import { useState } from "react";

/**
 * Interactive visual SVG evidence labs for Days 2–30 investigations.
 * Before Facts are opened (revealed=false), diagrams show neutral setup cues
 * without spoiling the answer. Students can tap focus controls to inspect each side.
 */
export function CaseVisual({ day, revealed }: { day: number; revealed: boolean }) {
  const [focus, setFocus] = useState<0 | 1 | 2>(0);
  const wrap = (label: string, body: React.ReactNode, tabs: [string, string, string] = ["Both", "Inspect A", "Inspect B"]) => (
    <figure className="cxCaseViz" aria-label={label}>
      <svg viewBox="0 0 460 150" width="100%" role="img" aria-label={label}>
        <rect width="460" height="150" rx="18" fill="#f3f6ff" />
        {body}
      </svg>
      <div className="cxLabTabs" role="group" aria-label="Inspect evidence">
        {tabs.map((name, idx) => (
          <button
            key={name}
            type="button"
            aria-pressed={focus === idx}
            onClick={() => setFocus(idx as 0 | 1 | 2)}
          >
            {name}
          </button>
        ))}
      </div>
    </figure>
  );

  // Fair test comparisons: Days 3, 16, 17, 18, 19, 20
  if ([3, 16, 17, 18, 19, 20].includes(day)) {
    const cfg: Record<number, { title: string; a: [string, string, string]; b: [string, string, string] }> = {
      3: {
        title: "Compare Test A and Test B for water",
        a: ["Same seeds", "Same sun", revealed ? "Only water changes" : "Water: ?"],
        b: ["Different pots", revealed ? "Sun changed too!" : "Sun: ?", revealed ? "Water changed too!" : "Water: ?"],
      },
      16: {
        title: "Compare Test A and Test B for sunlight",
        a: [revealed ? "Soil changed!" : "Soil: ?", revealed ? "Sun changed!" : "Sun: ?", revealed ? "2 changes" : "Check both"],
        b: [revealed ? "Same soil" : "Soil: ?", revealed ? "Only sun changes" : "Sun: ?", revealed ? "1 change" : "Check both"],
      },
      17: {
        title: "Compare sock pairs for fan test",
        a: ["Wet sock 1", "Wet sock 2", revealed ? "Same cloth & size" : "Cloth: ?"],
        b: ["Wet sock 1", "Wet sock 2", revealed ? "Different cloth!" : "Cloth: ?"],
      },
      18: {
        title: "Compare toy ramp Test A and Test B",
        a: [revealed ? "2 different cars!" : "Cars: ?", revealed ? "Height changed" : "Height: ?", revealed ? "2 changes" : "Check both"],
        b: [revealed ? "Same car & floor" : "Cars: ?", revealed ? "Only height changes" : "Height: ?", revealed ? "1 change" : "Check both"],
      },
      19: {
        title: "Compare steel and clay milk cups",
        a: [revealed ? "Equal milk" : "Milk: ?", revealed ? "Same heat" : "Heat: ?", revealed ? "1 difference: cup" : "Check cups"],
        b: [revealed ? "2× milk in one!" : "Milk: ?", "Steel vs clay", revealed ? "2 differences" : "Check cups"],
      },
      20: {
        title: "Compare two seed types fairly",
        a: [revealed ? "Unequal water!" : "Water: ?", "2 seed types", revealed ? "Water differs too" : "Check pots"],
        b: [revealed ? "Equal water & sun" : "Water: ?", "2 seed types", revealed ? "Same water & sun" : "Check pots"],
      },
    };
    const c = cfg[day];
    return wrap(
      c.title,
      <>
        {(["A", "B"] as const).map((side, idx) => {
          const x = idx ? 242 : 20;
          const items = idx ? c.b : c.a;
          const bg = revealed ? (idx ? "#fef3c7" : "#eef2ff") : "#ffffff";
          const stroke = revealed ? (idx ? "#d97706" : "#4f46e5") : "#bcc7e6";
          const badge = revealed ? (idx ? "#b45309" : "#4f46e5") : "#243563";
          const dim = focus !== 0 && focus !== idx + 1;
          return (
            <g key={side} transform={`translate(${x}, 18)`} opacity={dim ? 0.3 : 1} style={{ transition: "opacity 0.2s ease" }}>
              <rect width="198" height="114" rx="14" fill={bg} stroke={stroke} strokeWidth={focus === idx + 1 ? 4.5 : 3} />
              <rect x="12" y="12" width="66" height="24" rx="8" fill={badge} />
              <text x="45" y="29" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">
                {"Test " + side}
              </text>
              {items.map((line, j) => (
                <g key={j}>
                  <rect x="12" y={46 + j * 21} width="174" height="17" rx="5" fill="#f8fafc" />
                  <text x="20" y={59 + j * 21} fill="#1e293b" fontSize="12" fontWeight="700">
                    {line}
                  </text>
                </g>
              ))}
            </g>
          );
        })}
      </>,
      ["Compare both", "Zoom Test A", "Zoom Test B"],
    );
  }

  // Time & waiting timelines: Days 4, 24
  if (day === 4 || day === 24) {
    const isDay4 = day === 4;
    return wrap(
      isDay4 ? "Park path vs road timeline" : "Red path vs blue path timing",
      <>
        <text x="24" y="28" fill="#1e293b" fontSize="13" fontWeight="800">
          {isDay4 ? "Leave at 8:50 AM · Must reach by 9:00 AM (10 min)" : "Compare travel time to the well"}
        </text>
        <g transform="translate(24, 46)" opacity={focus === 2 ? 0.3 : 1} style={{ transition: "opacity 0.2s ease" }}>
          <text x="0" y="16" fill="#334155" fontSize="13" fontWeight="700">{isDay4 ? "Park" : "Red"}</text>
          <rect x="54" y="2" width={revealed ? (isDay4 ? 320 : 180) : 160} height="22" rx="8" fill={isDay4 ? "#f59e0b" : "#ef4444"} />
          <text x="64" y="17" fill="#fff" fontSize="12" fontWeight="800">
            {isDay4 ? (revealed ? "Gate closed till 9:00 → 9:06 AM!" : "6 min + gate?") : revealed ? "8 min + ? wait" : "8 min + gate?"}
          </text>
        </g>
        <g transform="translate(24, 88)" opacity={focus === 1 ? 0.3 : 1} style={{ transition: "opacity 0.2s ease" }}>
          <text x="0" y="16" fill="#334155" fontSize="13" fontWeight="700">{isDay4 ? "Road" : "Blue"}</text>
          <rect x="54" y="2" width={isDay4 ? 220 : 240} height="22" rx="8" fill="#0d9488" />
          <text x="64" y="17" fill="#fff" fontSize="12" fontWeight="800">
            {isDay4 ? "9 min (open) → 8:59 AM" : "10 min (open)"}
          </text>
        </g>
        {isDay4 && (
          <line x1="308" y1="38" x2="308" y2="128" stroke="#dc2626" strokeDasharray="5 4" strokeWidth="3" />
        )}
        <text x="312" y="138" fill="#64748b" fontSize="11" fontWeight="700">
          {isDay4 ? "9:00 AM deadline" : revealed ? "Gate wait time is missing." : "Open Facts to check the gate"}
        </text>
      </>,
      isDay4 ? ["Both paths", "Check Park", "Check Road"] : ["Both paths", "Check Red", "Check Blue"],
    );
  }

  // May rain diary: Day 5
  if (day === 5) {
    return wrap(
      "Kochi May rain diary",
      <>
        <text x="24" y="26" fill="#1e293b" fontSize="13" fontWeight="800">
          Kochi May Rain Diary · Robot claims: “NEVER rains in May!”
        </text>
        {Array.from({ length: 21 }, (_, idx) => {
          const col = idx % 7;
          const row = Math.floor(idx / 7);
          const wet = revealed && idx === 20;
          const dim = (focus === 1 && idx === 20) || (focus === 2 && idx !== 20);
          return (
            <g key={idx} transform={`translate(${24 + col * 58}, ${38 + row * 33})`} opacity={dim ? 0.25 : 1} style={{ transition: "opacity 0.2s ease" }}>
              <rect width="50" height="26" rx="7" fill={wet ? "#2563eb" : "#fde68a"} stroke={wet ? "#1e3a8a" : "#f59e0b"} strokeWidth="2" />
              <text x="25" y="18" textAnchor="middle" fill={wet ? "#fff" : "#78350f"} fontSize="11" fontWeight="800">
                {idx === 20 ? (revealed ? "4 mm!" : "Day ?") : "Dry"}
              </text>
            </g>
          );
        })}
      </>,
      ["All 21 days", "Dry days", "Last day"],
    );
  }

  // School poll: Day 27
  if (day === 27) {
    return wrap(
      "Kolhapur school poll of 60 students",
      <>
        <text x="24" y="28" fill="#1e293b" fontSize="13" fontWeight="800">
          60 students in school — how many were asked?
        </text>
        <g transform="translate(24, 46)">
          {Array.from({ length: 60 }, (_, i) => {
            const x = (i % 15) * 27;
            const y = Math.floor(i / 15) * 22;
            const asked = i < 5;
            const dim = (focus === 1 && !asked) || (focus === 2 && asked);
            return (
              <circle
                key={i}
                cx={x + 10}
                cy={y + 8}
                r="8"
                opacity={dim ? 0.2 : 1}
                fill={asked ? "#0e9f6e" : revealed ? "#e2e8f0" : "#cbd5e1"}
                stroke={asked ? "#065f46" : "#94a3b8"}
                strokeWidth="1.5"
              />
            );
          })}
        </g>
        <text x="24" y="138" fill="#1e293b" fontSize="12" fontWeight="800">
          {revealed ? "🟢 5 asked (said Yes)   ⚪ 55 NOT asked!" : "🟢 5 friends asked · Open Facts to see school size"}
        </text>
      </>,
      ["All 60", "Asked (5)", "Not asked (55)"],
    );
  }

  // Bus clock: Day 29
  if (day === 29) {
    return wrap(
      "Shillong bus arrival times vs 9:00 AM",
      <>
        <text x="24" y="28" fill="#1e293b" fontSize="13" fontWeight="800">
          Board claims: “Every bus arrived BEFORE 9:00 AM”
        </text>
        {[
          ["Bus 1", "8:55 AM", 0],
          ["Bus 2", "8:55 AM", 1],
          ["Bus 3", revealed ? "9:00 AM" : "??:??", 2],
        ].map(([name, time, i]) => {
          const dim = (focus === 1 && i === 2) || (focus === 2 && i !== 2);
          return (
            <g key={name as string} transform={`translate(${24 + (i as number) * 140}, 48)`} opacity={dim ? 0.25 : 1} style={{ transition: "opacity 0.2s ease" }}>
              <rect
                width="126"
                height="74"
                rx="14"
                fill={revealed && i === 2 ? "#ffe5e5" : "#fff"}
                stroke={revealed && i === 2 ? "#dc2626" : "#94a3b8"}
                strokeWidth="3"
              />
              <text x="63" y="28" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="700">
                {name}
              </text>
              <text x="63" y="54" textAnchor="middle" fill={revealed && i === 2 ? "#dc2626" : "#0f172a"} fontSize="18" fontWeight="900">
                {time}
              </text>
            </g>
          );
        })}
      </>,
      ["All buses", "Buses 1 & 2", "Bus 3"],
    );
  }

  // Half price sale: Day 30
  if (day === 30) {
    return wrap(
      "Bengaluru half-price sale board",
      <>
        <text x="24" y="28" fill="#1e293b" fontSize="13" fontWeight="800">
          Shop claims: “Price cut by HALF!”
        </text>
        <g opacity={focus === 2 ? 0.3 : 1} style={{ transition: "opacity 0.2s ease" }}>
          <rect x="34" y="48" width="160" height="72" rx="14" fill="#fff" stroke="#64748b" strokeWidth="2.5" />
          <text x="114" y="72" textAnchor="middle" fill="#64748b" fontSize="12" fontWeight="700">OLD PRICE</text>
          <text x="114" y="102" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="900">{revealed ? "₹80" : "₹?"}</text>
        </g>
        <text x="230" y="92" textAnchor="middle" fill="#4338ca" fontSize="28" fontWeight="900">→</text>
        <g opacity={focus === 1 ? 0.3 : 1} style={{ transition: "opacity 0.2s ease" }}>
          <rect x="266" y="48" width="160" height="72" rx="14" fill={revealed ? "#ddf8ee" : "#fff"} stroke={revealed ? "#0e9f6e" : "#64748b"} strokeWidth="2.5" />
          <text x="346" y="72" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="700">NEW PRICE</text>
          <text x="346" y="102" textAnchor="middle" fill="#065f46" fontSize="28" fontWeight="900">{revealed ? "₹40" : "₹?"}</text>
        </g>
      </>,
      ["Compare", "Old price", "New price"],
    );
  }

  // Always green leaf grid: Day 26
  if (day === 26) {
    return wrap(
      "Thane garden leaves",
      <>
        <text x="24" y="26" fill="#1e293b" fontSize="13" fontWeight="800">
          Garden board: “EVERY leaf here is green.”
        </text>
        {Array.from({ length: 12 }, (_, i) => {
          const x = 36 + (i % 6) * 68;
          const y = 44 + Math.floor(i / 6) * 48;
          const purple = revealed && i === 9;
          const dim = (focus === 1 && i === 9) || (focus === 2 && i !== 9);
          return (
            <ellipse
              key={i}
              cx={x + 18}
              cy={y + 16}
              rx="22"
              ry="14"
              opacity={dim ? 0.2 : 1}
              fill={purple ? "#7c3aed" : "#22c55e"}
              stroke={purple ? "#4c1d95" : "#15803d"}
              strokeWidth="2.5"
            />
          );
        })}
        <text x="24" y="140" fill="#475569" fontSize="12" fontWeight="700">
          {revealed ? "One purple leaf found! Check the word “every”." : "Open Facts to look closer at all leaves."}
        </text>
      </>,
      ["All leaves", "Row check", "Check leaf 10"],
    );
  }

  // Library cart vs lift door: Day 22
  if (day === 22) {
    return wrap(
      "Panaji lift door vs book carts",
      <>
        <rect x="24" y="24" width="120" height="106" rx="10" fill="#dbeafe" stroke="#2563eb" strokeWidth="3" />
        <text x="84" y="54" textAnchor="middle" fill="#1e3a8a" fontSize="12" fontWeight="800">LIFT DOOR</text>
        <text x="84" y="88" textAnchor="middle" fill="#1e40af" fontSize="24" fontWeight="900">
          {revealed ? "70 cm" : "? cm"}
        </text>
        <g opacity={focus === 2 ? 0.25 : 1} style={{ transition: "opacity 0.2s ease" }}>
          <rect x="172" y="42" width="144" height="32" rx="8" fill={revealed ? "#fecaca" : "#e2e8f0"} stroke={revealed ? "#dc2626" : "#64748b"} strokeWidth="2" />
          <text x="244" y="63" textAnchor="middle" fill="#1e293b" fontSize="13" fontWeight="800">Wide cart · 80 cm</text>
        </g>
        <g opacity={focus === 1 ? 0.25 : 1} style={{ transition: "opacity 0.2s ease" }}>
          <rect x="172" y="86" width="108" height="32" rx="8" fill={revealed ? "#bbf7d0" : "#e2e8f0"} stroke={revealed ? "#16a34a" : "#64748b"} strokeWidth="2" />
          <text x="226" y="107" textAnchor="middle" fill="#1e293b" fontSize="13" fontWeight="800">Slim · 60 cm</text>
        </g>
      </>,
      ["Both carts", "Test 80 cm", "Test 60 cm"],
    );
  }

  // Seating & team photo: Days 23, 25
  if (day === 23 || day === 25) {
    const seats = day === 23 ? (revealed ? 15 : 18) : revealed ? 13 : 10;
    return wrap(
      day === 23 ? "18 guests vs table seats" : "2 rows for 13 players",
      <>
        <text x="24" y="28" fill="#1e293b" fontSize="13" fontWeight="800">
          {day === 23
            ? revealed
              ? "Table fits 15 seats — 3 of 18 guests have NO seat!"
              : "18 guests want to eat together at one table"
            : revealed
              ? "Front row: 6 seats + Back row: 7 seats = 13 players"
              : "Team photo: 13 players in 2 rows"}
        </text>
        {Array.from({ length: day === 23 ? 18 : 13 }, (_, i) => {
          const row = day === 23 ? Math.floor(i / 9) : i < 6 ? 0 : 1;
          const col = day === 23 ? i % 9 : i < 6 ? i : i - 6;
          const x = 32 + col * (day === 23 ? 44 : 56);
          const y = 46 + row * 40;
          const missing = day === 23 && revealed && i >= 15;
          const dim = (focus === 1 && row !== 0) || (focus === 2 && row !== 1);
          return (
            <g key={i} opacity={dim ? 0.25 : 1} style={{ transition: "opacity 0.2s ease" }}>
              <rect
                x={x}
                y={y}
                width="34"
                height="28"
                rx="8"
                fill={missing ? "#fecaca" : "#0d9488"}
                stroke={missing ? "#dc2626" : "#0f766e"}
                strokeWidth="2"
              />
              <text x={x + 17} y={y + 19} textAnchor="middle" fill={missing ? "#991b1b" : "#fff"} fontSize="11" fontWeight="800">
                {missing ? "!" : i + 1}
              </text>
            </g>
          );
        })}
        {seats > 0 && <text x="24" y="138" fill="#64748b" fontSize="11" fontWeight="700">{revealed ? "" : "Open Facts to count seats."}</text>}
      </>,
      ["All seats", "Row 1", "Row 2"],
    );
  }

  // Generic crisp visual comparison card for remaining detective cases (2,6,7,8,9,10,11,12,13,14,15,21,28)
  const badges: Record<number, [string, string, string]> = {
    2: ["Paw prints outside", revealed ? "Big dog stayed inside" : "Big dog: ?", revealed ? "Cat & puppy unaccounted" : "Others: ?"],
    6: ["Chalk line stops at gate", revealed ? "Full line before rain" : "Before rain: ?", revealed ? "Dry under bench intact" : "After rain: ?"],
    7: ["Empty bird feeder", revealed ? "Lid has tiny holes" : "Wind?", revealed ? "Camera: sparrows ate all" : "Birds?"],
    8: ["Red marks in class", revealed ? "Rained before class" : "Red soil?", revealed ? "Open paint box too!" : "Paint?"],
    9: ["Hole in spider web", revealed ? "Twig in the hole" : "Bird?", revealed ? "Video shows twig falling" : "Twig?"],
    10: ["Water drops on glass", revealed ? "Inside wipe: wet" : "Inside?", revealed ? "Outside wipe: dry!" : "Outside?"],
    11: ["Two drums played", revealed ? "Red: 4 equal beats" : "Red: ? beats", revealed ? "Blue: 6 equal beats" : "Blue: ? beats"],
    12: ["Pole shadow photos", revealed ? "Left shadow longer" : "Shadows", revealed ? "Different times of day!" : "Time of photo: ?"],
    13: ["Wide vs tall jar", revealed ? "Wide: 8 small cups" : "Wide: ? cups", revealed ? "Tall: 6 small cups" : "Tall: ? cups"],
    14: ["Asha vs Ali walking", revealed ? "Asha: 60 m / min" : "Asha: ? / min", revealed ? "Ali: 40 m / min" : "Ali: ? / min"],
    15: ["Doorbell vs cycle bell", revealed ? "Doorbell near seat" : "Distance 1: ?", revealed ? "Cycle bell far away!" : "Distance 2: ?"],
    21: ["₹30 budget · 3 friends", revealed ? "A: 3 bananas = ₹27" : "Basket A: ?", revealed ? "B: 2 apples = ₹28" : "Basket B: ?"],
    28: ["Amol won in new shoes", revealed ? "Wore new shoes" : "New shoes", revealed ? "Also trained 6 weeks!" : "Training: ?"],
  };
  const info = badges[day];
  if (!info) return null;

  return wrap(
    info[0],
    <>
      <text x="230" y="28" textAnchor="middle" fill="#1e293b" fontSize="14" fontWeight="800">
        {info[0]}
      </text>
      <g opacity={focus === 2 ? 0.3 : 1} style={{ transition: "opacity 0.2s ease" }}>
        <rect x="24" y="48" width="194" height="72" rx="14" fill={revealed ? "#eef2ff" : "#fff"} stroke={revealed ? "#4f46e5" : "#cbd5e1"} strokeWidth={focus === 1 ? 4 : 2.5} />
        <text x="121" y="72" textAnchor="middle" fill="#4f46e5" fontSize="11" fontWeight="800">CLUE 1</text>
        <text x="121" y="96" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800">{info[1]}</text>
      </g>

      <g opacity={focus === 1 ? 0.3 : 1} style={{ transition: "opacity 0.2s ease" }}>
        <rect x="242" y="48" width="194" height="72" rx="14" fill={revealed ? "#fef3c7" : "#fff"} stroke={revealed ? "#d97706" : "#cbd5e1"} strokeWidth={focus === 2 ? 4 : 2.5} />
        <text x="339" y="72" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="800">CLUE 2</text>
        <text x="339" y="96" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800">{info[2]}</text>
      </g>

      <text x="230" y="138" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="700">
        {revealed ? "Compare both clues before choosing your final answer." : "Pick your first guess, then open Facts to reveal Clue 1 & Clue 2."}
      </text>
    </>,
    ["Both clues", "Clue 1", "Clue 2"],
  );
}
