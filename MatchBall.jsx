// An original match ball design — geometric gold-accented panels echoing the
// site's color identity. Not a reproduction of any official tournament ball.

export default function MatchBall({ size = 26, spinning }) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className="block drop-shadow-lg"
      style={{
        transition: "transform 450ms cubic-bezier(.3,.6,.4,1)",
        transform: spinning ? "rotate(420deg)" : "rotate(0deg)",
      }}
    >
      <defs>
        <radialGradient id="ballShade" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e7e3d6" />
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="19" fill="url(#ballShade)" stroke="#c9a449" strokeWidth="0.8" />
      {/* Original geometric panel motif in the site's gold accent */}
      <g fill="#16241c">
        <polygon points="20,5 26,9.5 23.5,16.5 16.5,16.5 14,9.5" />
        <polygon points="7,16 13,12.5 17.5,18.5 13.5,25.5 6.5,24" />
        <polygon points="33,16 27,12.5 22.5,18.5 26.5,25.5 33.5,24" />
        <polygon points="20,35 14,30.5 16.5,24 23.5,24 26,30.5" />
      </g>
      <g fill="#c9a449">
        <circle cx="20" cy="20" r="2.6" />
        <circle cx="20" cy="5" r="1" />
        <circle cx="33" cy="16" r="1" />
        <circle cx="26" cy="35" r="1" />
        <circle cx="7" cy="16" r="1" />
        <circle cx="14" cy="35" r="1" />
      </g>
    </svg>
  );
}
