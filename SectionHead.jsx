export default function SectionHead({ eyebrow, title, sub, align = "center" }) {
  const alignCls = align === "left" ? "text-left mx-0" : "text-center mx-auto";
  return (
    <div className={`max-w-2xl mb-12 ${alignCls}`}>
      {eyebrow && (
        <span className="font-mono text-[11px] tracking-[0.2em] text-gold uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-4xl md:text-5xl mt-3 text-ivory text-balance">
        {title}
      </h2>
      {sub && <p className="text-mist text-[14px] leading-relaxed mt-4">{sub}</p>}
    </div>
  );
}
