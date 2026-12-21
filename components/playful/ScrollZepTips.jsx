"use client";

import { useEffect, useState } from "react";
import { ZepMascot } from "@/components/playful/ZepMascot";

const TIPS = [
  "Tip: Every service includes full code ownership.",
  "Tip: Not sure which service fits? Ask for a free audit.",
  "Tip: We ship weekly clickable previews—no surprises.",
  "Tip: Schools & real estate teams get custom workflows.",
];

export function ScrollZepTips() {
  const [tipIndex, setTipIndex] = useState(0);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduced) return;
    setEnabled(true);

    const onScroll = () => {
      const y = window.scrollY;
      const idx = Math.min(TIPS.length - 1, Math.floor(y / 550));
      setTipIndex(idx);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!enabled) return null;

  return (
    <aside
      aria-label="Zep helpful tip"
      className="pointer-events-none fixed bottom-24 left-6 z-30 hidden max-w-[260px] items-center gap-2.5 rounded-2xl border-2 border-slate-900 bg-white p-3 shadow-[4px_4px_0px_#0f172a] xl:flex"
    >
      <ZepMascot pose="pointing" size={44} animate={false} />
      <p className="text-xs font-bold leading-snug text-slate-800">{TIPS[tipIndex]}</p>
    </aside>
  );
}
