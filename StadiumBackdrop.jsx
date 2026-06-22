// A stylized stadium backdrop — tiered stands with a crowd-texture pattern,
// floodlight glow, and a subtle scoreboard glow. Built entirely from SVG/CSS,
// no real branding or imagery.

export default function StadiumBackdrop({ celebrating }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Sky gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, #06110d 0%, #0a1b14 45%, #0c1c13 100%)",
        }}
      />

      {/* Floodlight glows */}
      <div
        className="absolute -top-10 left-[8%] w-40 h-40 rounded-full blur-3xl transition-opacity duration-500"
        style={{
          background: "radial-gradient(circle, rgba(243,241,231,0.35), transparent 70%)",
          opacity: celebrating ? 0.9 : 0.4,
        }}
      />
      <div
        className="absolute -top-10 right-[8%] w-40 h-40 rounded-full blur-3xl transition-opacity duration-500"
        style={{
          background: "radial-gradient(circle, rgba(243,241,231,0.35), transparent 70%)",
          opacity: celebrating ? 0.9 : 0.4,
        }}
      />

      {/* Tiered stands with a crowd-texture dot pattern */}
      <svg viewBox="0 0 400 120" className="absolute top-0 left-0 w-full h-[34%]" preserveAspectRatio="none">
        <defs>
          <pattern id="crowd" width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.4" fill="rgba(230,225,210,0.18)" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="400" height="45" fill="#16241c" />
        <rect x="0" y="0" width="400" height="45" fill="url(#crowd)" />
        <rect x="0" y="45" width="400" height="35" fill="#101d16" />
        <rect x="0" y="45" width="400" height="35" fill="url(#crowd)" />
      </svg>

      {/* Confetti burst on celebration */}
      {celebrating && (
        <div className="absolute inset-0">
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className="absolute rounded-sm animate-confetti"
              style={{
                left: `${(i * 4.3) % 100}%`,
                top: "-5%",
                width: 6,
                height: 10,
                background: i % 3 === 0 ? "#c9a449" : i % 3 === 1 ? "#e3c878" : "#f3f1e7",
                animationDelay: `${(i % 8) * 0.07}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
