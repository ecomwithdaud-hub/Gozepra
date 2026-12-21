"use client";

import { CLIENT_LOGOS_ROW_1, CLIENT_LOGOS_ROW_2 } from "@/lib/clientLogos";

function BrandLogoCard({ brand }) {
  return (
    <div className="flex h-[74px] w-[200px] shrink-0 items-center justify-center rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 shadow-sm sm:h-[82px] sm:w-[224px]">
      <img
        src={brand.logo}
        alt={`${brand.name} — ${brand.industry} logo`}
        className="max-h-12 w-full max-w-[184px] object-contain"
      />
    </div>
  );
}

export function TrustedByMarquee() {
  const row1Loop = [...CLIENT_LOGOS_ROW_1, ...CLIENT_LOGOS_ROW_1];
  const row2Loop = [...CLIENT_LOGOS_ROW_2, ...CLIENT_LOGOS_ROW_2];

  return (
    <section
      aria-label="Trusted by forward-looking teams and industry leaders"
      className="relative overflow-hidden border-y border-slate-200 bg-white py-10 sm:py-14"
    >
      <div className="container">
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 sm:text-xs sm:tracking-[0.35em]">
          Industries &amp; Businesses We Build For (Selected Clients &amp; Sample Marks)
        </p>
      </div>

      {/* Contained Two-Row Opposite-Direction Seamless Marquee (matching Tech Stack motion) */}
      <div className="relative mx-auto mt-6 max-w-[100vw] overflow-hidden">
        {/* Soft Fade Edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white via-white/85 to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white via-white/85 to-transparent sm:w-28"
        />

        {/* Row 1: Right -> Left */}
        <div className="flex overflow-hidden py-1.5">
          <div className="flex w-max shrink-0 items-center gap-3.5 pr-3.5 animate-marquee-left [animation-duration:68s] hover:[animation-play-state:paused] motion-reduce:[animation-duration:220s]">
            {row1Loop.map((brand, idx) => (
              <BrandLogoCard key={`tb1-${brand.name}-${idx}`} brand={brand} />
            ))}
          </div>
        </div>

        {/* Row 2: Left -> Right */}
        <div className="mt-3 flex overflow-hidden py-1.5">
          <div className="flex w-max shrink-0 items-center gap-3.5 pr-3.5 animate-marquee-right [animation-duration:72s] hover:[animation-play-state:paused] motion-reduce:[animation-duration:220s]">
            {row2Loop.map((brand, idx) => (
              <BrandLogoCard key={`tb2-${brand.name}-${idx}`} brand={brand} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
