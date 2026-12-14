"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  Linkedin,
  Palette,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import { TiltCard } from "@/components/ui/TiltCard";

const CO_FOUNDERS = [
  {
    name: "Muhammad Daud Ali Lashari",
    role: "Founder & CEO",
    badge: "Executive Leadership",
    image: "/team/muhammad-daud-ali-lashari.jpg",
    linkedin: "https://www.linkedin.com/in/muhammad-daud-ali-lashari-1302a5337/",
    bio: "Leads Zepra Tech's strategic vision, enterprise client architecture, and global expansion across the United States, Pakistan, and international markets. Personally oversees system roadmaps, written SLAs, and business outcomes so every software, SaaS, and AI build drives measurable revenue growth.",
    specialties: ["Corporate Strategy", "Enterprise Architecture", "Global Client Growth"],
  },
  {
    name: "Malik Abdur-Rehman",
    role: "Co-Founder & Managing Director",
    badge: "Operations & Growth",
    image: "/team/malik-abdur-rehman.jpg",
    linkedin: "https://www.linkedin.com/in/malik-abdur-rehman-9b4228358/",
    bio: "Directs agency-wide operations, delivery governance, client partnerships, and multi-channel growth execution. Orchestrates sprint alignment across engineering, digital marketing, and B2B outreach teams so every milestone ships on schedule with complete transparency.",
    specialties: ["Operations & Governance", "Client Partnerships", "Growth Execution"],
  },
  {
    name: "Syed Bilal Shah Gillani",
    role: "Co-Founder & Technical Director",
    badge: "Engineering & Systems",
    image: "/team/syed-bilal-shah-gillani.jpg",
    linkedin: "https://www.linkedin.com/in/m-bilal-shah-3a7980220/",
    bio: "Heads full-stack software engineering, multi-tenant SaaS architecture, mobile app development, and autonomous AI systems. Enforces strict code quality, sub-second cloud performance, and resilient DevOps pipelines across every production deployment.",
    specialties: ["Cloud-Native Software", "SaaS & Mobile Apps", "AI & DevOps"],
  },
];

const TEAM_PODS = [
  {
    icon: Code2,
    title: "Software, SaaS & Mobile Engineers",
    detail: "Senior full-stack, React/Next.js, Node/Python, and iOS/Android specialists.",
  },
  {
    icon: Bot,
    title: "AI & Automation Architects",
    detail: "LLM agent builders, Vapi voice engineers, and Make/n8n workflow specialists.",
  },
  {
    icon: Palette,
    title: "Product UI/UX & Brand Designers",
    detail: "Design-system craftsmen creating intuitive interfaces and high-trust visuals.",
  },
  {
    icon: TrendingUp,
    title: "SEO, Marketing & Outbound Leads",
    detail: "Technical SEO/AEO, paid acquisition, and B2B cold outreach strategists.",
  },
];

export function LeadershipTeamShowcase() {
  return (
    <section
      id="leadership-team"
      className="relative overflow-hidden border-b border-slate-200 bg-slate-50 py-16 text-slate-900 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-96 w-[min(90vw,960px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.08),transparent_70%)] blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-blue-700">
            <Users className="h-3.5 w-3.5 text-blue-600" />
            Founding Leadership &amp; Core Team
          </span>
          <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Meet the Co-Founders Behind{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600 bg-clip-text text-transparent">
              Zepra Tech
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Hands-on executive leadership backed by a dedicated 15-member in-house engineering, AI, design, and growth team.
          </p>
        </div>

        {/* 3 Co-Founders Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {CO_FOUNDERS.map((leader) => (
            <TiltCard key={leader.name} cursorLabel="LINKEDIN" className="h-full rounded-3xl">
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:shadow-xl">
                <div>
                  {/* 4:5 Portrait Frame */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-900">
                    <img
                      src={leader.image}
                      alt={`${leader.name} — ${leader.role} at Zepra Tech`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

                    {/* Top Badge */}
                    <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-slate-900/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300 backdrop-blur-md">
                      {leader.badge}
                    </span>

                    {/* Quick LinkedIn Icon Top-Right */}
                    <a
                      href={leader.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${leader.name} LinkedIn profile`}
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#0A66C2] text-white shadow-lg transition-transform duration-300 hover:scale-110"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>

                    {/* Name & Role Overlay at Bottom of Image */}
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <h3 className="font-display text-xl font-bold leading-snug text-white">
                        {leader.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                        {leader.role}
                      </p>
                    </div>
                  </div>

                  {/* Bio & Specialties */}
                  <div className="p-6">
                    <p className="text-sm leading-relaxed text-slate-600">
                      {leader.bio}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {leader.specialties.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-blue-100 bg-blue-50/80 px-2.5 py-1 text-[11px] font-semibold text-blue-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* LinkedIn Footer Link */}
                <div className="border-t border-slate-100 px-6 py-4">
                  <a
                    href={leader.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-800 transition-colors hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Linkedin className="h-4 w-4" />
                      Connect on LinkedIn
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>

        {/* 15-Member In-House Team Collective Block */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-slate-800 bg-[#070f24] p-7 text-white shadow-2xl sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/60 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-cyan-300">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                15-Member In-House Force
              </div>
              <h3 className="font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                Powered by Our Core Team of 15 Specialized Engineers, Designers &amp; Strategists
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Alongside our three co-founders, Zepra Tech operates with a tight-knit, 15-member in-house team across software engineering, AI automation, product UI/UX, and digital growth. Every project is executed completely in-house under direct founder supervision—zero random outsourcing, zero hand-offs, and full accountability.
              </p>
              <div className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-blue-500"
                >
                  <span>Work With Our Team</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {TEAM_PODS.map((pod) => {
                const Icon = pod.icon;
                return (
                  <div
                    key={pod.title}
                    className="rounded-2xl border border-slate-800 bg-[#0a1638]/90 p-5 transition-colors hover:border-cyan-500/40"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-950/60 text-cyan-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h4 className="mt-3.5 font-display text-base font-bold text-white">
                      {pod.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {pod.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
