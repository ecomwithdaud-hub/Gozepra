"use client";

import { CartoonAvatar } from "@/components/playful/CartoonAvatar";
import { ZepMascot } from "@/components/playful/ZepMascot";
import { Sticker } from "@/components/playful/Sticker";

const CAST = [
  {
    name: "ZEP",
    role: "Chief Chaos Fixer",
    desc: "Replies to customer questions at 2 AM without asking for chai or overtime.",
    isZep: true,
    badge: "🤖",
  },
  {
    name: "THE PRINCIPAL",
    role: "Guardian of 500 Paper Files",
    desc: "Finally retired the giant wooden cupboard after moving admissions and fees online.",
    avatarId: 6,
    badge: "🎓",
  },
  {
    name: "THE AGENT",
    role: "Spreadsheet Survivor",
    desc: "Used to lose plot inquiries in WhatsApp chats; now lives inside a clean CRM.",
    avatarId: 8,
    badge: "🏠",
  },
  {
    name: "THE CLIENT",
    role: "Executive 'Make It Pop' Officer",
    desc: "Knows exactly what feels off—and loves weekly demos that actually make sense.",
    avatarId: 2,
    badge: "🎨",
  },
  {
    name: "THE DEVELOPER",
    role: "Bug Whisperer & Coffee Converter",
    desc: "Turns vague voice notes into fast, clean Next.js code you actually own.",
    avatarId: 1,
    badge: "⚡",
  },
  {
    name: "THE TEACHER",
    role: "Weekend Report-Card Escapee",
    desc: "Marks attendance in 10 seconds on a phone instead of typing until midnight.",
    avatarId: 7,
    badge: "📚",
  },
];

export function MeetTheCast() {
  return (
    <section className="border-t border-slate-200 bg-slate-50 py-16 text-slate-900 sm:py-24">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <Sticker label="MEET THE CAST" tone="amber" />
          <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl">
            The cartoon crew behind our guides &amp; memes
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Our real co-founders build the software—these six characters star in our blog, memes, and everyday stories.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAST.map((member) => (
            <article
              key={member.name}
              className="zep-wobble flex items-start gap-4 rounded-3xl border-2 border-slate-900 bg-white p-5 shadow-[4px_4px_0px_#0f172a]"
            >
              {member.isZep ? (
                <div className="flex h-[74px] w-[74px] shrink-0 items-center justify-center rounded-2xl border-[3px] border-slate-900 bg-[#070f24] shadow-[3px_3px_0px_#2563eb]">
                  <ZepMascot pose="happy" size={62} animate={false} />
                </div>
              ) : (
                <CartoonAvatar id={member.avatarId} size={74} badge={member.badge} animate={false} />
              )}
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">
                  {member.role}
                </span>
                <h3 className="font-display text-lg font-black text-slate-900">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {member.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
