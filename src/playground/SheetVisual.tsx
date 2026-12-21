/**
 * Bespoke visual SVG diagram models for all 25 Class 5–10 Maths Thinking Sheets.
 * Visualizes ONLY the given problem setup (never reveals the final answer).
 */
export function SheetVisual({ grade, index, step = 0 }: { grade: number; index: number; step?: number }) {
  const wrap = (label: string, body: React.ReactNode) => (
    <figure className="cxSheetViz" aria-label={label}>
      <svg viewBox="0 0 460 118" width="100%" role="img" aria-label={label}>
        <rect width="460" height="118" rx="14" fill="#f3f6ff" />
        {body}
      </svg>
    </figure>
  );

  // Class 5
  if (grade === 5 && index === 0) {
    return wrap(
      "12 equal pieces tray model",
      <>
        <text x="230" y="24" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="800">
          One tray: 12 equal pieces (Asha eats 1/3, Om eats 1/4)
        </text>
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`translate(${50 + (i % 6) * 60}, ${36 + Math.floor(i / 6) * 34})`}>
            <rect width="52" height="28" rx="6" fill="#ffffff" stroke="#4f46e5" strokeWidth="2" />
            <text x="26" y="18" textAnchor="middle" fill="#4338ca" fontSize="11" fontWeight="800">{i + 1}</text>
          </g>
        ))}
      </>,
    );
  }
  if (grade === 5 && index === 1) {
    const label = step
      ? "Each tile is one square metre. A is 8 by 4. B is 6 by 6."
      : "A has two 8 m sides and two equal unknown sides. B has four equal sides.";
    return (
      <figure className="cxSheetViz" style={{ margin: "12px 0" }}>
        <svg viewBox="0 0 380 196" role="img" width="100%" aria-label={label}>
          {([
            [8, 4, 22, 65],
            [6, 6, 246, 47],
          ] as const).map(([w, h, x, y], i) => (
            <g key={i} fontSize="16" textAnchor="middle" fontWeight="700" fill="#18395a">
              <text x={x + 9 * w} y="20">{i ? "B · Square" : "A · Rectangle"}</text>
              <rect
                x={x}
                y={y}
                width={18 * w}
                height={18 * h}
                fill={i ? "#fef3c7" : "#dcfce7"}
                stroke={i ? "#ab580b" : "#15803d"}
                strokeWidth="2"
              />
              {step > 0 &&
                Array.from({ length: w * h }, (_, k) => (
                  <rect
                    key={k}
                    x={x + 18 * (k % w)}
                    y={y + 18 * Math.floor(k / w)}
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#355269"
                    strokeOpacity=".45"
                  />
                ))}
              <text x={x + w * 9} y={y - 7}>{i ? (step ? "6 m" : "? m") : "8 m"}</text>
              <text x={x + w * 9} y={y + 18 * h + 18}>{i ? (step ? "6 m" : "? m") : "8 m"}</text>
              {!i &&
                [x - 11, x + 18 * w + 11].map((pos) => (
                  <text key={pos} transform={`translate(${pos},${y + 9 * h}) rotate(-90)`} dy="5">
                    {step ? "4 m" : "? m"}
                  </text>
                ))}
            </g>
          ))}
        </svg>
        <figcaption>
          {step
            ? "Each small square covers 1 m²."
            : "Follow the edge of each garden. The fence goes all the way around."}
        </figcaption>
      </figure>
    );
  }
  if (grade === 5 && index === 2) {
    return wrap(
      "Stationery bill against ₹100 note",
      <>
        <rect x="26" y="22" width="190" height="74" rx="12" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
        <text x="121" y="48" textAnchor="middle" fill="#1e293b" fontSize="13" fontWeight="800">4 pencils × ₹12</text>
        <text x="121" y="74" textAnchor="middle" fill="#1e293b" fontSize="13" fontWeight="800">3 erasers × ₹7</text>
        <text x="234" y="65" textAnchor="middle" fill="#4f46e5" fontSize="22" fontWeight="900">vs</text>
        <rect x="252" y="28" width="182" height="62" rx="12" fill="#dcfce7" stroke="#0e9f6e" strokeWidth="2.5" />
        <text x="343" y="66" textAnchor="middle" fill="#065f46" fontSize="20" fontWeight="900">₹100 note</text>
      </>,
    );
  }
  if (grade === 5 && index === 3) {
    return wrap(
      "Pune to Lonavala bus comparison timeline",
      <>
        <text x="24" y="24" fill="#1e293b" fontSize="12" fontWeight="800">Start clock: 7:40 AM (Pune → Lonavala)</text>
        <rect x="24" y="40" width="240" height="24" rx="8" fill="#4f46e5" />
        <rect x="268" y="40" width="54" height="24" rx="8" fill="#f59e0b" />
        <text x="144" y="56" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">Bus 1: 95 min drive</text>
        <text x="295" y="56" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">+15</text>
        <rect x="24" y="76" width="66" height="24" rx="8" fill="#cbd5e1" />
        <rect x="94" y="76" width="215" height="24" rx="8" fill="#0d9488" />
        <text x="57" y="92" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="800">+20 delay</text>
        <text x="201" y="92" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">Bus 2: 85 min non-stop</text>
      </>,
    );
  }

  // Class 6
  if (grade === 6 && index === 0) {
    return wrap(
      "24 m kite roll strip",
      <>
        <text x="230" y="26" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="800">Total roll = 24 m</text>
        <rect x="30" y="42" width="133" height="38" rx="8" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
        <text x="96" y="65" textAnchor="middle" fill="#78350f" fontSize="12" fontWeight="800">Kabir: 1/3 of roll</text>
        <rect x="167" y="42" width="263" height="38" rx="8" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2" strokeDasharray="5 3" />
        <text x="298" y="65" textAnchor="middle" fill="#312e81" fontSize="12" fontWeight="800">Remainder — Meera takes half</text>
      </>,
    );
  }
  if (grade === 6 && index === 1) {
    return wrap(
      "9 m by 6 m court with 1 m inside path",
      <>
        <rect x="115" y="16" width="230" height="88" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
        <rect x="145" y="34" width="170" height="52" rx="4" fill="#bbf7d0" stroke="#15803d" strokeWidth="2" />
        <text x="230" y="64" textAnchor="middle" fill="#14532d" fontSize="12" fontWeight="800">Play area (? × ?)</text>
        <text x="230" y="12" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="800">9 m (outer)</text>
        <text x="96" y="64" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="800">6 m</text>
        <text x="366" y="64" fill="#92400e" fontSize="11" fontWeight="700">1 m path</text>
      </>,
    );
  }
  if (grade === 6 && index === 2) {
    return wrap(
      "Orange squash 2 to 5 ratio model",
      <>
        <text x="230" y="24" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="800">1 jug recipe = 7 cups (2 syrup : 5 water)</text>
        {[0, 1].map((k) => (
          <rect key={"s" + k} x={60 + k * 44} y="42" width="36" height="54" rx="8" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
        ))}
        <text x="166" y="74" textAnchor="middle" fill="#334155" fontSize="18" fontWeight="900">:</text>
        {[0, 1, 2, 3, 4].map((k) => (
          <rect key={"w" + k} x={186 + k * 44} y="42" width="36" height="54" rx="8" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="2" />
        ))}
      </>,
    );
  }
  if (grade === 6 && index === 3) {
    return wrap(
      "Lift vertical floors from -2 to +4",
      <>
        <line x1="60" y1="66" x2="400" y2="66" stroke="#334155" strokeWidth="3" />
        {[-2, -1, 0, 1, 2, 3, 4].map((f, k) => {
          const x = 60 + k * 56.6;
          return (
            <g key={f}>
              <line x1={x} y1="54" x2={x} y2="78" stroke="#334155" strokeWidth="2.5" />
              <circle cx={x} cy="66" r={f === 4 ? 10 : 5} fill={f === 4 ? "#4f46e5" : "#94a3b8"} />
              <text x={x} y="98" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="800">{f}</text>
            </g>
          );
        })}
        <text x="230" y="28" textAnchor="middle" fill="#4338ca" fontSize="12" fontWeight="800">Start at 4 → down 6 → up 5</text>
      </>,
    );
  }

  // Fallback crisp visual equation/diagram cards for Classes 7–10
  const data: Record<string, { title: string; left: string; mid: string; right: string }> = {
    "7-0": { title: "Matchstick squares sharing 1 side", left: "1 sq = 4", mid: "+3 each", right: "8 sq = ?" },
    "7-1": { title: "3 litres milk (750 ml per batch)", left: "3,000 ml", mid: "÷ 750 ml", right: "Save 500 ml" },
    "7-2": { title: "3 equal ribbons + 7 cm knot = 52 cm", left: "r + r + r", mid: "+ 7 cm", right: "= 52 cm" },
    "7-3": { title: "Cost → Mark-up → Discount flow", left: "₹400 cost", mid: "+25%", right: "− ₹60 off" },
    "8-0": { title: "144-tile square + 1 tile border", left: "12 × 12", mid: "+ border", right: "? × ?" },
    "8-1": { title: "Same perimeter (80 m), different shapes", left: "20 × 20", mid: "vs", right: "23 × 17" },
    "8-2": { title: "₹1,000 at 10% for 2 years", left: "Year 1: same", mid: "Year 2", right: "SI vs CI" },
    "8-3": { title: "Age sum bar (+6 years for BOTH)", left: "Brother: b", mid: "Asha: b+4", right: "In 6 yr = 38" },
    "9-0": { title: "Garden (x+2)(x+5) minus 10 m² path", left: "x + 2 m", mid: "x + 5 m", right: "− 10 m²" },
    "9-1": { title: "₹20 & ₹35 tickets totalling ₹280", left: "₹20 × a", mid: "+", right: "₹35 × b = ₹280" },
    "9-2": { title: "Right triangle park (6-8-10 m)", left: "Base 8 m", mid: "Height 6 m", right: "Sides × 2?" },
    "9-3": { title: "Open water tank (no top lid)", left: "4 m × 3 m", mid: "Height 2 m", right: "5 faces" },
    "10-0": { title: "Two stationery bills", left: "2N + 3P = ₹96", mid: "|", right: "3N + 2P = ₹104" },
    "10-1": { title: "Auditorium arithmetic progression", left: "Row 1: 12", mid: "+3 / row", right: "Row 10 = ?" },
    "10-2": { title: "Garden area = 40 m²", left: "Width: w", mid: "Length: w+3", right: "Area = 40 m²" },
    "10-3": { title: "Similar shadows at the same moment", left: "6 m : 4 m", mid: "=", right: "? m : 16 m" },
    "10-4": { title: "Class test scores & target mean", left: "60, 70, 80, 90", mid: "+ 5th", right: "Mean = 78" },
  };
  const d = data[`${grade}-${index}`];
  if (!d) return null;
  return wrap(
    d.title,
    <>
      <text x="230" y="26" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="800">{d.title}</text>
      <rect x="26" y="42" width="142" height="52" rx="12" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
      <text x="97" y="73" textAnchor="middle" fill="#312e81" fontSize="13" fontWeight="800">{d.left}</text>
      <text x="230" y="74" textAnchor="middle" fill="#4f46e5" fontSize="14" fontWeight="900">{d.mid}</text>
      <rect x="292" y="42" width="142" height="52" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <text x="363" y="73" textAnchor="middle" fill="#78350f" fontSize="13" fontWeight="800">{d.right}</text>
    </>,
  );
}
