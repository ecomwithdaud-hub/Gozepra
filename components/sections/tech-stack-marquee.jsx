"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TECH_STACK_ROW_1, TECH_STACK_ROW_2 } from "@/lib/techStackData";

function TechChip({ item }) {
  return (
    <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 shadow-sm">
      <img
        src={item.logo}
        alt={`${item.name} logo`}
        className="h-6 w-6 shrink-0 object-contain sm:h-7 sm:w-7"
      />
      <div className="leading-tight">
        <p className="whitespace-nowrap text-xs font-bold text-slate-900 sm:text-sm">
          {item.name}
        </p>
        <p className="whitespace-nowrap text-[10px] font-medium text-slate-400">
          {item.category}
        </p>
      </div>
    </div>
  );
}

export function TechStackMarquee() {
  const row1Loop = [...TECH_STACK_ROW_1, ...TECH_STACK_ROW_1];
  const row2Loop = [...TECH_STACK_ROW_2, ...TECH_STACK_ROW_2];

  return (
    <section
      aria-labelledby="tech-stack-heading"
      className="relative overflow-hidden border-t border-slate-200 bg-white py-12 sm:py-16"
    >
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-blue-600">
              Cloud-Native Engineering Ecosystem
            </p>
            <h2
              id="tech-stack-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Our Tech Stack
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              Everything we use to build fast, scalable software.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-blue-700"
          >
            <span>Talk to us</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Contained Two-Row Opposite-Direction Seamless Marquee */}
      <div className="relative mx-auto mt-8 max-w-[100vw] overflow-hidden">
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
          <div className="flex w-max shrink-0 items-center gap-3.5 pr-3.5 animate-marquee-left [animation-duration:75s] hover:[animation-play-state:paused] motion-reduce:[animation-duration:220s]">
            {row1Loop.map((item, idx) => (
              <TechChip key={`r1-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2: Left -> Right */}
        <div className="mt-3 flex overflow-hidden py-1.5">
          <div className="flex w-max shrink-0 items-center gap-3.5 pr-3.5 animate-marquee-right [animation-duration:80s] hover:[animation-play-state:paused] motion-reduce:[animation-duration:220s]">
            {row2Loop.map((item, idx) => (
              <TechChip key={`r2-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
