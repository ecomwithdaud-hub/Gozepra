import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, FileWarning } from "lucide-react";
import { SmartImage } from "@/components/media/SmartImage";
import { LoopVideo } from "@/components/media/LoopVideo";
import { SpeechBubble } from "@/components/playful/SpeechBubble";
import { Sticker } from "@/components/playful/Sticker";

export const metadata = {
  title: "Real Estate Website and CRM Pakistan | For Agents & Housing Societies",
  description:
    "Property listing websites, lead capture forms, simple CRM dashboards, follow-up reminders, and housing society project pages.",
};

const PROBLEMS = [
  "Hot property leads getting buried inside personal WhatsApp chats and Excel files.",
  "Slow follow-up after site visits causing buyers to go with another dealer.",
  "Listing pages that are hard to browse on a mobile phone.",
];

const SOLUTIONS = [
  "Fast property listing websites with map, budget, and society filters.",
  "Lead capture forms connected straight to a simple CRM dashboard.",
  "Automated follow-up reminders so no buyer inquiry goes cold.",
  "Dedicated project pages for housing societies and new developments.",
];

const STEPS = [
  { step: "01", title: "Review Your Lead Flow", desc: "We map how buyers currently find your listings and where leads drop off." },
  { step: "02", title: "Design Listings & CRM", desc: "We build a mobile-friendly property site connected to your lead dashboard." },
  { step: "03", title: "Launch & Automate", desc: "Every form and WhatsApp inquiry is logged automatically with follow-up reminders." },
];

const FAQS = [
  {
    q: "Can our agents add or update property listings themselves?",
    a: "Yes. We include a simple admin panel where your team can upload photos, prices, and plot sizes in minutes.",
  },
  {
    q: "Do we need a complicated CRM like Salesforce?",
    a: "Not unless you want one. We can build a lightweight custom CRM tailored for property dealers, or sync with your existing CRM.",
  },
  {
    q: "Can you build a separate showcase page for a housing society project?",
    a: "Yes. We create dedicated project landing pages with payment plans, site maps, and instant inquiry forms.",
  },
  {
    q: "How do we get started?",
    a: "Book a free website audit or app idea review and we will walk through what fits your agency best.",
  },
];

export default function RealEstateIndustryPage() {
  return (
    <main className="bg-white py-16 text-slate-900 sm:py-24">
      <div className="container max-w-5xl space-y-16">
        {/* Hero */}
        <section className="rounded-3xl border border-slate-200 bg-slate-50 p-7 sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2">
                <Sticker label="REAL ESTATE" tone="amber" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Real Estate Website and CRM Pakistan
                </span>
              </div>
              <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
                Websites, CRM and automation for real estate agents and societies
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Keep every buyer inquiry organized, showcase properties cleanly on mobile, and never forget a follow-up after a site visit.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact?service=website-audit"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-blue-700"
                >
                  <span>Free website audit</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact?service=app-idea-review"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 transition hover:border-blue-400"
                >
                  <span>Free app idea review</span>
                </Link>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3 sm:w-80">
              <div className="w-full overflow-hidden rounded-3xl border-[3px] border-slate-900 shadow-[5px_5px_0px_#0f172a]">
                <SmartImage assetKey="realestate-hero" priority className="aspect-[4/3] w-full object-cover" />
              </div>
              <LoopVideo assetKey="v4-realestate-followup" label="Never Lose a Plot Lead Again" fallbackPose="thumbs-up" className="w-full" />
            </div>
          </div>
        </section>

        {/* Problems vs Solutions */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-rose-200 bg-rose-50/50 p-6 sm:p-8">
            <div className="flex items-center gap-2 text-rose-700">
              <FileWarning className="h-5 w-5" />
              <h2 className="font-display text-xl font-bold">What Slows Down Deals</h2>
            </div>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              {PROBLEMS.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-rose-500" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-6 sm:p-8">
            <div className="flex items-center gap-2 text-emerald-700">
              <Building2 className="h-5 w-5" />
              <h2 className="font-display text-xl font-bold">What We Build For You</h2>
            </div>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              {SOLUTIONS.map((s) => (
                <li key={s} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Own Property Product */}
        <section className="rounded-3xl border-2 border-slate-900 bg-slate-50 p-6 shadow-[4px_4px_0px_#0f172a] sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl space-y-2">
              <img
                src="/jharoka/logos/jharoka-logo-dark-text.png"
                alt="Jharoka logo"
                width={150}
                height={42}
                loading="lazy"
                className="h-8 w-auto object-contain"
              />
              <h2 className="font-display text-xl font-black text-slate-900 sm:text-2xl">
                We run our own property product
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Zepra Tech builds and owns Jharoka, a 3D property map of DHA Phase 1, Lahore where visitors open buildings floor by floor and message dealers on WhatsApp.
              </p>
            </div>
            <Link
              href="/products/jharoka"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-blue-700"
            >
              <span>See Jharoka</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* How We Work */}
        <section>
          <h2 className="font-display text-2xl font-black text-slate-900 sm:text-3xl">
            How we work (3 simple steps)
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {STEPS.map((item) => (
              <div key={item.step} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="font-mono text-xs font-bold text-blue-600">{item.step}</span>
                <h3 className="mt-2 font-display text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section>
          <h2 className="font-display text-2xl font-black text-slate-900 sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="font-display text-base font-bold text-slate-900">{f.q}</h3>
                <p className="mt-2 text-sm text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
