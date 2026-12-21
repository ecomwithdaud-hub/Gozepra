"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  FileText,
  Globe2,
  HelpCircle,
  Layers,
  MessageCircle,
  PhoneCall,
  Scissors,
  Search,
  ShieldCheck,
  Code2,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Stethoscope,
  TrendingUp,
  Truck,
  UtensilsCrossed,
  Wrench,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { TiltCard } from "@/components/ui/TiltCard";
import { siteMeta } from "@/lib/site";
import { TrustedByMarquee } from "@/components/sections/trusted-by-marquee";
import { TechStackMarquee } from "@/components/sections/tech-stack-marquee";
import { CharacterGuide } from "@/components/playful/CharacterGuide";

// Industry Profiles tailored to real-world clients
const INDUSTRY_PROFILES = [
  {
    id: "contractors",
    name: "Contractors & Home Services",
    shortTitle: "Home Services & Cleaning",
    microTag: "Roofing, Plumbing, Cleaning",
    subtitle: "Roofing, Plumbing, HVAC, Cleaning & Auto",
    icon: Wrench,
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80",
    badge: "Most Popular For Local Leads",
    color: "from-amber-500/20 to-orange-500/20",
    border: "border-amber-500/30",
    accent: "text-amber-400",
    headline: "Turn Google searches into emergency calls and booked service jobs.",
    plainExplanation:
      "When someone's roof leaks or pipe bursts, they don't care about coding languages. They want a phone number they can trust in 3 seconds. We build high-speed mobile websites with tap-to-call buttons, instant quote calculators, and top ranking on Google Maps so local homeowners call you first.",
    whatWeDeliver: [
      "Tap-to-Call emergency buttons on every mobile screen",
      "Instant estimate & zip code service area checkers",
      "Google Maps local optimization (#1 in your service radius)",
      "Automated lead alerts sent straight to your phone & SMS",
    ],
    liveDemos: [
      { name: "Summit Commercial Roofing", demoUrl: "https://summit-commercial-roofing.vercel.app/" },
      { name: "ClearFlow Plumbing & Drain", demoUrl: "https://clearflow-plumbing.vercel.app/" },
      { name: "Apex Precision Auto Care", demoUrl: "https://apex-auto-care.vercel.app/" },
    ],
  },
  {
    id: "healthcare",
    name: "Clinics, MedSpas & Doctors",
    shortTitle: "Clinics & Doctors",
    microTag: "Dentists, MedSpa, Care",
    subtitle: "Dentists, Aesthetic Clinics, Wellness & Doctors",
    icon: Stethoscope,
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80",
    badge: "High Patient Trust",
    color: "from-cyan-500/20 to-blue-500/20",
    border: "border-cyan-500/30",
    accent: "text-cyan-400",
    headline: "Inspire confidence, showcase before/afters, and book appointments 24/7.",
    plainExplanation:
      "Patients look for clean professionalism, verified credentials, and an effortless way to book a consultation without waiting on hold. We give your practice a medical-grade online image with automated appointment booking and patient intake forms.",
    whatWeDeliver: [
      "HIPAA/privacy-conscious online consultation booking",
      "Interactive before-and-after treatment visual galleries",
      "Patient reviews & doctor credential trust cards",
      "24/7 automated instant assistant for booking inquiries",
    ],
    liveDemos: [
      { name: "Glow Aesthetics & MedSpa", demoUrl: "https://glow-medspa.vercel.app/" },
      { name: "Apex Family Dental Clinic", demoUrl: "https://apex-family-dental.vercel.app/" },
    ],
  },
  {
    id: "textiles-manufacturing",
    name: "Textiles, Manufacturing & Export",
    shortTitle: "Textile & Manufacturing",
    microTag: "Mills, Fabrics, B2B",
    subtitle: "Garments, Fabrics, Mills & B2B Production",
    icon: Scissors,
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80",
    badge: "Built for Wholesale & Exporters",
    color: "from-emerald-500/20 to-teal-500/20",
    border: "border-emerald-500/30",
    accent: "text-emerald-400",
    headline: "Showcase manufacturing capacity, digital catalogs & secure international buyers.",
    plainExplanation:
      "Whether you run a textile mill in Faisalabad exporting containers to Europe or a domestic manufacturer supplying brands, international buyers need to verify your factory certifications, machine capacity, fabric specs, and send bulk RFQ inquiries directly.",
    whatWeDeliver: [
      "Digital swatch & high-res fabric product catalogs",
      "Factory machinery, GSM specifications & compliance certifications",
      "International RFQ (Request For Quotation) inquiry portal",
      "Direct priority phone & email communication for wholesale buyers",
    ],
    liveDemos: [
      { name: "Silk & Cotton Mills Portal", demoUrl: "/portfolio#client-websites" },
      { name: "B2B Manufacturing Architecture", demoUrl: "/case-studies" },
    ],
  },
  {
    id: "retail-ecommerce",
    name: "Retail, Boutiques & E-Commerce",
    shortTitle: "Retail & E-Commerce",
    microTag: "Boutiques, Brands, Carts",
    subtitle: "Fashion, Accessories, Jewelry & Consumer Brands",
    icon: ShoppingBag,
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80",
    badge: "Higher Conversion Rates",
    color: "from-pink-500/20 to-rose-500/20",
    border: "border-pink-500/30",
    accent: "text-pink-400",
    headline: "A fast, stylish store with a smart assistant that takes orders while you sleep.",
    plainExplanation:
      "Slow shopping websites lose 50% of shoppers before they even see a product. We build lightning-fast online stores with smooth checkouts and automated digital assistants that answer customer questions about sizing, delivery, and payments instantly.",
    whatWeDeliver: [
      "Sub-second load times that keep mobile shoppers buying",
      "Automated instant order notifications & status tracking",
      "Cash on Delivery (COD) & card payment integrations",
      "Abandoned cart recovery systems that bring back lost sales",
    ],
    liveDemos: [
      { name: "Moda Lux Apparel Store", demoUrl: "/website-development" },
      { name: "Wiki RG High-Speed Store", demoUrl: "/portfolio#web-demos" },
    ],
  },
  {
    id: "restaurants-hospitality",
    name: "Restaurants & Hospitality",
    shortTitle: "Restaurants & Dining",
    microTag: "Cafes, Menus, Dining",
    subtitle: "Cafes, Fine Dining, Bistros & Event Venues",
    icon: UtensilsCrossed,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80",
    badge: "Local Foot Traffic",
    color: "from-red-500/20 to-orange-500/20",
    border: "border-red-500/30",
    accent: "text-red-400",
    headline: "Mouth-watering visual menus, table reservations, and more diners in your seats.",
    plainExplanation:
      "When people are hungry, they look up menus on their phones. We build gorgeous, mobile-friendly menus that load instantly, with one-tap Google Maps directions and table booking so you stay full on weekends.",
    whatWeDeliver: [
      "Mobile-optimized photo menus with dietary & pricing tags",
      "Instant table reservation system with SMS confirmation",
      "One-tap directions to your front door on Google Maps",
      "Private event & catering inquiry forms",
    ],
    liveDemos: [
      { name: "Veloce Italian Bistro", demoUrl: "https://veloce-bistro.vercel.app/" },
    ],
  },
  {
    id: "tech-startups",
    name: "Tech Startups & Modern Brands",
    shortTitle: "Tech Startups & AI",
    microTag: "SaaS, AI, Platforms",
    subtitle: "SaaS Platforms, AI Tools & Digital Enterprises",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80",
    badge: "Advanced Next.js 15 & AI",
    color: "from-indigo-500/20 to-purple-500/20",
    border: "border-indigo-500/30",
    accent: "text-indigo-400",
    headline: "Silicon Valley-grade Next.js architecture, AI agents, and custom software.",
    plainExplanation:
      "If you do understand technology, you will appreciate our craftsmanship: Next.js 15 App Router, React Server Components, sub-0.8s edge caching, custom LLM fine-tuning, autonomous CRM agents, and bank-grade data security.",
    whatWeDeliver: [
      "100% bespoke Next.js 15 & Tailwind CSS codebases",
      "Autonomous AI bots & CRM pipeline integrations",
      "Multi-region edge hosting with 99+ Google Lighthouse scores",
      "Full GitHub source code ownership with zero proprietary lock-in",
    ],
    liveDemos: [
      { name: "28 Sample Industry Demos", demoUrl: "/portfolio#web-demos" },
      { name: "Enterprise Architecture Studies", demoUrl: "/case-studies" },
    ],
  },
  {
    id: "schools",
    name: "Schools and Education",
    shortTitle: "Schools & Education",
    microTag: "Admissions, Fees, Apps",
    subtitle: "Schools, Colleges, Academies & Coaching",
    icon: Building2,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80",
    badge: "Built for Schools",
    color: "from-emerald-500/20 to-teal-500/20",
    border: "border-emerald-500/30",
    accent: "text-emerald-400",
    headline: "Replace paper files and fee registers with one simple school system.",
    plainExplanation:
      "Parents should not have to call the office at 9 PM to ask about admissions or fee slips. We build clean school websites, parent and teacher mobile apps, attendance and fee tracking, enquiry chatbots, and fast report card tools.",
    whatWeDeliver: [
      "School website with clear admission forms & fee structure",
      "Parent and teacher mobile app for daily updates",
      "Attendance, fee tracking & report card automation",
      "24/7 enquiry chatbot for common parent questions",
    ],
    liveDemos: [
      { name: "Explore School Solutions", demoUrl: "/industries/schools" },
      { name: "Free Website Audit", demoUrl: "/contact?service=website-audit" },
    ],
  },
  {
    id: "real-estate",
    name: "Real Estate",
    shortTitle: "Real Estate",
    microTag: "Listings, CRM, Follow-ups",
    subtitle: "Agents, Property Dealers & Housing Societies",
    icon: Globe2,
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80",
    badge: "Built for Real Estate",
    color: "from-amber-500/20 to-orange-500/20",
    border: "border-amber-500/30",
    accent: "text-amber-400",
    headline: "Stop losing property leads inside messy WhatsApp chats and Excel sheets.",
    plainExplanation:
      "When a buyer asks about a plot or house, slow follow-up kills the deal. We build fast property listing websites, lead capture forms, a simple CRM dashboard, automated follow-up reminders, and dedicated project pages for housing societies.",
    whatWeDeliver: [
      "Mobile-friendly property listing & society project pages",
      "Simple CRM dashboard replacing Excel lead sheets",
      "Automated WhatsApp & email follow-up reminders",
      "Lead capture forms routed straight to your agents",
    ],
    liveDemos: [
      { name: "Explore Real Estate Solutions", demoUrl: "/industries/real-estate" },
      { name: "Free Website Audit", demoUrl: "/contact?service=website-audit" },
    ],
  },
];

// Plain English Solutions - Lead Software, SaaS & Mobile Services First + Existing Offerings
const PLAIN_ENGLISH_SOLUTIONS = [
  {
    number: "01",
    title: "Custom Cloud-Native Software",
    subtitle: "Software Development",
    href: "/services/software-development",
    icon: Code2,
    badge: "Lead Offering",
    image: "/portfolio/web-apps/content-repurposing-platform.png",
    pills: ["☁️ Cloud-Native", "🔐 Secure APIs", "⚡ Enterprise Scale"],
    description:
      "Tailored business software, portals, and internal operations platforms built to automate workflows and scale reliably.",
    bullets: [
      "Custom dashboards, client portals & backend APIs",
      "Cloud-native architecture on AWS, Docker & PostgreSQL",
      "100% source code & IP ownership from day one",
    ],
  },
  {
    number: "02",
    title: "SaaS App & Product Engineering",
    subtitle: "SaaS App & Product Development",
    href: "/services/saas-development",
    icon: Layers,
    badge: "Lead Offering",
    image: "/portfolio/wiki-rg/wiki-rg-analytics.jpeg",
    pills: ["🚀 Multi-Tenant", "💳 Stripe Billing", "🤖 Embedded AI"],
    description:
      "Launch and scale subscription-ready SaaS products complete with user accounts, team workspaces, billing, and analytics.",
    bullets: [
      "Rapid MVP to enterprise multi-tenant architecture",
      "Built-in subscriptions, auth & real-time dashboards",
      "Engineered for high uptime and global users",
    ],
  },
  {
    number: "03",
    title: "iOS & Android Mobile Apps",
    subtitle: "Mobile App Development",
    href: "/services/mobile-app-development",
    icon: Smartphone,
    badge: "Lead Offering",
    image: "/portfolio/web-apps/resume-optimization-platform.png",
    pills: ["📱 iOS & Android", "🔔 Push Alerts", "⚡ Native Speed"],
    description:
      "Put your business in every customer's pocket with sleek, fast iOS and Android apps built with React Native and Flutter.",
    bullets: [
      "Cross-platform & native iOS / Android builds",
      "Offline sync, push notifications & secure payments",
      "Complete App Store & Google Play launch support",
    ],
  },
  {
    number: "04",
    title: "High-Conversion Web Platforms",
    subtitle: "Web Development",
    href: "/services/web-development",
    icon: Globe2,
    badge: "Web & Portals",
    image: "/portfolio/websites/custom-frontend-showcase.jpg",
    pills: ["⚡ <1s Speed", "📱 100% Mobile", "🛍️ E-Commerce"],
    description:
      "Fast, modern web applications and digital storefronts that load in under a second and turn visitors into customers.",
    bullets: [
      "Loads in under 1 second on any mobile network",
      "Next.js, React, WordPress, Webflow & Shopify builds",
      "You own 100% of your platform with zero lock-in",
    ],
  },
  {
    number: "05",
    title: "24/7 AI Agents & Automation",
    subtitle: "AI Agents / Bots",
    href: "/services/ai-agents-bots",
    icon: Bot,
    badge: "Replace Manual Work",
    image: "/portfolio/web-apps/interactive-story-experience.png",
    pills: ["🤖 24/7 AI Bot", "📞 Voice & Chat", "⚡ Make / n8n"],
    description:
      "Autonomous AI chat & voice agents and workflow automations that answer inquiries in seconds, qualify leads, and sync your CRM.",
    bullets: [
      "Answers customer questions & books leads 24/7",
      "Automates repetitive ops with Make, n8n & Zapier",
      "Cuts manpower costs while multiplying output",
    ],
  },
  {
    number: "06",
    title: "Search, Growth & Managed Care",
    subtitle: "SEO, Marketing & Cloud Support",
    href: "/services/seo-geo-aeo",
    icon: Search,
    badge: " Scale & Support",
    image: "/portfolio/marketing/campaign-spend-proof-01.jpeg",
    pills: ["📍 SEO / AEO", "🎯 Paid Growth", "🛡️ 24/7 Support"],
    description:
      "Rank across Google & AI search engines, scale acquisition campaigns, and keep your cloud infrastructure running smoothly.",
    bullets: [
      "Technical SEO, GEO/AEO & local Google Maps dominance",
      "Data-driven Meta, Google & B2B cold outreach",
      "100% managed cloud hosting, security & updates",
    ],
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "1",
    title: "15-Minute Friendly Chat",
    duration: "Day 1",
    image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&w=500&q=80",
    description:
      "No tech jargon. Tell us what your business does and the results you want.",
    icon: PhoneCall,
  },
  {
    step: "2",
    title: "100% Done-For-You Build",
    duration: "Days 2 - 12",
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=500&q=80",
    description:
      "We write, design, code, and test on all mobile devices while you relax.",
    icon: Layers,
  },
  {
    step: "3",
    title: "Hand-off & Peace of Mind",
    duration: "Day 14+",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=500&q=80",
    description:
      "Live launch + 5-min video guide + 24/7 team standby whenever needed.",
    icon: CheckCircle2,
  },
];

export function HumanBusinessBridge() {
  const [selectedIndustry, setSelectedIndustry] = useState(INDUSTRY_PROFILES[0]);
  const [mode, setMode] = useState("plain"); // 'plain' or 'technical'

  return (
    <>
    <section className="relative overflow-hidden bg-slate-50 py-12 text-slate-900 border-t border-slate-200 sm:py-20 lg:py-24">
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-0 h-[450px] w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-500/10 via-indigo-500/5 to-transparent blur-[140px]" />
        <div className="absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-emerald-500/5 blur-[130px]" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header: Plain English Promise */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-700 sm:px-4 sm:py-1.5 sm:text-xs sm:tracking-[0.25em]">
            <Sparkles className="h-3.5 w-3.5" />
            Simple & Transparent For Business Owners
          </div>

          <h2 className="mt-4 font-display text-2xl font-black tracking-tight text-slate-900 sm:mt-5 sm:text-5xl sm:leading-tight">
            No Tech Jargon. Just{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600 bg-clip-text text-transparent">
              Real Results For Your Business.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-3xl text-xs leading-relaxed text-slate-600 line-clamp-3 sm:mt-4 sm:text-lg sm:line-clamp-none">
            Whether you run a roofing company, a dental clinic, a textile factory, or an online boutique—you do not need to understand coding or artificial intelligence.{" "}
            <span className="font-semibold text-slate-900">
              Under the supervision of Mr. Daud Lashari and our specialized team
            </span>
            , we build your software, mobile apps, and AI systems, bring you customers, and handle all the technology from A to Z.
          </p>

          {/* Mode Switcher Pill */}
          <div className="mt-5 inline-flex items-center rounded-full border border-slate-200 bg-white p-1 shadow-md backdrop-blur-xl sm:mt-7 sm:p-1.5">
            <button
              onClick={() => setMode("plain")}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-all sm:gap-2 sm:px-5 sm:py-2 sm:text-sm ${
                mode === "plain"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span>💡 Plain English (For Business Owners)</span>
            </button>
            <button
              onClick={() => setMode("technical")}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-all sm:gap-2 sm:px-5 sm:py-2 sm:text-sm ${
                mode === "technical"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span>⚡ Deep Tech & Architecture (For CTOs)</span>
            </button>
          </div>
        </div>

        {/* ============================================================== */}
        {/* INTERACTIVE INDUSTRY MATCH MAKER */}
        {/* ============================================================== */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm sm:mt-16 sm:rounded-3xl sm:p-10">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">
                Step 1: Choose Your Business Type
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                See Exactly What We Build For Your Industry
              </h3>
            </div>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-medium text-slate-600">
              Click any industry to see live solutions
            </span>
          </div>

          {/* Industry Selection Buttons - Pictorial Form Grid (3 Rows on Mobile, 3 Columns on Tablet, 6 Columns on Desktop) */}
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6 sm:gap-3">
            {INDUSTRY_PROFILES.map((ind) => {
              const Icon = ind.icon;
              const isSelected = selectedIndustry.id === ind.id;
              return (
                <button
                  type="button"
                  key={ind.id}
                  onClick={() => setSelectedIndustry(ind)}
                  className={cn(
                    "group relative flex h-full w-full min-w-0 flex-col items-center justify-between rounded-2xl border p-2 text-center transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 sm:p-2.5",
                    isSelected
                      ? "border-blue-600 bg-blue-50/90 shadow-md ring-2 ring-blue-500/40"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 hover:shadow-sm"
                  )}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-900 shadow-sm">
                    <img
                      src={ind.image}
                      alt={ind.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className={cn(
                        "absolute inset-0 bg-gradient-to-t transition-opacity duration-300",
                        isSelected
                          ? "from-blue-950/80 via-blue-900/20 to-transparent opacity-90"
                          : "from-slate-950/70 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-40"
                      )}
                    />
                    <span
                      className={cn(
                        "absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-lg backdrop-blur-md transition-all sm:right-2 sm:top-2 sm:h-7 sm:w-7",
                        isSelected
                          ? "bg-blue-600 text-white shadow-sm"
                          : "bg-black/50 text-white/90 group-hover:bg-blue-600 group-hover:text-white"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    {isSelected && (
                      <span className="absolute left-1.5 top-1.5 flex items-center gap-1 rounded-full bg-blue-600 px-1.5 py-0.5 text-[8px] font-bold text-white shadow-sm sm:left-2 sm:top-2 sm:px-2 sm:text-[9px]">
                        <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                        Active
                      </span>
                    )}
                  </div>

                  <div className="mt-2 flex w-full flex-1 flex-col items-center justify-center">
                    <span
                      className={cn(
                        "block w-full !whitespace-normal break-words text-center text-xs font-bold leading-tight transition-colors sm:text-sm",
                        isSelected ? "text-blue-600 font-extrabold" : "text-slate-900 group-hover:text-blue-600"
                      )}
                    >
                      {ind.shortTitle || ind.name}
                    </span>
                    <span className="mt-0.5 block w-full !whitespace-normal text-center text-[10px] font-medium leading-tight text-slate-500">
                      {ind.microTag}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Industry Detail Showcase */}
          <div className="mt-6 flex justify-center">
            <CharacterGuide
              avatarId={4}
              name="Industry Guide"
              sticker="TAP A TILE"
              badge="🧭"
              message="Tap any industry tile above—including Schools & Real Estate—to see what we build for your business."
            />
          </div>
          <div className="mt-6 rounded-2xl border-2 border-slate-900 bg-slate-50/60 p-4 shadow-[5px_5px_0px_#0f172a] sm:p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              {/* Left Column: Clear Explanation & Deliverables */}
              <div className="lg:col-span-7">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-blue-700">
                  <span className="text-slate-900 font-extrabold">{selectedIndustry.name}</span>
                  <span className="text-blue-400">•</span>
                  <span>{selectedIndustry.badge}</span>
                </div>

                <h4 className="mt-4 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                  {selectedIndustry.headline}
                </h4>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {selectedIndustry.plainExplanation}
                </p>

                <div className="mt-6 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    What we build & set up for you:
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {selectedIndustry.whatWeDeliver.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3 text-xs font-medium text-slate-800 sm:text-sm"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Live Demos & Fast Action */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-800 bg-[#070f24] p-6 shadow-xl text-white">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                      Ready-To-Inspect Live Demos
                    </span>
                    <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>

                  <p className="mt-2 text-xs text-slate-300">
                    See working examples we engineered for this exact industry:
                  </p>

                  <div className="mt-4 space-y-2.5">
                    {selectedIndustry.liveDemos.map((demo, idx) => (
                      <a
                        key={idx}
                        href={demo.demoUrl}
                        target={demo.demoUrl.startsWith("http") ? "_blank" : "_self"}
                        rel="noreferrer"
                        className="group flex items-center justify-between rounded-xl border border-slate-700/80 bg-slate-900/90 p-3.5 transition-all hover:border-cyan-400 hover:bg-slate-800"
                      >
                        <span className="text-xs font-semibold text-white group-hover:text-cyan-300 sm:text-sm">
                          {demo.name}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-cyan-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-slate-800 pt-5 text-center">
                    <Link
                      href="/contact"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-soft transition-all hover:bg-blue-700"
                    >
                      <span>Talk to us — Build Software For Your Business</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <p className="mt-2 text-[11px] text-slate-400">
                      Free consultation • Direct chat with Mr. Daud Lashari & team
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* TRUSTED BY 35+ BUSINESSES MARQUEE (Placed right before What We Actually Solve For You) */}
    <TrustedByMarquee />

    {/* ============================================================== */}
    {/* WHAT WE ACTUALLY SOLVE FOR YOU */}
    {/* ============================================================== */}
    <section className="relative overflow-hidden border-t border-slate-200 bg-slate-50 py-12 text-slate-900 sm:py-20">
      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">
              Everything Under One Roof
            </p>
            <h3 className="mt-2 font-display text-2xl font-black text-slate-900 sm:text-4xl">
              What We Actually Solve For You
            </h3>
            <p className="mt-2 text-xs text-slate-600 sm:mt-3 sm:text-base">
              Cloud-native software, SaaS products, mobile apps, AI automation, and digital growth—engineered under one roof.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:mt-12 sm:gap-6 lg:grid-cols-3">
            {PLAIN_ENGLISH_SOLUTIONS.map((sol, solIdx) => {
              const Icon = sol.icon;
              return (
                <div key={sol.number} className="h-full">
                  <TiltCard cursorLabel="VIEW" className="h-full rounded-2xl sm:rounded-3xl">
                    <div className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-[#070f24] text-white shadow-xl shadow-slate-950/20 transition-all hover:border-cyan-400/50 hover:bg-[#0a1638] hover:shadow-cyan-950/20 sm:rounded-3xl">
                      <div>
                        {/* Pictorial Image Header with Overlaid Icon */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                          <img
                            src={sol.image}
                            alt={sol.title}
                            className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#070f24] via-[#070f24]/30 to-transparent" />
                          <span className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-500/30 bg-[#070f24]/90 text-cyan-400 backdrop-blur-md sm:h-11 sm:w-11 sm:rounded-xl">
                            <Icon className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
                          </span>
                          <span className="absolute right-2 top-2 rounded-full border border-slate-700 bg-slate-900/90 px-1.5 py-0.5 font-mono text-[8px] font-bold text-cyan-300 sm:px-2.5 sm:text-[11px]">
                            {sol.number}
                          </span>
                        </div>

                        <div className="p-3 sm:p-6">
                          <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-950/60 px-1.5 py-0.5 text-[8px] font-bold text-cyan-300 sm:px-3 sm:text-[11px]">
                            {sol.badge}
                          </span>
                          <h4 className="mt-1 font-display text-xs font-bold leading-tight text-white group-hover:text-cyan-300 sm:mt-2 sm:text-xl">
                            {sol.title}
                          </h4>
                          <p className="mt-0.5 text-[9px] font-semibold text-slate-400 sm:text-xs">
                            {sol.subtitle}
                          </p>

                          {/* Mobile: Visual Micro-Pills instead of bulky paragraphs */}
                          <div className="mt-2 flex flex-wrap gap-1 sm:hidden">
                            {sol.pills?.map((pill, pIdx) => (
                              <span key={pIdx} className="rounded bg-slate-900/90 border border-slate-700 px-1.5 py-0.5 text-[8px] font-medium text-cyan-300">
                                {pill}
                              </span>
                            ))}
                          </div>

                          {/* Desktop: Full text */}
                          <div className="hidden sm:block">
                            <p className="mt-3 text-sm leading-relaxed text-slate-300">
                              {sol.description}
                            </p>
                            <ul className="mt-3 space-y-1.5">
                              {sol.bullets.map((b, bIdx) => (
                                <li
                                  key={bIdx}
                                  className="flex items-start gap-2 text-xs font-medium text-slate-200"
                                >
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <Link href={sol.href || "/services"} className="mx-3 mb-2.5 flex items-center justify-between border-t border-slate-800 pt-2 text-[9px] font-bold text-cyan-400 hover:text-cyan-300 sm:mx-6 sm:mb-5 sm:pt-4 sm:text-xs">
                        <span>Explore Service</span>
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1 sm:h-4 sm:w-4" />
                      </Link>
                    </div>
                  </TiltCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>

    {/* OUR TECH STACK MARQUEE (Placed immediately after What We Actually Solve For You) */}
    <TechStackMarquee />

    {/* ============================================================== */}
    {/* 3-STEP "HOW IT WORKS" ROADMAP (DISPELLING TECH FEAR) */}
    {/* ============================================================== */}
    <section className="relative overflow-hidden border-t border-slate-200 bg-slate-50 py-12 text-slate-900 sm:py-20">
      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm sm:rounded-3xl sm:p-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-blue-700">
              <Clock className="h-3.5 w-3.5" />
              Painless Client Journey
            </span>
            <h3 className="mt-4 font-display text-2xl font-black text-slate-900 sm:text-4xl">
              How Easy It Is To Work With Us
            </h3>
            <p className="mt-2 text-xs text-slate-600 sm:mt-3 sm:text-base">
              No technical expertise needed on your end. We handle the heavy lifting while you keep running your business.
            </p>
          </div>

          {/* 3 Steps in Three Columns One Row - Pictorial Form on Mobile & Desktop */}
          <div className="mt-8 grid grid-cols-3 gap-2 sm:mt-12 sm:gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-800 bg-[#070f24] text-white shadow-xl shadow-slate-950/15 backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-[#0a1638] sm:rounded-2xl"
                >
                  <div>
                    {/* Pictorial image header */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900 sm:aspect-[16/8]">
                      <img
                        src={s.image}
                        alt={s.title}
                        className="h-full w-full object-cover opacity-80"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070f24] via-[#070f24]/30 to-transparent" />
                      <span className="absolute left-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-md border border-cyan-500/30 bg-[#070f24]/90 text-xs font-bold text-cyan-400 sm:h-9 sm:w-9 sm:rounded-lg sm:text-sm">
                        {s.step}
                      </span>
                      <span className="absolute right-1.5 top-1.5 rounded-full border border-slate-700 bg-slate-900/90 px-1 py-0.5 text-[7px] font-bold text-slate-300 sm:px-2 sm:text-[10px]">
                        {s.duration}
                      </span>
                    </div>

                    <div className="p-2 sm:p-4">
                      <h4 className="font-display text-[11px] font-bold leading-tight text-white sm:text-base">
                        {s.title}
                      </h4>
                      <p className="mt-1 text-[9px] leading-tight text-slate-300 line-clamp-2 sm:text-xs sm:leading-relaxed sm:line-clamp-none">
                        {s.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Leadership & Standards Reassurance Banner */}
          <div className="mt-12 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Our Standards & Written Guarantees
                  </span>
                </div>
                <h4 className="mt-2 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                  Under Direct Supervision of Mr. Daud Lashari & Core Engineering Leads
                </h4>
                <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Every project is assigned a dedicated project manager and personally reviewed by Mr. Daud Lashari before launch. You get 100% source code ownership, zero hidden fees, and lifetime peace of mind.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-soft transition-all hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat With Mr. Daud Lashari</span>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 transition-all hover:bg-slate-50"
                >
                  <span>Read Our Standards</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
