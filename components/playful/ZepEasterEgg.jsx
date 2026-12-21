"use client";

import { useState } from "react";
import { triggerConfettiBurst } from "@/components/playful/confetti";

export function ZepEasterEgg({ children, className = "" }) {
  const [clicks, setClicks] = useState(0);
  const [unlocked, setUnlocked] = useState(false);

  const handleClick = () => {
    const next = clicks + 1;
    setClicks(next);
    if (next >= 5) {
      setUnlocked(true);
      setClicks(0);
      triggerConfettiBurst();
    }
  };

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        aria-label="Zep mascot — click 5 times for a surprise"
        className="cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        {children}
      </button>
      {unlocked && (
        <div
          role="status"
          className="mt-2 rounded-xl border-2 border-slate-900 bg-amber-300 px-3 py-1.5 text-center text-xs font-extrabold text-slate-950 shadow-[3px_3px_0px_#0f172a]"
        >
          You found the secret. Your free audit is still free.
        </div>
      )}
    </div>
  );
}
