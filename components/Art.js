const TONES = {
  choc: { a: "#5a3326", b: "#7a4a38", c: "#f6d9c4", bg: "linear-gradient(150deg,#ffe6d6,#ffd2c0)" },
  red: { a: "#b3263f", b: "#d1455c", c: "#fff4ee", bg: "linear-gradient(150deg,#ffe0e4,#ffc9d2)" },
  fruit: { a: "#f2c98a", b: "#f8e0b5", c: "#fff8ef", bg: "linear-gradient(150deg,#fff0d4,#ffe0c2)" },
  pink: { a: "#ee8aa3", b: "#f6adbf", c: "#fff4f4", bg: "linear-gradient(150deg,#ffe8ee,#ffd6e0)" },
};
export const toneBg = (t) => (TONES[t] || TONES.choc).bg;

export function Art({ kind = "cake", tone = "choc", className = "" }) {
  const t = TONES[tone] || TONES.choc;
  if (kind === "cupcake")
    return (
      <svg viewBox="0 0 200 200" className={className} aria-hidden>
        <path d="M45 105 L58 175 Q100 188 142 175 L155 105Z" fill="#e7b982" />
        {[70, 85, 100, 115, 130].map((x) => <path key={x} d={`M${x} 108 L${x - 3 + (x - 100) * 0.1} 178`} stroke="#d19a62" strokeWidth="3" />)}
        <path d="M40 108 Q38 78 70 74 Q66 48 100 48 Q134 48 130 74 Q162 78 160 108Z" fill={t.a} />
        <path d="M70 74 Q100 84 130 74" stroke={t.c} strokeWidth="3" fill="none" opacity=".6" />
        <circle cx="100" cy="38" r="11" fill="#c9304e" /><path d="M100 28 Q106 18 114 20" stroke="#4b7a3b" strokeWidth="3" fill="none" />
        {[[70, 92, "#fff"], [100, 96, "#ffd36b"], [128, 92, "#fff"], [85, 62, "#ffd36b"], [118, 64, "#fff"]].map(([x, y, c], i) => <rect key={i} x={x} y={y} width="10" height="4" rx="2" fill={c} transform={`rotate(${i * 37} ${x} ${y})`} />)}
      </svg>
    );
  if (kind === "coffee")
    return (
      <svg viewBox="0 0 200 200" className={className} aria-hidden>
        <ellipse cx="100" cy="172" rx="78" ry="14" fill="#3b2219" opacity=".12" />
        <ellipse cx="100" cy="160" rx="72" ry="14" fill="#fff" /><ellipse cx="100" cy="156" rx="72" ry="13" fill="#f3e6dc" />
        <path d="M54 76 H146 L138 140 Q100 158 62 140Z" fill="#fff" stroke="#ead9cc" strokeWidth="3" />
        <path d="M146 88 Q178 88 172 114 Q166 130 140 128" stroke="#fff" strokeWidth="9" fill="none" />
        <ellipse cx="100" cy="78" rx="46" ry="9" fill="#6b3f2a" /><path d="M80 78 Q100 70 120 78 Q100 86 80 78" fill="#e9c8a5" />
        <path className="steam" d="M82 56 Q74 44 84 32 M104 54 Q96 42 106 28 M124 56 Q116 44 126 34" stroke={t.b} strokeWidth="4" strokeLinecap="round" fill="none" opacity=".5" />
      </svg>
    );
  if (kind === "cookie")
    return (
      <svg viewBox="0 0 200 200" className={className} aria-hidden>
        <circle cx="78" cy="100" r="54" fill="#d9a35b" /><circle cx="78" cy="100" r="54" fill="none" stroke="#c0883f" strokeWidth="4" />
        {[[58, 80], [90, 70], [96, 108], [62, 116], [80, 92], [104, 90]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="8" ry="6" fill="#4a2a1d" transform={`rotate(${i * 30} ${x} ${y})`} />)}
        <rect x="110" y="86" width="74" height="74" rx="10" fill="#4a2a1d" transform="rotate(10 147 123)" />
        <rect x="118" y="94" width="58" height="22" rx="6" fill="#6b4030" transform="rotate(10 147 123)" />
        <rect x="124" y="124" width="46" height="8" rx="4" fill="#fff4ee" opacity=".7" transform="rotate(10 147 123)" />
      </svg>
    );
  const fruit = tone === "fruit";
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <ellipse cx="100" cy="176" rx="82" ry="12" fill="#3b2219" opacity=".12" />
      <ellipse cx="100" cy="166" rx="84" ry="14" fill="#fff" />
      <path d="M32 112 V150 Q100 178 168 150 V112Z" fill={t.a} />
      <path d="M32 112 V128 Q100 150 168 128 V112Z" fill={t.c} opacity=".9" />
      <ellipse cx="100" cy="112" rx="68" ry="20" fill={t.b} />
      <path d="M54 84 V112 Q100 134 146 112 V84Z" fill={t.a} />
      <path d="M54 84 V96 Q100 114 146 96 V84Z" fill={t.c} opacity=".9" />
      <ellipse cx="100" cy="84" rx="46" ry="14" fill={t.b} />
      <path d="M62 84 Q66 100 72 90 Q76 108 84 92 Q92 112 100 92 Q108 110 116 92 Q124 106 128 90 Q134 100 138 84" fill={t.c} opacity=".85" />
      {fruit ? (<>
        <circle cx="86" cy="72" r="10" fill="#e5334f" /><circle cx="108" cy="70" r="9" fill="#7a3fa0" /><circle cx="120" cy="76" r="7" fill="#f59a23" /><path d="M94 66 Q100 58 108 62" stroke="#4b7a3b" strokeWidth="3" fill="none" />
      </>) : (<>
        <circle cx="100" cy="72" r="11" fill="#c9304e" /><path d="M100 62 Q104 52 112 54" stroke="#4b7a3b" strokeWidth="3" fill="none" />
        <circle cx="80" cy="80" r="5" fill="#ffd36b" /><circle cx="122" cy="80" r="5" fill="#ffd36b" />
      </>)}
    </svg>
  );
}

