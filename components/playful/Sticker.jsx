"use client";

const TONES = {
  blue: "bg-blue-600 text-white border-blue-400",
  emerald: "bg-emerald-500 text-slate-950 border-emerald-300",
  amber: "bg-amber-400 text-slate-950 border-amber-200",
  cyan: "bg-cyan-400 text-slate-950 border-cyan-200",
  rose: "bg-rose-500 text-white border-rose-300",
};

export function Sticker({
  label = "NEW",
  tone = "amber",
  rotate = "-rotate-3",
  className = "",
}) {
  return (
    <span
      className={`zep-wobble inline-flex items-center rounded-lg border-2 px-2.5 py-0.5 font-display text-[10px] font-black uppercase tracking-wider shadow-sm ${rotate} ${TONES[tone] || TONES.amber} ${className}`}
    >
      {label}
    </span>
  );
}
