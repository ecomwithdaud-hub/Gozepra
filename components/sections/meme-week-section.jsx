"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, RefreshCw } from "lucide-react";
import { MemeCard } from "@/components/playful/MemeCard";
import { MarqueeTicker } from "@/components/playful/MarqueeTicker";
import { Sticker } from "@/components/playful/Sticker";
import { CartoonAvatar } from "@/components/playful/CartoonAvatar";

const WEEKLY_MEMES = [
  {
    topText: "Client: Can you make it pop?",
    bottomText: "Developer: What is pop?",
    caption: "Clear design sprints and wireframes beat vague feedback every time.",
    tag: "Web Development",
    avatarId: 2,
    badge: "🎨",
    bgAssetKey: "meme-bg-6",
    bgClass: "from-slate-900 via-[#0a1638] to-blue-950",
    ctaLabel: "Fix your website →",
    ctaHref: "/services/web-development",
  },
  {
    topText: "400 Unread WhatsApp Messages",
    bottomText: "All asking: What is the price?",
    caption: "An AI assistant answers questions and qualifies leads while you sleep.",
    tag: "AI Chatbots",
    avatarId: 3,
    badge: "🤖",
    bgAssetKey: "meme-bg-4",
    bgClass: "from-indigo-950 via-slate-900 to-cyan-950",
    ctaLabel: "Automate replies →",
    ctaHref: "/services/ai-agents",
  },
  {
    topText: "leads_FINAL_final2_NEW.xlsx",
    bottomText: "Someone deleted row 42 again.",
    caption: "Trade fragile spreadsheets for a clean CRM built around your team.",
    tag: "CRM & Software",
    avatarId: 4,
    badge: "📊",
    bgAssetKey: "meme-bg-5",
    bgClass: "from-slate-900 via-blue-950 to-slate-950",
    ctaLabel: "Build custom software →",
    ctaHref: "/services/software-development",
  },
  {
    topText: "Principal vs 500 Paper Files",
    bottomText: "Where is that 2023 fee slip?",
    caption: "Keep admissions, attendance, fees, and parent updates in one place.",
    tag: "Schools",
    avatarId: 6,
    badge: "🎓",
    bgAssetKey: "meme-bg-2",
    bgClass: "from-emerald-950 via-slate-900 to-teal-950",
    ctaLabel: "See school tools →",
    ctaHref: "/industries/schools",
  },
  {
    topText: "'Is this your final price?' 'Yes.'",
    bottomText: "'Okay... final final price?'",
    caption: "Give buyers clear property listings and automated follow-up reminders.",
    tag: "Real Estate",
    avatarId: 8,
    badge: "🏠",
    bgAssetKey: "meme-bg-3",
    bgClass: "from-amber-950 via-slate-900 to-slate-950",
    ctaLabel: "Real estate CRM →",
    ctaHref: "/industries/real-estate",
  },
  {
    topText: "'My nephew makes sites for free.'",
    bottomText: "Six months later: site is down.",
    caption: "Get clean code you actually own, with real support when things grow.",
    tag: "Agency Life",
    avatarId: 11,
    badge: "⚡",
    bgAssetKey: "meme-bg-1",
    bgClass: "from-purple-950 via-slate-900 to-blue-950",
    ctaLabel: "Free website audit →",
    ctaHref: "/contact?service=website-audit",
  },
];

const ROTATING_SPOTLIGHTS = [
  "\"It is a small change.\" The small change: rebuild everything.",
  "Client: \"Can you make it pop?\" Developer: \"What is pop?\"",
  "400 unread WhatsApp messages—all asking \"Price?\"",
  "leads_FINAL_final2_NEW.xlsx is not a CRM.",
  "Principal vs 500 paper files: where is that 2023 fee slip?",
];

const ZEP_TIPS = [
  "Your website should load before your customer loses patience.",
  "Stop running a whole school on WhatsApp voice notes.",
  "leads_FINAL_final2_NEW.xlsx is not a CRM.",
  "A good chatbot answers at midnight without asking for overtime.",
  "If parents have to call to find your admission form, you are losing admissions.",
  "Property buyers scroll on their phones first — make listings thumb-friendly.",
  "Own your code, own your domain, own your data. Always.",
  "No jargon, no 40-page proposals. Just working software every week.",
  "Google Maps shows complete profiles first — keep your hours and photos fresh.",
  "Start with version one, launch fast, and improve from real user feedback.",
];

export function MemeWeekSection() {
  const [spotlightIdx, setSpotlightIdx] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
    const id = setInterval(() => {
      setSpotlightIdx((prev) => (prev + 1) % ROTATING_SPOTLIGHTS.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden border-t border-slate-200 bg-slate-50 py-14 text-slate-900 sm:py-20">
      <div className="container">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2">
            <Sticker label="REAL TALK" tone="amber" />
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
              Weekly Business Chaos
            </span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Does this sound like your week?
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            If any of these look familiar, we can fix them without the tech headache.
          </p>
        </div>

        {/* 6 MemeCards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WEEKLY_MEMES.map((m) => (
            <MemeCard key={m.topText} {...m} className="zep-wobble" />
          ))}
        </div>

        {/* Rotating Meme of the week strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-3xl border-2 border-slate-900 bg-white p-5 shadow-[4px_4px_0px_#0f172a] sm:flex-row sm:px-7">
          <div className="flex items-center gap-4">
            <CartoonAvatar id={7} size={64} badge="🎉" />
            <div>
              <div className="flex items-center gap-2">
                <Sticker label="MEME OF THE WEEK" tone="cyan" rotate="-rotate-1" />
                <button
                  type="button"
                  onClick={() => setSpotlightIdx((p) => (p + 1) % ROTATING_SPOTLIGHTS.length)}
                  aria-label="Next meme of the week"
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-2 py-0.5 text-[11px] font-bold text-slate-600 hover:border-blue-400 hover:text-blue-600"
                >
                  <RefreshCw className="h-3 w-3" />
                  Next
                </button>
              </div>
              <p className="mt-1 font-display text-base font-bold text-slate-900 sm:text-lg">
                {ROTATING_SPOTLIGHTS[spotlightIdx]}
              </p>
            </div>
          </div>

          <Link
            href="/memes"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-blue-600"
          >
            <span>See more memes</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Zep Says Tip Ticker */}
      <div className="mt-10">
        <MarqueeTicker items={ZEP_TIPS} label="ZEP SAYS" />
      </div>
    </section>
  );
}
