import { CONFEDERATIONS } from "../data/teams";

export default function ConfederationDot({ confederation, size = "sm" }) {
  const conf = CONFEDERATIONS[confederation];
  if (!conf) return null;
  const dim = size === "sm" ? "w-1.5 h-1.5" : "w-2.5 h-2.5";
  return (
    <span
      className={`inline-block rounded-full ${dim} shrink-0`}
      style={{ backgroundColor: conf.color }}
      title={`${conf.name} — ${conf.full}`}
    />
  );
}
