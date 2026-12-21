"use client";

export function MarqueeTicker({ items = [], label = "ZEP SAYS", className = "" }) {
  if (!items.length) return null;
  const loop = [...items, ...items];

  return (
    <div
      className={`relative overflow-hidden border-y border-blue-200 bg-blue-50/80 py-2.5 text-slate-800 ${className}`}
    >
      <div className="flex w-max items-center gap-8 animate-marquee-left [animation-duration:45s] hover:[animation-play-state:paused] motion-reduce:[animation:none]">
        {loop.map((text, idx) => (
          <div key={`${idx}-${text.slice(0, 12)}`} className="inline-flex shrink-0 items-center gap-3 text-xs font-semibold sm:text-sm">
            <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
              {label}
            </span>
            <span>{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
