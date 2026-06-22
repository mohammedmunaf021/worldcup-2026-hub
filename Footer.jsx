export default function Footer() {
  return (
    <footer className="border-t border-line mt-20">
      <div className="max-w-[1400px] mx-auto px-5 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="font-score text-lg text-gold-soft">26</span>
          <span className="font-mono text-[10px] tracking-[0.15em] text-mist uppercase">
            World Cup Atlas &amp; Tracker — unofficial fan project
          </span>
        </div>
        <p className="font-mono text-[10px] text-mist/70 tracking-wide text-center md:text-right">
          Not affiliated with FIFA. Team, venue, and schedule data reflects the official
          draw and tournament structure. Live figures are illustrative.
        </p>
      </div>
    </footer>
  );
}
