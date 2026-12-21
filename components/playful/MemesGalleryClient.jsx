"use client";

import { useMemo, useState } from "react";
import { Check, Share2 } from "lucide-react";
import { MemeCard } from "@/components/playful/MemeCard";
import { CharacterGuide } from "@/components/playful/CharacterGuide";

const CATEGORIES = ["All", "Schools", "Real Estate", "AI", "Web Development", "Agency Life"];

export function MemesGalleryClient({ memes }) {
  const [cat, setCat] = useState("All");
  const [copiedIdx, setCopiedIdx] = useState(null);

  const filtered = useMemo(
    () => (cat === "All" ? memes : memes.filter((m) => m.tag === cat)),
    [memes, cat]
  );

  const handleShare = async (m, idx) => {
    const url = typeof window !== "undefined" ? `${window.location.origin}/memes` : "https://gozepra.tech/memes";
    const text = `${m.topText} — ${m.bottomText}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Zepra Tech Meme", text, url });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(`${text} (${url})`);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {}
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                cat === c
                  ? "border-slate-900 bg-slate-900 text-white shadow-[2px_2px_0px_#2563eb]"
                  : "border-slate-300 bg-white text-slate-700 hover:border-blue-400"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <CharacterGuide
          avatarId={11}
          name="Meme Curator"
          sticker="SHARE"
          badge="😂"
          align="right"
          message="Filter by Schools, Real Estate, or AI—and click Share on any card to send it to your team!"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((m, idx) => (
          <div key={m.topText} className="flex flex-col gap-2">
            <MemeCard {...m} className="zep-wobble" />
            <button
              type="button"
              onClick={() => handleShare(m, idx)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-bold text-slate-700 shadow-sm transition hover:border-blue-500 hover:text-blue-600"
            >
              {copiedIdx === idx ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Copied link!</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Share meme</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
