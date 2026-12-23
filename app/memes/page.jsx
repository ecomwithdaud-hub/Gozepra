import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MemesGalleryClient } from "@/components/playful/MemesGalleryClient";
import { Sticker } from "@/components/playful/Sticker";
import { CartoonAvatar } from "@/components/playful/CartoonAvatar";
import { LoopVideo } from "@/components/media/LoopVideo";

export const metadata = {
  title: {
    absolute: "Tech, School & Real Estate Agency Memes | Zepra Tech",
  },
  description:
    "Original software, school portal, real estate CRM, and AI automation memes from Zepra Tech.",
  alternates: {
    canonical: "https://gozepra.tech/memes",
  },
};

const MEMES = [
  {
    topText: "Client: Can you make it pop?",
    bottomText: "Developer: What is pop?",
    caption: "Clear wireframes save everyone from guessing.",
    tag: "Web Development",
    avatarId: 1,
    badge: "🎨",
    ctaLabel: "Need this fixed? Free website audit",
    ctaHref: "/contact?service=website-audit",
  },
  {
    topText: "Principal vs 500 Paper Files",
    bottomText: "Where is that 2023 fee slip?",
    caption: "Move admissions and fees into one searchable school portal.",
    tag: "Schools",
    avatarId: 2,
    badge: "📁",
    ctaLabel: "Explore school software →",
    ctaHref: "/industries/schools",
  },
  {
    topText: "Parents asking about fees at 9 PM",
    bottomText: "Office is closed. Chatbot is awake.",
    caption: "An AI assistant answers common parent questions 24/7.",
    tag: "Schools",
    avatarId: 3,
    badge: "🤖",
    ctaLabel: "See AI chatbots →",
    ctaHref: "/services/ai-agents",
  },
  {
    topText: "New year, same Excel sheet.",
    bottomText: "leads_FINAL_final2_NEW.xlsx",
    caption: "Stop losing property leads inside spreadsheets.",
    tag: "Real Estate",
    avatarId: 4,
    badge: "📊",
    ctaLabel: "Real estate CRM →",
    ctaHref: "/industries/real-estate",
  },
  {
    topText: "Client ghosted after a 3-hour site visit.",
    bottomText: "Forgot to send the follow-up.",
    caption: "Automated reminders keep every buyer conversation alive.",
    tag: "Real Estate",
    avatarId: 5,
    badge: "🏠",
    ctaLabel: "Fix lead follow-up →",
    ctaHref: "/industries/real-estate",
  },
  {
    topText: "'My nephew makes websites for free.'",
    bottomText: "Six months later: site is down.",
    caption: "Custom code you actually own, backed by real support.",
    tag: "Agency Life",
    avatarId: 6,
    badge: "⚡",
    ctaLabel: "Free website audit →",
    ctaHref: "/contact?service=website-audit",
  },
  {
    topText: "Freelancer: Done in 5 minutes.",
    bottomText: "Agency: Let me schedule a meeting.",
    caption: "We keep meetings short and ship working previews every week.",
    tag: "Agency Life",
    avatarId: 7,
    badge: "📅",
    ctaLabel: "Talk to a human →",
    ctaHref: "/contact",
  },
  {
    topText: "Teacher vs the attendance register",
    bottomText: "One spilled chai away from chaos.",
    caption: "Digital attendance takes seconds on any phone.",
    tag: "Schools",
    avatarId: 8,
    badge: "☕",
    ctaLabel: "School apps →",
    ctaHref: "/industries/schools",
  },
  {
    topText: "'Is this your final price?' 'Yes.'",
    bottomText: "'Okay... final final price?'",
    caption: "Clear listings and transparent project pages build trust fast.",
    tag: "Real Estate",
    avatarId: 9,
    badge: "💬",
    ctaLabel: "Real estate websites →",
    ctaHref: "/industries/real-estate",
  },
  {
    topText: "Chatbot replies in 2 seconds.",
    bottomText: "Human still typing...",
    caption: "Instant replies capture leads before they bounce to competitors.",
    tag: "AI",
    avatarId: 10,
    badge: "🚀",
    ctaLabel: "Try AI bots →",
    ctaHref: "/services/ai-agents",
  },
  {
    topText: "Explaining AI agents for the 100th time",
    bottomText: "It reads your FAQ and books the call.",
    caption: "Simple automation that saves hours every week.",
    tag: "AI",
    avatarId: 11,
    badge: "💡",
    ctaLabel: "Free app idea review →",
    ctaHref: "/contact?service=app-idea-review",
  },
  {
    topText: "'It is a small change.'",
    bottomText: "The small change: rebuild everything.",
    caption: "Clean architecture makes future updates painless.",
    tag: "Agency Life",
    avatarId: 12,
    badge: "🛠️",
    ctaLabel: "Build it right →",
    ctaHref: "/services/software-development",
  },
];

export default function MemesPage() {
  return (
    <main className="bg-slate-50 py-16 text-slate-900 sm:py-24">
      <div className="container">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="flex items-center gap-3">
            <CartoonAvatar id={1} size={68} badge="😂" />
            <CartoonAvatar id={7} size={76} badge="🎉" />
            <CartoonAvatar id={10} size={68} badge="🔥" />
          </div>
          <div className="mt-4 flex items-center gap-2">
            <Sticker label="ORIGINAL MEMES" tone="amber" />
          </div>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-5xl">
            Memes we made so you can laugh (and then hire us).
          </h1>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Friendly agency, school, real estate, and AI humor. Share them with your team!
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-full border-2 border-slate-900 bg-white px-5 py-2 text-xs font-black uppercase tracking-wider text-slate-900 shadow-[3px_3px_0px_#0f172a] transition hover:-translate-y-0.5"
            >
              <span>Read our 20-post Blog</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-6 w-full max-w-md">
            <LoopVideo assetKey="v6-make-it-pop" label="Client: Can you make it pop?" fallbackPose="confused" />
          </div>
        </div>

        <div className="mt-12">
          <MemesGalleryClient memes={MEMES} />
        </div>
      </div>
    </main>
  );
}
