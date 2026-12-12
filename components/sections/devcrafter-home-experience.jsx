"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TiltCard } from "@/components/ui/TiltCard";
import { CLIENT_LOGOS } from "@/lib/clientLogos";
import { TechStackMarquee } from "@/components/sections/tech-stack-marquee";

const manifestoTabs = [
  {
    id: "mission",
    label: "Our Mission",
    content: "Engineer fast, cloud-native software, SaaS products, and AI systems that multiply business output.",
  },
  {
    id: "vision",
    label: "Our Vision",
    content: "Become the benchmark for cloud-native software engineering and AI automation in every market we serve.",
  },
  {
    id: "value",
    label: "Our Value",
    content: "Production quality, sub-second speed, and measurable business results on every single build.",
  },
];

const signatureServices = [
  {
    number: "01",
    title: "Software Development",
    engine: "TypeScript / Node.js / Python / AWS",
    description:
      "Cloud-native custom software, enterprise portals, APIs, and mission-critical systems built for speed, security, and scale.",
    href: "/services/software-development",
    stats: { scalability: 99, performance: 99, roi: 98 },
  },
  {
    number: "02",
    title: "SaaS App & Product Development",
    engine: "Next.js / Supabase / Stripe / Cloud",
    description:
      "Multi-tenant SaaS products engineered from MVP to scale with billing, authentication, real-time analytics, and embedded AI.",
    href: "/services/saas-development",
    stats: { scalability: 99, performance: 98, roi: 99 },
  },
  {
    number: "03",
    title: "Mobile App Development",
    engine: "React Native / Flutter / Swift / Kotlin",
    description:
      "High-performance iOS and Android mobile apps with offline sync, push notifications, biometrics, and cloud backends.",
    href: "/services/mobile-app-development",
    stats: { scalability: 98, performance: 98, roi: 97 },
  },
  {
    number: "04",
    title: "AI Agents & Workflow Automation",
    engine: "Claude / OpenAI / Make / n8n / Vapi",
    description:
      "Autonomous 24/7 AI chat & voice agents, CRM pipelines, and workflow automation that cut manpower and multiply output.",
    href: "/services/ai-agents-bots",
    stats: { scalability: 98, performance: 97, roi: 99 },
  },
  {
    number: "05",
    title: "Custom Web Development",
    engine: "Next.js / React / Vercel Edge",
    description:
      "High-conversion web applications, responsive portals, and modern storefronts within our cloud-native software suite.",
    href: "/services/web-development",
    stats: { scalability: 99, performance: 98, roi: 96 },
  },
  {
    number: "06",
    title: "E-Commerce Architecture",
    engine: "Shopify Plus / WooCommerce / Stripe",
    description:
      "High-velocity online commerce systems engineered with frictionless checkout flows, inventory sync, and AOV optimization.",
    href: "/services/ecommerce-solutions",
    stats: { scalability: 96, performance: 95, roi: 98 },
  },
  {
    number: "07",
    title: "Search & Growth Marketing",
    engine: "Technical SEO / Meta / Google Ads",
    description:
      "Data-driven acquisition campaigns, SEO/AEO, and conversion funnels orchestrated for compounding revenue growth.",
    href: "/services/digital-marketing",
    stats: { scalability: 100, performance: 94, roi: 97 },
  },
  {
    number: "08",
    title: "Cold Outreaching & Lead Gen",
    engine: "Salesforce / Apollo / RingCentral",
    description:
      "Precision B2B cold calling, SMS outreach, and high-deliverability email marketing engineered to maximize sales conversions.",
    href: "/cold-outreaching",
    stats: { scalability: 98, performance: 97, roi: 99 },
  },
];

export function DevCrafterHomeExperience() {
  const [activeTab, setActiveTab] = useState("mission");
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const ctaRef = useRef(null);
  const ctaGlowRef = useRef(null);

  const activeService = signatureServices[activeServiceIdx] || signatureServices[0];
  const trustedLoop = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  const handleCtaMouseMove = (e) => {
    if (!ctaRef.current || !ctaGlowRef.current) return;
    const rect = ctaRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctaGlowRef.current.style.opacity = "1";
    ctaGlowRef.current.style.background =
      "radial-gradient(650px circle at " + x + "px " + y + "px, rgba(37, 99, 235, 0.10), transparent 75%)";
  };

  const handleCtaMouseLeave = () => {
    if (ctaGlowRef.current) {
      ctaGlowRef.current.style.opacity = "0.4";
    }
  };

  return (
    <div className="bg-white text-slate-900">
      {/* 1. Trusted By Continuous Full-Color Infinite Marquee */}
      <section className="overflow-hidden border-y border-slate-200 bg-slate-50 py-8 sm:py-12">
        <div className="container">
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 sm:text-xs sm:tracking-[0.35em]">
            Trusted by Forward-Looking Teams &amp; Industry Leaders
          </p>
        </div>

        <div className="relative mx-auto mt-6 max-w-[100vw] overflow-hidden">
          {/* Soft Fade Edges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-slate-50 via-slate-50/85 to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-slate-50 via-slate-50/85 to-transparent sm:w-28"
          />

          <div className="flex overflow-hidden py-2">
            <div className="flex w-max shrink-0 items-center gap-4 pr-4 animate-marquee-left [animation-duration:48s] motion-reduce:[animation-play-state:paused]">
              {trustedLoop.map((brand, idx) => (
                <div
                  key={`${brand.name}-${idx}`}
                  className="flex h-[74px] w-[176px] shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm sm:h-[84px] sm:w-[196px]"
                >
                  <img
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    className="max-h-11 w-full max-w-[148px] object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Engineering Philosophy Statement + Interactive Mission / Vision / Value Tabs */}
      <section className="relative overflow-hidden py-12 sm:py-20">
        <div className="container">
          <div className="mb-8 max-w-6xl sm:mb-16">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.28em] text-blue-600 sm:mb-4 sm:text-xs sm:tracking-[0.38em]">
              Our Engineering Philosophy
            </p>
            <h2 className="font-display text-[clamp(1.5rem,3.8vw,3.1rem)] font-bold leading-[1.2] tracking-tight text-slate-900">
              We don&apos;t just build software. We engineer{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600 bg-clip-text text-transparent">
                digital prestige
              </span>
              .
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16">
            <div className="relative">
              <TiltCard cursorLabel="EXPLORE" className="rounded-2xl sm:rounded-[32px]">
                <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl sm:rounded-[32px]">
                  <img
                    src="/portfolio/web-apps/content-repurposing-platform.png"
                    alt="Zepra Tech Cloud-Native Software Engineering Studio"
                    loading="lazy"
                    className="h-[260px] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105 sm:h-[420px]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent" />
                </div>
              </TiltCard>

              <div className="mt-3 inline-flex items-center gap-3 rounded-2xl border border-blue-200 bg-white/95 px-4 py-2.5 shadow-xl backdrop-blur-xl sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:rounded-[24px] sm:px-6 sm:py-4">
                <p className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                  50<span className="text-blue-600">+</span>
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-600 sm:text-xs sm:tracking-[0.2em]">
                  Global Software
                  <br />
                  Builds Shipped
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-6">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.5)]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-600 sm:text-xs sm:tracking-[0.4em]">
                  Zepra Tech Standard
                </span>
              </div>

              <div className="flex flex-wrap gap-2 border-b border-slate-200">
                {manifestoTabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`border-b-2 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.16em] transition-all duration-300 sm:px-4 sm:py-3 sm:text-xs sm:tracking-[0.2em] ${
                        isActive
                          ? "border-blue-600 text-blue-700"
                          : "border-transparent text-slate-500 hover:text-slate-900"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="min-h-[80px] sm:min-h-[110px]">
                {manifestoTabs.map((tab) =>
                  tab.id === activeTab ? (
                    <p
                      key={tab.id}
                      className="text-sm leading-relaxed text-slate-600 sm:text-lg sm:leading-8"
                    >
                      {tab.content}
                    </p>
                  ) : null
                )}
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/contact"
                  data-cursor="LET'S GO"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-soft transition hover:bg-blue-700"
                >
                  <span>Talk to us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/portfolio"
                  data-cursor="EXPLORE"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 transition hover:border-blue-300 hover:bg-slate-50"
                >
                  <span>Explore Portfolio</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Skills & Service Capabilities */}
      <section className="relative border-t border-slate-200 bg-slate-50/70 py-12 sm:py-20">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
            {/* Left Sticky Live Telemetry Card */}
            <div className="space-y-6 lg:sticky lg:top-28">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-600 sm:text-xs sm:tracking-[0.38em]">
                    Core Engineering Skills
                  </span>
                </div>
                <h2 className="mt-3 font-display text-3xl font-black uppercase leading-[1.05] tracking-tight text-slate-900 sm:mt-4 sm:text-5xl">
                  Cloud-Native{" "}
                  <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600 bg-clip-text text-transparent">
                    Software
                  </span>
                </h2>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#070f24] p-5 text-white shadow-2xl sm:rounded-[28px] sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 sm:pb-4">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400 sm:text-[11px] sm:tracking-[0.28em]">
                    Capability // {activeService.number}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/60 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Active
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-white sm:mt-5 sm:text-2xl">
                  {activeService.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300 sm:text-xs">
                  Stack: {activeService.engine}
                </p>

                <div className="mt-4 space-y-3 sm:mt-6 sm:space-y-4">
                  <div>
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-slate-300 sm:text-[11px]">
                      <span>Scalability</span>
                      <span className="text-cyan-400">{activeService.stats.scalability}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-900">
                      <div
                        className="h-full rounded-full bg-cyan-400 transition-all duration-500"
                        style={{ width: `${activeService.stats.scalability}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-slate-300 sm:text-[11px]">
                      <span>Performance</span>
                      <span className="text-emerald-400">{activeService.stats.performance}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-900">
                      <div
                        className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                        style={{ width: `${activeService.stats.performance}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-slate-300 sm:text-[11px]">
                      <span>ROI Impact</span>
                      <span className="text-amber-400">{activeService.stats.roi}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-900">
                      <div
                        className="h-full rounded-full bg-amber-400 transition-all duration-500"
                        style={{ width: `${activeService.stats.roi}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <Link
                    href="/services"
                    data-cursor="EXPLORE"
                    className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-slate-700 bg-slate-900/90 px-5 text-xs font-bold uppercase tracking-[0.14em] text-slate-200 transition hover:border-cyan-400 hover:bg-slate-800 hover:text-white"
                  >
                    All 15 Services
                  </Link>
                  <Link
                    href="/contact"
                    data-cursor="LET'S GO"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-blue-600 px-5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-blue-500"
                  >
                    <span>Talk to us</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Interactive Service Cards Stack */}
            <div className="space-y-4">
              {signatureServices.map((srv, idx) => {
                const isSelected = idx === activeServiceIdx;
                return (
                  <div key={srv.number} className={idx >= 4 ? "hidden md:block" : ""}>
                    <TiltCard
                      cursorLabel="SCAN"
                      onMouseEnter={() => setActiveServiceIdx(idx)}
                      className="rounded-2xl sm:rounded-[28px]"
                    >
                      <article
                        className={`group relative overflow-hidden rounded-2xl border p-5 text-white transition-all duration-300 sm:rounded-[28px] sm:p-7 ${
                          isSelected
                            ? "border-cyan-400/80 bg-[#0a1638] shadow-2xl ring-1 ring-cyan-400/30"
                            : "border-slate-800 bg-[#070f24] hover:border-cyan-400/50 hover:bg-[#0a1638]"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-black uppercase tracking-[0.25em] text-cyan-400/70 group-hover:text-cyan-300 sm:text-xs">
                            SERVICE // {srv.number}
                          </span>
                          <span className="rounded-full border border-cyan-500/30 bg-cyan-950/60 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-cyan-300 sm:px-3 sm:py-1 sm:text-[11px]">
                            {srv.engine}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-white transition-colors group-hover:text-cyan-300 sm:mt-4 sm:text-2xl">
                          {srv.title}
                        </h3>

                        <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm sm:leading-6">
                          {srv.description}
                        </p>

                        <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3.5 sm:mt-5 sm:pt-4">
                          <Link
                            href={srv.href}
                            data-cursor="EXPLORE"
                            className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-white transition hover:text-cyan-300"
                          >
                            <span>Explore Service</span>
                            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-cyan-400 transition-all group-hover:border-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 sm:h-8 sm:w-8">
                              <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                          </Link>
                          <Link
                            href="/contact"
                            className="text-xs font-bold text-cyan-400 hover:text-cyan-300"
                          >
                            Talk to us →
                          </Link>
                        </div>
                      </article>
                    </TiltCard>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Tech Stack Two-Row Rolling Marquee (directly under Skills section) */}
      <TechStackMarquee />

      {/* 5. Closing Portfolio & Consultation Teaser Banner */}
      <section
        ref={ctaRef}
        onMouseMove={handleCtaMouseMove}
        onMouseLeave={handleCtaMouseLeave}
        className="relative overflow-hidden border-t border-slate-200 bg-white py-14 sm:py-20"
      >
        <div
          ref={ctaGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: 0.4,
            background: "radial-gradient(650px circle at 50% 50%, rgba(37, 99, 235, 0.10), transparent 75%)",
          }}
        />
        <div className="container relative z-10 text-center">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-5">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-blue-600" />
              <span className="text-xs font-black uppercase tracking-[0.38em] text-blue-600">
                Live Builds &amp; Case Studies
              </span>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-blue-600" />
            </div>

            <h2 className="font-display text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">
              Ready to Build{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600 bg-clip-text text-transparent">
                Cloud-Native Software?
              </span>
            </h2>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Explore our shipped SaaS platforms, mobile apps, and AI workflows—or book a consultation with our senior engineering team.
            </p>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/contact"
                data-cursor="LET'S GO"
                className="inline-flex items-center gap-2.5 rounded-full bg-blue-600 px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-white shadow-soft transition-transform duration-300 hover:scale-105 hover:bg-blue-700 sm:text-sm"
              >
                <span>Talk to us</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/portfolio"
                data-cursor="EXPLORE"
                className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-slate-800 shadow-sm transition hover:border-blue-300 hover:bg-slate-50 sm:text-sm"
              >
                <span>Explore Portfolio</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
