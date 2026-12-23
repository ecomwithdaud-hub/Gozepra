"use client";

import Link from "next/link";
import { ArrowRight, Clock, Rocket, Users } from "lucide-react";
import { AI_MODELS_AND_TOOLS } from "@/lib/aiToolsData";

const BENEFIT_CARDS = [
  {
    icon: Rocket,
    title: "Ship faster",
    description: "AI-accelerated software workflows cut months down to days.",
    accent: "text-blue-600 bg-blue-50 border-blue-200",
  },
  {
    icon: Users,
    title: "Cut manpower",
    description: "Replace repetitive admin, triage, and ops with autonomous agents.",
    accent: "text-emerald-600 bg-emerald-50 border-emerald-200",
  },
  {
    icon: Clock,
    title: "Automate 24/7",
    description: "Instant customer replies, voice calls, and CRM sync around the clock.",
    accent: "text-indigo-600 bg-indigo-50 border-indigo-200",
  },
];

export function AiToolsAutomationSection() {
  const row1 = AI_MODELS_AND_TOOLS.slice(0, 11);
  const row2 = AI_MODELS_AND_TOOLS.slice(11);
  const loop1 = [...row1, ...row1, ...row1];
  const loop2 = [...row2, ...row2, ...row2];

  return (
    <section
      aria-labelledby="ai-tools-heading"
      className="relative overflow-hidden border-t border-slate-200 bg-slate-50 py-12 text-slate-900 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-80 w-[min(90vw,860px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.09),transparent_70%)] blur-3xl"
      />

      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-blue-700 sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            AI Models &amp; Workflow Engines
          </span>
          <h2
            id="ai-tools-heading"
            className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >
            Powered by the best AI.{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600 bg-clip-text text-transparent">
              Built to replace manual work.
            </span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-slate-600 sm:text-base">
            We use these models and tools to build faster, automate more and cut manpower.
          </p>
        </div>
      </div>

      {/* Contained Rolling Full-Color AI & Automation Logo Marquee */}
      <div className="relative mx-auto mt-8 max-w-[100vw] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-slate-50 via-slate-50/85 to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-slate-50 via-slate-50/85 to-transparent sm:w-28"
        />

        {/* Row 1 */}
        <div className="flex overflow-hidden py-1.5">
          <div className="flex w-max shrink-0 items-center gap-3.5 pr-3.5 animate-marquee-left [animation-duration:46s] hover:[animation-play-state:paused] motion-reduce:[animation-duration:180s]">
            {loop1.map((tool, idx) => (
              <div
                key={`ai1-${tool.name}-${idx}`}
                className="flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm"
              >
                <img
                  src={tool.logo}
                  alt={`${tool.name} logo`}
                  className="h-6 w-6 shrink-0 object-contain sm:h-7 sm:w-7"
                />
                <div className="leading-tight">
                  <p className="whitespace-nowrap text-xs font-bold text-slate-900 sm:text-sm">
                    {tool.name}
                  </p>
                  <p className="whitespace-nowrap text-[10px] font-medium text-slate-400">
                    {tool.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 */}
        <div className="mt-3 flex overflow-hidden py-1.5">
          <div className="flex w-max shrink-0 items-center gap-3.5 pr-3.5 animate-marquee-right [animation-duration:50s] hover:[animation-play-state:paused] motion-reduce:[animation-duration:180s]">
            {loop2.map((tool, idx) => (
              <div
                key={`ai2-${tool.name}-${idx}`}
                className="flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm"
              >
                <img
                  src={tool.logo}
                  alt={`${tool.name} logo`}
                  className="h-6 w-6 shrink-0 object-contain sm:h-7 sm:w-7"
                />
                <div className="leading-tight">
                  <p className="whitespace-nowrap text-xs font-bold text-slate-900 sm:text-sm">
                    {tool.name}
                  </p>
                  <p className="whitespace-nowrap text-[10px] font-medium text-slate-400">
                    {tool.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Visual Flow: Trigger -> AI -> Action (with Make.com, n8n, Zapier) */}
      <div className="container mt-10">
        <div className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1.2fr_auto_1fr]">
            {/* Step 1: Trigger */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
              <span className="inline-block rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                01 &bull; Trigger
              </span>
              <p className="mt-2 font-display text-base font-bold text-slate-900">
                Lead, Call or Webhook
              </p>
              <div className="mt-3 flex items-center justify-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                  <img src="/ai-logos/make.svg" alt="Make.com logo" className="h-4 w-4 object-contain" />
                  Make
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                  <img src="/ai-logos/zapier.svg" alt="Zapier logo" className="h-4 w-4 object-contain" />
                  Zapier
                </span>
              </div>
            </div>

            <div className="flex justify-center text-blue-500">
              <ArrowRight className="h-5 w-5 rotate-90 md:rotate-0" />
            </div>

            {/* Step 2: AI Reasoning */}
            <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-4 text-center shadow-sm">
              <span className="inline-block rounded-full bg-blue-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                02 &bull; AI Agent
              </span>
              <p className="mt-2 font-display text-base font-bold text-slate-900">
                Reason, Qualify &amp; Decide
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 shadow-sm">
                  <img src="/ai-logos/n8n.svg" alt="n8n logo" className="h-4 w-4 object-contain" />
                  n8n
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 shadow-sm">
                  <img src="/ai-logos/claude-ai.svg" alt="Claude AI logo" className="h-4 w-4 object-contain" />
                  Claude
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 shadow-sm">
                  <img src="/ai-logos/chatgpt.svg" alt="OpenAI ChatGPT logo" className="h-4 w-4 object-contain" />
                  GPT
                </span>
              </div>
            </div>

            <div className="flex justify-center text-blue-500">
              <ArrowRight className="h-5 w-5 rotate-90 md:rotate-0" />
            </div>

            {/* Step 3: Action */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 text-center">
              <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                03 &bull; Action
              </span>
              <p className="mt-2 font-display text-base font-bold text-slate-900">
                Book, Bill &amp; Sync CRM
              </p>
              <div className="mt-3 flex items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                  <img src="/ai-logos/vapi.svg" alt="Vapi voice AI logo" className="h-4 w-4 object-contain" />
                  Vapi Voice
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                  <img src="/ai-logos/make.svg" alt="Make.com automation logo" className="h-4 w-4 object-contain" />
                  Auto-Sync
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Short Benefit Cards */}
        <div className="mx-auto mt-6 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">
          {BENEFIT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${card.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Short Section CTA */}
        <div className="mt-8 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-blue-700 sm:text-sm"
          >
            <span>Talk to us</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
