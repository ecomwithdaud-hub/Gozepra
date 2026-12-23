"use client";

import { useState } from "react";
import { ZepMascot } from "./ZepMascot";
import { Sticker } from "./Sticker";

const CATEGORY_COLORS = {
  "Who We Are": "from-blue-700 to-slate-950",
  Schools: "from-emerald-600 to-teal-900",
  "Real Estate": "from-amber-600 to-slate-900",
  "AI & Automation": "from-indigo-600 to-slate-950",
  "Web & SaaS": "from-blue-600 to-slate-950",
  "Growth & Memes": "from-purple-600 to-slate-950",
  "Agency Life": "from-purple-600 to-slate-950",
};

const CATEGORY_FALLBACK_IMAGES = {
  "Who We Are": "/assets/img/home-hero.jpg",
  Schools: "/assets/img/schools-hero.jpg",
  "Real Estate": "/assets/img/realestate-hero.jpg",
  "AI & Automation": "/portfolio/web-apps/interactive-story-experience.png",
  "Web & SaaS": "/portfolio/websites/custom-frontend-showcase.jpg",
  "Growth & Memes": "/portfolio/marketing/growth-analytics-proof-02.jpeg",
};

export function BlogCover({
  category = "Web & SaaS",
  title = "Blog Post",
  coverImage = "",
  imageAlt = "",
  pose = "happy",
  sticker = "GUIDE",
  showMascot = false,
  className = "",
}) {
  const gradient = CATEGORY_COLORS[category] || CATEGORY_COLORS["Web & SaaS"];
  const fallbackSrc = CATEGORY_FALLBACK_IMAGES[category] || "/blog/section-web-growth.png";
  const [imgSrc, setImgSrc] = useState(coverImage || fallbackSrc);

  return (
    <div
      className={`relative flex aspect-[16/9] w-full items-end justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${gradient} p-5 text-white ${className}`}
    >
      {imgSrc ? (
        <img
          src={imgSrc}
          alt={imageAlt || title}
          loading="lazy"
          onError={() => {
            if (imgSrc !== fallbackSrc) setImgSrc(fallbackSrc);
          }}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : null}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/20"
      />

      <div className="relative z-10 max-w-[78%] space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-slate-950/75 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-200 backdrop-blur-sm">
            {category}
          </span>
          <Sticker label={sticker} tone="amber" />
        </div>
        <h3 className="font-display text-sm font-extrabold leading-snug text-white drop-shadow-sm line-clamp-2 sm:text-base">
          {title}
        </h3>
      </div>

      {showMascot ? (
        <div className="relative z-10 shrink-0">
          <ZepMascot pose={pose} size={64} animate={false} />
        </div>
      ) : null}
    </div>
  );
}
