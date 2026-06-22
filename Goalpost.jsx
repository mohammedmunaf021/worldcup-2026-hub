export default function Goalpost() {
  return (
    <svg
      viewBox="0 0 400 200"
      className="absolute inset-0 w-full h-full pointer-events-none"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id="net" width="14" height="14" patternUnits="userSpaceOnUse">
          <path
            d="M0 0 L14 14 M14 0 L0 14"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="0.6"
          />
        </pattern>
      </defs>

      {/* Net backdrop */}
      <rect x="14" y="10" width="372" height="150" fill="url(#net)" />

      {/* Posts */}
      <rect x="10" y="6" width="8" height="160" fill="#f3f1e7" />
      <rect x="382" y="6" width="8" height="160" fill="#f3f1e7" />
      <rect x="6" y="2" width="388" height="8" fill="#f3f1e7" />
    </svg>
  );
}
