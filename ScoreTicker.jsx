const TICKER_ITEMS = [
  { a: "ARG", aGoals: 3, b: "ALG", bGoals: 0, tag: "FT" },
  { a: "CAN", aGoals: 3, b: "QAT", bGoals: 0, tag: "FT" },
  { a: "DEU", aGoals: 4, b: "CUW", bGoals: 1, tag: "FT" },
  { a: "ENG", aGoals: 4, b: "HRV", bGoals: 2, tag: "FT" },
  { a: "MEX", aGoals: 1, b: "KOR", bGoals: 0, tag: "FT" },
  { a: "USA", aGoals: 4, b: "PRY", bGoals: 1, tag: "FT" },
  { a: "BRA", aGoals: 1, b: "MAR", bGoals: 1, tag: "FT" },
  { a: "FRA", aGoals: 3, b: "SEN", bGoals: 1, tag: "FT" },
  { a: "NOR", aGoals: 4, b: "IRQ", bGoals: 1, tag: "FT" },
];

function Flag({ code }) {
  const flags = {
    ARG: "🇦🇷", ALG: "🇩🇿", CAN: "🇨🇦", QAT: "🇶🇦", DEU: "🇩🇪", CUW: "🇨🇼",
    ENG: "🏴", HRV: "🇭🇷", MEX: "🇲🇽", KOR: "🇰🇷", USA: "🇺🇸", PRY: "🇵🇾",
    BRA: "🇧🇷", MAR: "🇲🇦", FRA: "🇫🇷", SEN: "🇸🇳", NOR: "🇳🇴", IRQ: "🇮🇶",
  };
  return <span className="text-sm">{flags[code] || "🏳️"}</span>;
}

function Item({ m }) {
  return (
    <div className="flex items-center gap-2.5 font-mono text-[11px] text-mist whitespace-nowrap">
      <span className="text-gold-dim text-[9px] tracking-widest">{m.tag}</span>
      <Flag code={m.a} /> <span className="text-ivory font-semibold">{m.a}</span>
      <span className="text-gold-soft font-bold">{m.aGoals}</span>
      <span className="text-gold-dim">–</span>
      <span className="text-gold-soft font-bold">{m.bGoals}</span>
      <span className="text-ivory font-semibold">{m.b}</span> <Flag code={m.b} />
    </div>
  );
}

export default function ScoreTicker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="relative border-y border-line bg-panel/60 overflow-hidden py-2.5">
      <div className="ticker-track">
        {items.map((m, i) => (
          <Item m={m} key={i} />
        ))}
      </div>
    </div>
  );
}
