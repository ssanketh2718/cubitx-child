import { useId } from "react";

export function Lantern({ lit = true }: { lit?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 100 142" fill="none">
      <path d="M50 24V0M50 104v26" stroke="#ffca7e" strokeWidth="3" />
      <path d="M46 123h8l4 17H42Z" fill="#ff7155" />
      <rect
        x="10"
        y="21"
        width="80"
        height="88"
        rx="34"
        fill={lit ? "#ff963c" : "#425397"}
        stroke={lit ? "#ffd778" : "#a2bbdf"}
        strokeWidth="3"
      />
      <ellipse
        cx="50"
        cy="65"
        rx="26"
        ry="44"
        fill={lit ? "#ffcf56" : "#5367a5"}
      />
      <path
        d="M50 22v85M13 50h74M11 65h78M13 80h74"
        stroke="#30296f"
        opacity=".15"
        strokeWidth="2"
      />
      <path
        d="M29 22h42M29 108h42"
        stroke="#d85845"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        fill={lit ? "#fffad7" : "#bac6ec"}
        d="M50 42l6 16 14 7-14 6-6 17-6-17-14-6 14-7Z"
      />
    </svg>
  );
}

export function Valley({
  fox = false,
  bare = false,
}: {
  fox?: boolean;
  bare?: boolean;
}) {
  const id = useId();
  return (
    <svg
      className="cx-valley"
      aria-hidden
      viewBox="0 0 760 460"
      preserveAspectRatio="xMaxYMax slice"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor="#20235c" />
          <stop offset=".53" stopColor="#4c59aa" />
          <stop offset="1" stopColor="#f5a5ad" />
        </linearGradient>
        <linearGradient id={id + "a"} x2=".2" y2="1">
          <stop stopColor="#ffb456" />
          <stop offset="1" stopColor="#ed592f" />
        </linearGradient>
      </defs>
      <rect width="760" height="460" fill={"url(#" + id + ")"} />
      {Array.from({ length: 79 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 157) % 756}
          cy={(i * i * 13) % 282}
          r={i % 5 === 0 ? 1.9 : 0.9}
          fill="#ffedc3"
          opacity=".75"
        />
      ))}
      <circle cx="621" cy="105" r="93" fill="#fff4c7" opacity=".08" />
      <circle cx="621" cy="105" r="70" fill="#fff4c7" opacity=".12" />
      <circle cx="621" cy="105" r="56" fill="#fff0be" />
      <path
        d="M120 257L315 119 418 228 508 166 578 229 684 135 800 216V460H0"
        fill="#545fae"
      />
      <path
        d="M600 209l84-74 61 43-46-12-7 15-18-17Z M247 168l68-49 51 54-54-24-20 18-4-11Z"
        fill="#a4b3ee"
      />
      <path d="M0 325Q160 158 316 295T768 211V461H0" fill="#393f84" />
      <path d="M0 404Q170 233 411 312T760 239V460H0" fill="#273061" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <g
          key={i}
          transform={
            "translate(" +
            (510 + 29 * i) +
            " " +
            (336 - i * i * 1.45) +
            ") scale(.8)"
          }
        >
          <path d="M0 0V-26L15-41 30-26V0" fill="#394584" />
          <path
            d="M-4-24L15-44 34-24"
            fill="none"
            stroke="#df8185"
            strokeWidth="5"
          />
          <path d="M6-17h7v10H6zm12 0h6v10h-6z" fill="#ffd686" />
        </g>
      ))}
      <path d="M0 398Q312 303 492 353T790 309V460H0" fill="#151f4c" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path
          key={i}
          transform={
            "translate(" +
            (600 + i * 24) +
            " " +
            (422 - i * 6) +
            ") scale(" +
            (0.45 + i * 0.12) +
            ")"
          }
          d="M0-110L-21-60H-12L-34-22H-21L-48 23H48L21-22H34L12-60H21Z"
          fill="#121d42"
        />
      ))}
      {fox && (
        <g>
          {!bare && (
            <>
              {" "}
              <path
                d="M145 5Q446 121 758 21"
                fill="none"
                stroke="#151c41"
                strokeWidth="4"
              />
              {[231, 336, 510, 727].map((x, i) => (
                <g
                  key={x}
                  transform={
                    "translate(" +
                    x +
                    " " +
                    [33, 52, 56, 29][i] +
                    ") scale(" +
                    [0.63, 0.4, 0.52, 0.8][i] +
                    ")"
                  }
                >
                  <circle cy="65" r="82" fill="#ffca67" opacity=".12" />
                  <LanternArt />
                </g>
              ))}
            </>
          )}
          <g
            transform={
              bare
                ? "translate(270 140) scale(.86) rotate(-6 140 155)"
                : "translate(277 105) rotate(-6 140 155)"
            }
          >
            <path
              d="M203 325Q291 326 318 239Q396 338 274 383H187"
              fill="#f68636"
            />
            <path d="M300 278l18-39q27 34 22 67" fill="#fff0c9" />
            <path
              d="M48 382Q45 233 130 214Q231 203 241 382"
              fill={"url(#" + id + "a)"}
            />
            <path
              d="M59 135Q17 90 39 10Q111 25 131 98M174 88Q203 22 258 18Q281 84 235 147"
              fill="#ff903d"
              stroke="#ffac59"
              strokeWidth="10"
              strokeLinejoin="round"
            />
            <path
              d="M56 95L52 38 104 85M207 82L244 43 240 107"
              fill="#713641"
            />
            <path
              d="M12 185Q23 60 146 64Q254 59 283 194L257 189 270 208Q227 258 138 253Q45 250 10 201L30 195Z"
              fill={"url(#" + id + "a)"}
            />
            <path
              d="M16 198Q41 122 141 189Q210 114 269 201Q224 259 142 256Q56 250 16 198"
              fill="#fff1d2"
            />
            <g fill="#251f38">
              {[82, 199].map((x) => (
                <g key={x}>
                  <ellipse cx={x} cy={163} rx={14} ry={18} />
                  <circle cx={x + 4} cy={155} r={5} fill="white" />
                  <ellipse cx={x} cy="192" rx="13" ry="6" fill="#ffb490" />
                </g>
              ))}
              <path d="M128 183Q139 178 153 183Q142 206 128 183" />
            </g>
            <path
              d="M127 202Q140 217 154 202"
              stroke="#432b38"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M194 260q34 28 91 12l-9 37 21 18q-74 30-111-50"
              fill="#009d9d"
            />
            <path
              d="M55 247Q140 279 225 243"
              stroke="#16cabb"
              strokeWidth="32"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M51 302Q140 250 218 302L207 374H72Z"
              fill="#ffe5a9"
              stroke="#d99559"
              strokeWidth="4"
            />
            <path
              d="M92 335q24-45 49-13t48-13"
              stroke="#ca6345"
              strokeWidth="4"
              strokeDasharray="6 5"
              fill="none"
            />
            <ellipse cx="64" cy="318" rx="28" ry="25" fill="#653b41" />
            <ellipse cx="217" cy="318" rx="28" ry="25" fill="#653b41" />
          </g>
        </g>
      )}
    </svg>
  );
}
function LanternArt() {
  return (
    <g transform="translate(-50 0)">
      <svg width="100" height="142">
        <Lantern />
      </svg>
    </g>
  );
}
export function Tile({ kind }: { kind: string }) {
  return (
    <svg aria-hidden viewBox="0 0 320 160" width="100%">
      {kind === "crossing" ? (
        <>
          <path fill="#47b4b5" d="M55 0H286Q197 68 292 160H40Q140 61 55 0" />
          <path
            d="M117 36h40m56 99h-42m-46-10H90m123-88h-23"
            stroke="#aaffea"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d="M108 83H232L211 111H130Z" fill="#954635" />
          <path d="M109 83h120" stroke="#ffbd5e" strokeWidth="9" />
          <path d="M161 80V14L210 69H161" fill="#fff7df" />
          <path d="M151 35L123 71H151" fill="#ff7653" />
        </>
      ) : kind === "balance" ? (
        <>
          <path d="M130 134L160 55L190 134" fill="#614c9b" />
          <g transform="rotate(-9 160 76)">
            <rect x="52" y="68" width="216" height="15" rx="7" fill="#392f64" />
            <circle cx="95" cy="44" r="24" fill="#f1634d" />
            <rect x="196" y="19" width="49" height="49" fill="#ffa921" rx="9" />
          </g>
          <circle cx="160" cy="76" r="5" fill="white" />
        </>
      ) : kind === "earth" ? (
        <>
          <circle cx="159" cy="79" r="66" fill="#4aa2f3" />
          <path
            d="M105 44l48-21 33 28-18 21-8 12-43-12 18 30-7 25-22-26Z"
            fill="#96e693"
          />
          <path d="M159 13a66 66 0 0 1 0 132Z" fill="#142658" opacity=".73" />
          <circle cx="53" cy="52" r="22" fill="#ffc944" />
        </>
      ) : (
        <>
          <circle cx="150" cy="87" r="48" fill="#ffbc35" />
          <ellipse
            cx="157"
            cy="86"
            rx="119"
            ry="36"
            transform="rotate(-19 157 86)"
            fill="none"
            stroke="#fff"
            strokeWidth="3"
          />
          <circle cx="245" cy="78" r="20" fill="#6379ed" />
          <circle cx="94" cy="120" r="11" fill="#ef6451" />
        </>
      )}
    </svg>
  );
}
