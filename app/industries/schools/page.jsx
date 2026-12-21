import Link from "next/link";
import { ArrowRight, CheckCircle2, FileWarning, GraduationCap } from "lucide-react";
import { SmartImage } from "@/components/media/SmartImage";
import { LoopVideo } from "@/components/media/LoopVideo";
import { SpeechBubble } from "@/components/playful/SpeechBubble";
import { Sticker } from "@/components/playful/Sticker";

export const metadata = {
  title: "School Management Software Pakistan | Websites, Apps & AI Tools for Schools",
  description:
    "Websites, parent & teacher mobile apps, attendance and fee tracking, enquiry chatbots, and report card tools for schools in Pakistan.",
};

const PROBLEMS = [
  "Paper records and manual fee registers that get lost or take hours to search.",
  "Parents calling the office repeatedly for fee challans, timings, and admission forms.",
  "Slow, confusing admissions process that makes families look elsewhere.",
  "Report cards and attendance sheets typed by hand every term.",
];

const SOLUTIONS = [
  "Clean school website with clear admission info, fee details, and online inquiry forms.",
  "Parent and teacher mobile app for notices, homework, and attendance updates.",
  "Attendance and fee tracking dashboard replacing messy spreadsheets.",
  "24/7 enquiry chatbot that answers parent questions automatically.",
  "Fast report card tools so teachers spend less time on paperwork.",
];

const STEPS = [
  { step: "01", title: "Free School Audit", desc: "We look at your current website, admission flow, and daily paperwork bottlenecks." },
  { step: "02", title: "Simple Prototype", desc: "You see a working preview of your school portal or parent app before we build it all." },
  { step: "03", title: "Build & Staff Training", desc: "We launch the system and walk your admin staff and teachers through every screen." },
];

const FAQS = [
  {
    q: "Do our teachers need technical training to use the portal?",
    a: "No. We design screens in plain English with simple buttons so teachers can mark attendance or upload marks in minutes.",
  },
  {
    q: "Can parents check fee status and notices on their phones?",
    a: "Yes. Everything works smoothly on mobile browsers and can also be packaged as an Android and iOS parent app.",
  },
  {
    q: "Can we start with just a school website and add the portal later?",
    a: "Yes. Many schools start with a fast admission-focused website and add fee tracking, attendance, and chatbots step by step.",
  },
  {
    q: "Who owns the school data and source code?",
    a: "You do. Your school owns its domain, student records, and custom codebase with zero vendor lock-in.",
  },
];

export default function SchoolsIndustryPage() {
  return (
    <main className="bg-white py-16 text-slate-900 sm:py-24">
      <div className="container max-w-5xl space-y-16">
        {/* Hero */}
        <section className="rounded-3xl border border-slate-200 bg-slate-50 p-7 sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2">
                <Sticker label="SCHOOLS & EDUCATION" tone="emerald" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  School Management Software Pakistan
                </span>
              </div>
              <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
                Websites, apps and AI tools for schools
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Stop running admissions, fees, and parent updates on paper registers and late-night WhatsApp calls. Give parents and staff one clean digital system.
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
                <SmartImage assetKey="schools-hero" priority className="aspect-[4/3] w-full object-cover" />
              </div>
              <LoopVideo assetKey="v3-school-cupboard" label="From Paper Cupboard to Digital Portal" fallbackPose="happy" className="w-full" />
            </div>
          </div>
        </section>

        {/* Problems vs What We Build */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-rose-200 bg-rose-50/50 p-6 sm:p-8">
            <div className="flex items-center gap-2 text-rose-700">
              <FileWarning className="h-5 w-5" />
              <h2 className="font-display text-xl font-bold">Common School Headaches</h2>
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
              <GraduationCap className="h-5 w-5" />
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
