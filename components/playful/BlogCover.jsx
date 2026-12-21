"use client";

import { ZepMascot } from "./ZepMascot";
import { Sticker } from "./Sticker";

const CATEGORY_COLORS = {
  Schools: "from-emerald-600 to-teal-900",
  "Real Estate": "from-amber-600 to-slate-900",
  "AI & Automation": "from-indigo-600 to-slate-950",
  "Web & SaaS": "from-blue-600 to-slate-950",
  "Agency Life": "from-purple-600 to-slate-950",
};

export function BlogCover({
  category = "Web & SaaS",
  title = "Blog Post",
  pose = "happy",
  sticker = "GUIDE",
  className = "",
}) {
  const gradient = CATEGORY_COLORS[category] || CATEGORY_COLORS["Web & SaaS"];

  return (
    <div
      className={`relative flex aspect-[16/9] w-full items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${gradient} p-5 text-white ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"
      />
      <div className="relative z-10 max-w-[65%] space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-200">
            {category}
          </span>
          <Sticker label={sticker} tone="amber" />
        </div>
        <h3 className="font-display text-sm font-extrabold leading-snug text-white line-clamp-3 sm:text-lg">
          {title}
        </h3>
      </div>
      <div className="relative z-10 shrink-0">
        <ZepMascot pose={pose} size={84} animate={false} />
      </div>
    </div>
  );
}
