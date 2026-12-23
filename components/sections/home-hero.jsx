"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Cpu,
  Globe2,
  Layers3,
  Sparkles,
  Workflow,
} from "lucide-react";

import { HeroParticles } from "@/components/ui/HeroParticles";
import { InfiniteMarquee } from "@/components/ui/InfiniteMarquee";
import { TiltCard } from "@/components/ui/TiltCard";
import { useLanguage } from "@/components/providers/language-provider";
import { ZepMascot } from "@/components/playful/ZepMascot";
import { CartoonAvatar } from "@/components/playful/CartoonAvatar";
import { SpeechBubble } from "@/components/playful/SpeechBubble";
import { ZepEasterEgg } from "@/components/playful/ZepEasterEgg";
import { SmartImage } from "@/components/media/SmartImage";
import { LoopVideo } from "@/components/media/LoopVideo";
import { Sticker } from "@/components/playful/Sticker";
import { heroHighlights } from "@/lib/site";

const capabilities = [
  { name: "Cloud-Native Software", icon: "☁️", tag: "Enterprise" },
  { name: "Multi-Tenant SaaS Apps", icon: "🚀", tag: "Products" },
  { name: "iOS & Android Mobile Apps", icon: "📱", tag: "Mobile" },
  { name: "Autonomous 24/7 AI Agents", icon: "🤖", tag: "Automation" },
  { name: "Digital Marketing & SEO", icon: "📈", tag: "Growth" },
  { name: "Full-Stack Development", icon: "⚡", tag: "Web & APIs" },
  { name: "AWS, Docker & Kubernetes", icon: "🛠️", tag: "CloudOps" },
];

const highlightIcons = [Layers3, Bot, Sparkles];

export function HomeHero() {
  const { t } = useLanguage();
  const translatedHighlights = t("hero.highlights");
  const translatedCapabilities = t("hero.capabilities");
  const sectionRef = useRef(null);
  const cardLeftRef = useRef(null);
  const cardRightRef = useRef(null);
  const badgeRef = useRef(null);
  const rafParallaxRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    if (rafParallaxRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;

    rafParallaxRef.current = requestAnimationFrame(() => {
      rafParallaxRef.current = null;
      if (cardLeftRef.current) {
        cardLeftRef.current.style.transform = "translate3d(" + (normX * -35) + "px, " + (normY * -25) + "px, 0) rotate(-6deg)";
      }
      if (cardRightRef.current) {
        cardRightRef.current.style.transform = "translate3d(" + (normX * 45) + "px, " + (normY * 35) + "px, 0) rotate(4deg)";
      }
      if (badgeRef.current) {
        badgeRef.current.style.transform = "translate3d(" + (normX * -20) + "px, " + (normY * 20) + "px, 0)";
      }
    });
  };

  const handleMouseLeave = () => {
    if (cardLeftRef.current) cardLeftRef.current.style.transform = "translate3d(0, 0, 0) rotate(-6deg)";
    if (cardRightRef.current) cardRightRef.current.style.transform = "translate3d(0, 0, 0) rotate(4deg)";
    if (badgeRef.current) badgeRef.current.style.transform = "translate3d(0, 0, 0)";
  };

  const marqueeItems = [
    ...capabilities,
    ...capabilities,
    ...capabilities,
  ];

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative isolate overflow-hidden bg-white pb-10 pt-8 text-slate-900 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      {/* Ambient Multi-Color Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="absolute left-1/2 top-1/3 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[130px] transition-transform duration-500"
          style={{
            background:
              "radial-gradient(circle at center, rgba(37, 99, 235, 0.12) 0%, transparent 70%)",
            
          }}
        />
        <div
          className="absolute -right-24 top-12 h-[440px] w-[440px] rounded-full opacity-50 blur-[130px] transition-transform duration-500"
          style={{
            background:
              "radial-gradient(circle at center, rgba(16, 185, 129, 0.08) 0%, transparent 70%)",
            
          }}
        />
        <div
          className="absolute -left-24 bottom-12 h-[420px] w-[420px] rounded-full opacity-50 blur-[130px] transition-transform duration-500"
          style={{
            background:
              "radial-gradient(circle at center, rgba(59, 130, 246, 0.10) 0%, transparent 70%)",
            
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.04)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <HeroParticles />

      <div className="container relative z-10">
        {/* DevCrafter Centerpiece Hero with Orbiting 3D Floating Cards */}
        <div className="relative mx-auto flex max-w-6xl flex-col items-center text-center">
          {/* Floating Left 3D UX Card (Desktop) */}
          <div
            ref={cardLeftRef}
            className="pointer-events-auto absolute -left-4 top-6 z-20 hidden xl:block will-change-transform"
            style={{
              transform: "translate3d(0, 0, 0) rotate(-6deg)",
              transition: "transform 240ms ease-out",
            }}
          >
            <TiltCard
              cursorLabel="DETAIL"
              className="w-60 overflow-hidden rounded-3xl border border-slate-800 bg-[#070f24]/95 p-3.5 shadow-2xl backdrop-blur-xl"
            >
              <div className="relative h-28 w-full overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80"
                  alt="Conversion UI/UX Design"
                  className="h-full w-full object-cover grayscale transition-all duration-500 hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-2.5 rounded-full border border-cyan-500/30 bg-[#070f24]/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300 shadow-sm">
                  Edge-Ready UI
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between px-1">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-300">
                  UI/UX Atelier
                </span>
                <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
              </div>
            </TiltCard>
          </div>

          {/* Floating Right 3D Engineering Card (Desktop) */}
          <div
            ref={cardRightRef}
            className="pointer-events-auto absolute right-0 top-12 z-10 hidden xl:block will-change-transform"
            style={{
              transform: "translate3d(0, 0, 0) rotate(4deg)",
              transition: "transform 240ms ease-out",
            }}
          >
            <TiltCard
              cursorLabel="EXPLORE"
              className="w-64 overflow-hidden rounded-3xl border border-slate-800 bg-[#070f24]/95 p-3.5 shadow-2xl backdrop-blur-xl"
            >
              <div className="relative h-32 w-full overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"
                  alt="Full-Stack Engineering"
                  className="h-full w-full object-cover contrast-125 saturate-0 transition-all duration-500 hover:saturate-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
                <div className="absolute bottom-3 left-3 text-left">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-white">
                    Engineering
                  </p>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                    Built to Convert
                  </p>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Floating Top-Right Badge */}
          <div
            ref={badgeRef}
            className="pointer-events-auto absolute right-[14%] top-2 z-20 hidden lg:block will-change-transform"
            style={{
              transform: "translate3d(0, 0, 0)",
              transition: "transform 240ms ease-out",
            }}
          >
            <TiltCard className="flex h-20 w-20 items-center justify-center rounded-full border border-blue-200 bg-white/90 p-2 text-center shadow-lg backdrop-blur-md">
              <span className="text-[10px] font-extrabold uppercase leading-tight tracking-widest text-blue-700">
                28 Sample
                <br />
                Demos
              </span>
            </TiltCard>
          </div>

          {/* Top Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-blue-700 shadow-sm sm:gap-2.5 sm:px-4 sm:text-[11px] sm:tracking-[0.32em]">
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
            <span>{t("hero.eyebrow")}</span>
          </div>

          {/* Massive DevCrafter-Style Dual Stroked Display Headline */}
          <div className="mt-5 select-none sm:mt-6">
            <div className="font-display text-[clamp(2.5rem,11vw,7.4rem)] font-black uppercase leading-[0.9] tracking-tight text-slate-900 drop-shadow-sm">
              BUILT
            </div>
            <div
              className="font-display text-[clamp(2.5rem,11vw,7.4rem)] font-black uppercase leading-[0.92] tracking-tight text-transparent"
              style={{
                WebkitTextStroke: "2px rgba(37, 99, 235, 0.85)",
              }}
            >
              TO SHIP
            </div>
          </div>

          {/* Subtitle Headline & Description + Zep Mascot */}
          <div className="mt-4 flex flex-col items-center justify-center gap-4 sm:mt-5 lg:flex-row">
            <h1 className="max-w-3xl text-balance font-display text-xl font-bold leading-snug text-slate-900 sm:text-3xl lg:text-4xl">
              Zepra Tech: Because your business deserves better than a{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600 bg-clip-text text-transparent">
                sad website.
              </span>
            </h1>

            <div className="flex items-center gap-3 text-left">
              <ZepEasterEgg>
                <ZepMascot pose="pointing" size={76} />
              </ZepEasterEgg>
              <SpeechBubble tail="left" className="max-w-[235px] border-2 border-slate-900 text-xs font-semibold shadow-[3px_3px_0px_#0f172a]">
                Hi, I am Zep! Click me 5 times for a surprise — or ask us anything about websites, apps &amp; AI.
              </SpeechBubble>
            </div>
          </div>

          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-slate-600 sm:mt-4 sm:text-base lg:text-lg">
            We build fast websites, AI bots, SaaS tools, and mobile apps for schools, real estate, and teams tired of slow agencies.
          </p>

          {/* Floating Pill CTA Bar */}
          <div className="relative z-30 mt-5 flex w-full max-w-md flex-col items-stretch justify-center gap-2.5 rounded-3xl border border-slate-200 bg-white/95 p-2.5 shadow-[0_12px_40px_rgba(15,23,42,0.08)] backdrop-blur-2xl sm:mt-8 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-4 sm:rounded-full sm:px-5 sm:py-3">
            <Link
              href="/contact"
              data-cursor="LET'S GO"
              className="zep-wobble inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-5 text-xs font-extrabold uppercase tracking-[0.1em] text-white shadow-soft transition-all duration-300 hover:bg-blue-700 hover:scale-105 sm:h-12 sm:w-auto sm:px-7 sm:text-sm"
            >
              <span>Talk to a human (we promise)</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>

            <div className="hidden h-7 w-px bg-slate-200 sm:block" />

            <Link
              href="/portfolio"
              data-cursor="EXPLORE"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-xs font-bold uppercase tracking-[0.1em] text-slate-800 transition-all duration-300 hover:border-blue-300 hover:bg-slate-50 sm:h-12 sm:w-auto sm:px-7 sm:text-sm"
            >
              <span>See our work</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-blue-600" />
            </Link>
          </div>

          {/* Two Small Free Offer Links */}
          <div className="relative z-30 mt-3 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
            <Link
              href="/contact?service=website-audit"
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-blue-700 transition hover:bg-blue-100"
            >
              <Sticker label="FREE" tone="emerald" rotate="-rotate-2" />
              <span>Free website audit</span>
            </Link>
            <Link
              href="/contact?service=app-idea-review"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-slate-700 transition hover:border-blue-300 hover:bg-slate-50"
            >
              <Sticker label="NEW" tone="amber" rotate="rotate-2" />
              <span>Free app idea review</span>
            </Link>
          </div>

          {/* 3D Clay Cartoon Hero Visual + LoopVideo Preview */}
          <div className="mt-8 grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-12">
            <div className="overflow-hidden rounded-3xl border-[3px] border-slate-900 bg-slate-900 shadow-[5px_5px_0px_#0f172a] sm:col-span-7">
              <SmartImage
                assetKey="home-hero"
                priority
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="flex sm:col-span-5">
              <LoopVideo
                assetKey="v1-hero"
                label="Zep & Developer — Turning Chaos Into Software"
                fallbackPose="happy"
                className="w-full"
              />
            </div>
          </div>

          {/* Dedicated AI Bots Simulator Action Pill */}
          <div className="relative z-30 mt-3 flex w-full max-w-md items-center justify-center sm:mt-4 sm:w-auto sm:max-w-none">
            <Link
              href="#interactive-service-demos"
              data-cursor="TEST AI"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-center text-[10px] font-bold uppercase tracking-[0.1em] text-blue-700 shadow-sm backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-blue-300 hover:bg-blue-100 sm:w-auto sm:gap-2.5 sm:px-5 sm:py-2 sm:text-xs sm:tracking-[0.15em]"
            >
              <Bot className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:rotate-12 sm:h-4 sm:w-4" />
              <span>Test Live AI Bots & Simulator</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Trust Checkmarks */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600 sm:mt-7 sm:text-sm">
            <span className="inline-flex items-center gap-1.5 sm:gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-600 sm:h-4 sm:w-4" />
              {t("hero.ownership")}
            </span>
            <span className="inline-flex items-center gap-1.5 sm:gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-600 sm:h-4 sm:w-4" />
              {t("hero.scale")}
            </span>
            <span className="inline-flex items-center gap-1.5 sm:gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-600 sm:h-4 sm:w-4" />
              {t("hero.partner")}
            </span>
          </div>
        </div>

        {/* 3 Interactive Hero Highlight Cards Below - 3 Columns Horizontal on Mobile & Desktop */}
        <div className="mt-6 grid grid-cols-3 gap-2 sm:mt-14 sm:gap-5 md:grid-cols-3">
          {heroHighlights.map((item, index) => {
            const Icon = highlightIcons[index] || Globe2;
            const translatedItem = translatedHighlights?.[index] ?? item;

            const mobilePills = [
              "⚡ Next.js • Shopify",
              "🤖 24/7 AI Bots",
              "📈 SEO & Growth",
            ];

            return (
              <TiltCard
                key={item.title}
                cursorLabel="EXPLORE"
                className="h-full rounded-2xl sm:rounded-3xl"
              >
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-800 bg-[#070f24] p-2.5 text-white shadow-xl shadow-slate-950/20 transition-all hover:border-cyan-400/50 sm:rounded-3xl sm:p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-950/50 text-cyan-400 sm:h-12 sm:w-12 sm:rounded-2xl">
                        <Icon className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
                      </span>
                      <span className="font-mono text-[8px] font-bold uppercase tracking-wider text-cyan-400/70 sm:text-xs sm:tracking-[0.25em]">
                        0{index + 1}
                      </span>
                    </div>

                    <h2 className="mt-2 font-display text-[11px] font-bold leading-tight text-white sm:mt-5 sm:text-xl">
                      {translatedItem.title}
                    </h2>

                    {/* Mobile: Visual Micro-Pill */}
                    <div className="mt-1.5 sm:hidden">
                      <span className="inline-block rounded bg-cyan-950/60 border border-cyan-500/30 px-1 py-0.5 text-[8px] font-bold text-cyan-300">
                        {mobilePills[index]}
                      </span>
                    </div>

                    {/* Desktop: Full text */}
                    <p className="mt-2 hidden text-xs leading-6 text-slate-300 sm:block sm:text-sm">
                      {translatedItem.description}
                    </p>
                  </div>
                </article>
              </TiltCard>
            );
          })}
        </div>
      </div>

      {/* Pictorial Capability & Tech Stack Marquee */}
      <div className="mt-8 sm:mt-14 w-full overflow-hidden border-y border-slate-200 bg-slate-50/80 py-3 sm:py-4 backdrop-blur-md">
        <InfiniteMarquee direction="left" speed="28s">
          {capabilities.map((cap, idx) => (
            <span
              key={cap.name}
              className="mx-2 sm:mx-3 inline-flex shrink-0 items-center gap-2 sm:gap-2.5 whitespace-nowrap rounded-full border border-slate-200 bg-white px-3.5 py-1.5 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-bold text-slate-800 shadow-sm transition-colors duration-300 hover:border-blue-300 hover:text-blue-600"
            >
              <span className="text-base sm:text-lg">{cap.icon}</span>
              <span>{cap.name}</span>
              <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-blue-600 border border-blue-200/60">
                {cap.tag}
              </span>
            </span>
          ))}
        </InfiniteMarquee>
      </div>
    </section>
  );
}