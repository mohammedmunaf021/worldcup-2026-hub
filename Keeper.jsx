// An original, stylized goalkeeper character — confident stance, athletic
// build, sharp focus. Not based on any real person's likeness; built from
// scratch as an illustrative figure for this game.

export default function Keeper({ diving, ready }) {
  const armRotate =
    diving === "left" ? -34 : diving === "right" ? 34 : ready ? -8 : 0;

  return (
    <svg viewBox="0 0 70 100" width="70" height="100" className="block overflow-visible">
      {/* Ground shadow */}
      <ellipse cx="35" cy="95" rx="22" ry="4" fill="black" opacity="0.3" />

      {/* Legs — athletic stance, slightly wider when "ready" */}
      <rect x={ready ? 18 : 22} y="62" width="9" height="28" rx="4" fill="#0f1a13" />
      <rect x={ready ? 43 : 39} y="62" width="9" height="28" rx="4" fill="#0f1a13" />
      <rect x={ready ? 15 : 20} y="86" width="16" height="7" rx="2.5" fill="#f3f1e7" />
      <rect x={ready ? 39 : 39} y="86" width="16" height="7" rx="2.5" fill="#f3f1e7" />

      {/* Torso — fitted goalkeeper kit, deep teal with gold trim (original colorway) */}
      <path d="M22 32 Q35 24 48 32 L50 64 Q35 70 20 64 Z" fill="#1d5c52" />
      <path d="M22 32 Q35 26 48 32 L47 40 Q35 44 23 40 Z" fill="#c9a449" />
      {/* Number on back/chest, small flourish */}
      <text x="35" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e3c878" fontFamily="sans-serif">
        1
      </text>

      {/* Arms — rotate outward sharply when diving, raised and tensed when "ready" */}
      <g style={{ transformOrigin: "35px 36px", transform: `rotate(${armRotate}deg)`, transition: "transform 180ms ease-out" }}>
        <rect x="6" y="30" width="17" height="10" rx="5" fill="#1d5c52" />
        <circle cx="6" cy="35" r="6.5" fill="#f3f1e7" />
      </g>
      <g style={{ transformOrigin: "35px 36px", transform: `rotate(${-armRotate}deg)`, transition: "transform 180ms ease-out" }}>
        <rect x="47" y="30" width="17" height="10" rx="5" fill="#1d5c52" />
        <circle cx="64" cy="35" r="6.5" fill="#f3f1e7" />
      </g>

      {/* Neck + head */}
      <rect x="30" y="16" width="10" height="8" fill="#c8946b" />
      <circle cx="35" cy="13" r="11" fill="#c8946b" />
      {/* Short hair */}
      <path d="M24 10 Q35 -1 46 10 Q46 4 35 3 Q24 4 24 10 Z" fill="#2b1a12" />
      {/* Focused brow */}
      <path d="M27 12 L32 11 M38 11 L43 12" stroke="#2b1a12" strokeWidth="1.4" strokeLinecap="round" />
      {/* Subtle confident half-smile */}
      <path d="M30 18 Q35 20.5 40 18" stroke="#7a4a35" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}
