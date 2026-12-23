"use client";

import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import { CartoonAvatar } from "@/components/playful/CartoonAvatar";
import { SpeechBubble } from "@/components/playful/SpeechBubble";
import { Sticker } from "@/components/playful/Sticker";
import { siteMeta } from "@/lib/site";

export function PricingTiers() {
  const whatsappUrl = `https://wa.me/923204154156?text=${encodeURIComponent(
    "Hi Zepra Tech! Let's talk together regarding pricing for my project."
  )}`;

  return (
    <section
      id="pricing"
      className="relative isolate overflow-hidden border-y border-slate-200 bg-slate-50 py-16 text-slate-900 sm:py-24"
    >
      <div className="container relative z-10 max-w-5xl">
        <div className="overflow-hidden rounded-3xl border-[3px] border-slate-900 bg-[#070f24] p-7 text-white shadow-[8px_8px_0px_#2563eb] sm:p-12">
          <div className="flex flex-col items-center text-center">
            <Sticker label="CUSTOM SCOPE • NO FIXED TEMPLATES" tone="amber" />

            {/* 3 Cartoon Avatars Standing Together */}
            <div className="mt-7 flex items-end justify-center gap-3 sm:gap-5">
              <CartoonAvatar id={1} size={82} badge="💬" />
              <CartoonAvatar id={7} size={96} badge="🤝" />
              <CartoonAvatar id={12} size={82} badge="⚡" />
            </div>

            <SpeechBubble
              tail="left"
              variant="dark"
              className="mt-6 max-w-xl border-2 border-cyan-400/50 text-center"
            >
              <p className="font-display text-lg font-extrabold text-white sm:text-xl">
                &ldquo;Let&apos;s talk together regarding our pricing.&rdquo;
              </p>
            </SpeechBubble>

            <h2 className="mt-6 font-display text-3xl font-black tracking-tight text-white sm:text-5xl">
              Every project is scoped to what you actually need.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              We don&apos;t box your business into generic price tags. Tell us what you want to build—a school portal, real estate CRM, AI assistant, or custom software—and we&apos;ll give you a clear, honest breakdown together.
            </p>

            {/* Primary WhatsApp + Contact CTA */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="zep-wobble inline-flex items-center gap-2.5 rounded-full border-2 border-emerald-300 bg-emerald-500 px-7 py-3.5 text-sm font-black uppercase tracking-wider text-slate-950 shadow-[4px_4px_0px_#0f172a] transition hover:bg-emerald-400"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Reach Us on WhatsApp</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/25 bg-blue-600 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-[4px_4px_0px_#0f172a] transition hover:bg-blue-500"
              >
                <span>Send Project Details</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Existing Contact Details */}
            <div className="mt-8 grid w-full max-w-3xl grid-cols-1 gap-3 border-t border-slate-800 pt-7 text-left sm:grid-cols-3">
              <a
                href={`tel:${siteMeta.phoneRaw || "+13024694003"}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-[#0a1638] p-4 transition hover:border-cyan-400/50"
              >
                <Phone className="h-5 w-5 shrink-0 text-cyan-400" />
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    US Direct Call
                  </div>
                  <div className="truncate text-xs font-bold text-white sm:text-sm">
                    {siteMeta.phone || "+1 (302) 469-4003"}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${siteMeta.phonePkRaw || "+923204154156"}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-[#0a1638] p-4 transition hover:border-emerald-400/50"
              >
                <MessageCircle className="h-5 w-5 shrink-0 text-emerald-400" />
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Call / WhatsApp (PK)
                  </div>
                  <div className="truncate text-xs font-bold text-white sm:text-sm">
                    {siteMeta.phonePk || "+92 320 4154156"}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${siteMeta.email || "info@gozepra.tech"}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-[#0a1638] p-4 transition hover:border-blue-400/50"
              >
                <Mail className="h-5 w-5 shrink-0 text-blue-400" />
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Email Us
                  </div>
                  <div className="truncate text-xs font-bold text-white sm:text-sm">
                    {siteMeta.email || "info@gozepra.tech"}
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
