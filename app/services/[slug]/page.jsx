import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Layers,
  Rocket,
  ShieldCheck,
  Zap,
} from "lucide-react";

import { AeoStructuredAnswers } from "@/components/sections/aeo-structured-answers";
import { ContactSection } from "@/components/sections/contact-section";
import { UsaDemoShowcase } from "@/components/sections/usa-demo-showcase";
import { InteractiveServiceDemos } from "@/components/sections/interactive-service-demos";
import { ColdOutreachSection } from "@/components/sections/cold-outreach-section";
import { serviceIconMap } from "@/components/shared/service-card";
import { CyberCircuitBackground } from "@/components/ui/CyberCircuitBackground";
import { TiltCard } from "@/components/ui/TiltCard";
import { SmartImage } from "@/components/media/SmartImage";
import { LoopVideo } from "@/components/media/LoopVideo";
import { ZepMascot } from "@/components/playful/ZepMascot";
import { SpeechBubble } from "@/components/playful/SpeechBubble";
import { services, siteMeta } from "@/lib/site";
import { serviceSeoMap } from "@/lib/service-seo";
import { ALL_TECH_STACK } from "@/lib/techStackData";

const defaultFourStepProcess = [
  {
    number: "01",
    title: "Architecture & Scope",
    description:
      "We align on business goals, system requirements, data models, and milestone deliverables.",
  },
  {
    number: "02",
    title: "Product UI/UX & System Design",
    description:
      "Interactive prototypes, API contracts, and cloud infrastructure blueprints ready for rapid build.",
  },
  {
    number: "03",
    title: "Cloud-Native Engineering",
    description:
      "Senior engineers ship modular, tested, production-grade code with weekly live demos.",
  },
  {
    number: "04",
    title: "Launch, CI/CD & Scale",
    description:
      "Zero-downtime deployment, automated monitoring, full IP handoff, and ongoing support.",
  },
];

const defaultIconBenefits = [
  {
    icon: Zap,
    title: "Sub-Second Cloud Performance",
    description: "Engineered for speed, low latency, and effortless scale under heavy load.",
  },
  {
    icon: ShieldCheck,
    title: "100% IP & Code Ownership",
    description: "Full GitHub repository, clean documentation, and zero vendor lock-in.",
  },
  {
    icon: Layers,
    title: "Modular & API-First",
    description: "Connects cleanly with your CRM, billing, AI models, and internal tools.",
  },
  {
    icon: Rocket,
    title: "Rapid Weekly Delivery",
    description: "Predictable milestones and live staging previews from week one.",
  },
];

const techLogoLookup = new Map(
  ALL_TECH_STACK.map((t) => [t.name.toLowerCase(), t.logo])
);

const serviceVisualFallbacks = {
  "software-development": "/portfolio/web-apps/content-repurposing-platform.png",
  "saas-development": "/portfolio/wiki-rg/wiki-rg-analytics.jpeg",
  "mobile-app-development": "/portfolio/web-apps/resume-optimization-platform.png",
  "web-development": "/portfolio/websites/custom-frontend-showcase.jpg",
  "ai-agents-bots": "/portfolio/web-apps/interactive-story-experience.png",
  "digital-marketing": "/portfolio/marketing/campaign-spend-proof-01.jpeg",
  "ecommerce-solutions": "/portfolio/websites/muhammad-tayyab-showcase.png",
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) return {};

  const seo = serviceSeoMap[slug];
  const title = seo?.title || `${service.title} | Zepra Tech`;
  const description = seo?.description || service.shortDescription;
  const canonicalUrl = `${siteMeta.url}/services/${slug}`;

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "website",
      images: [
        {
          url: "/assets/img/og-share.jpg",
          width: 1200,
          height: 630,
          alt: `${service.title} — Zepra Tech`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/assets/img/og-share.jpg"],
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) notFound();

  const serviceIndex = Math.max(0, services.findIndex((item) => item.slug === slug));
  const serviceAssetKey = `service-${String(serviceIndex + 1).padStart(2, "0")}`;
  const videoKey =
    slug === "ai-agents-bots"
      ? "v5-chatbot-reply"
      : slug === "saas-development" || slug === "mobile-app-development"
      ? "v8-app-idea"
      : null;

  const seo = serviceSeoMap[slug];
  const pageUrl = `${siteMeta.url}/services/${slug}`;
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: seo?.h1 || service.title,
        serviceType: service.title,
        description: seo?.description || service.shortDescription,
        url: pageUrl,
        provider: {
          "@id": "https://gozepra.tech/#organization",
        },
        areaServed: ["United States", "Pakistan", "Middle East", "Europe", "Canada", "Global"],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteMeta.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${siteMeta.url}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  const Icon = serviceIconMap[service.icon];
  const enginePreview =
    service.technologies?.slice(0, 4).join(" • ") || "Next.js • TypeScript • Cloud";
  const heroVisual =
    service.heroImage ||
    serviceVisualFallbacks[slug] ||
    "/portfolio/wiki-rg/wiki-rg-profile.jpeg";
  const steps = service.processSteps || defaultFourStepProcess;
  const benefits = service.iconBenefits || defaultIconBenefits;
  const benefitIcons = [Zap, ShieldCheck, Layers, Rocket];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      {/* Hero with Visual Showcase */}
      <section className="relative isolate overflow-hidden border-b border-slate-200 bg-white py-14 text-slate-900 sm:py-20">
        <CyberCircuitBackground />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 -z-10 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"
        />
        <div className="container relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-sm text-slate-500"
          >
            <Link href="/" className="transition-colors hover:text-blue-600">
              Home
            </Link>
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
            <Link href="/services" className="transition-colors hover:text-blue-600">
              Services
            </Link>
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
            <span aria-current="page" className="font-medium text-slate-900">
              {service.title}
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50 text-blue-600 shadow-sm">
                  {Icon ? <Icon aria-hidden="true" className="h-6 w-6" /> : null}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700 shadow-sm">
                  <Cpu className="h-3.5 w-3.5" />
                  Stack: {enginePreview}
                </span>
              </div>

              <h1 className="mt-5 font-display text-3xl font-bold leading-tight text-slate-900 sm:text-5xl">
                {seo?.h1 || service.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {service.fullDescription}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact#contact"
                  data-cursor="LET'S GO"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700"
                >
                  Talk to us
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <Link
                  href="/portfolio"
                  data-cursor="EXPLORE"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-6 py-3 text-sm font-semibold text-slate-800 transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                >
                  See Live Builds
                </Link>
              </div>

              {/* Zep Explains Callout */}
              <div className="mt-6 flex items-center gap-3">
                <ZepMascot pose="pointing" size={56} animate={false} />
                <SpeechBubble tail="left" className="border-2 border-slate-900 text-xs font-medium shadow-[3px_3px_0px_#0f172a]">
                  <strong className="text-blue-700">Zep explains:</strong> {service.shortDescription}
                </SpeechBubble>
              </div>
            </div>

            {/* Hero Visual Preview */}
            <div className="space-y-4 lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border-[3px] border-slate-900 bg-slate-900 p-2 shadow-[5px_5px_0px_#0f172a]">
                <div className="flex items-center justify-between px-3 py-2 text-xs text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono text-[11px] text-cyan-300">
                    {service.title}
                  </span>
                </div>
                <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-950">
                  <SmartImage
                    assetKey={serviceAssetKey}
                    src={heroVisual}
                    alt={`${service.title} illustration`}
                    fallbackPose="happy"
                    fallbackLabel={service.title}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
              {videoKey && (
                <LoopVideo assetKey={videoKey} label={`${service.title} preview`} fallbackPose="thumbs-up" />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4 Icon Benefits + Deliverables */}
      <section className="border-t border-slate-200 bg-slate-50/70 py-14 text-slate-900 sm:py-20">
        <div className="container">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, idx) => {
              const BIcon = b.icon || benefitIcons[idx % benefitIcons.length];
              return (
                <div
                  key={b.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
                    <BIcon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {b.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {b.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Core Capabilities
              </h3>
              <ul className="mt-4 space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="font-display text-xl font-bold text-slate-900">
                What You Receive
              </h3>
              <ul className="mt-4 space-y-3">
                {service.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {slug === "web-development" ? (
        <UsaDemoShowcase initialLimit={12} showViewAllLink={true} />
      ) : null}

      {slug === "ai-agents-bots" ||
      slug === "software-development" ||
      slug === "saas-development" ||
      slug === "ecommerce-solutions" ? (
        <InteractiveServiceDemos />
      ) : null}

      {slug === "cold-outreach" ? <ColdOutreachSection /> : null}

      {/* Full-Color Tech Icons */}
      <section className="border-t border-slate-200 bg-white py-14 text-slate-900 sm:py-16">
        <div className="container">
          <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Technologies We Use
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {service.technologies.map((technology) => {
              const logoUrl = techLogoLookup.get(technology.toLowerCase());
              return (
                <span
                  key={technology}
                  className="inline-flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm"
                >
                  {logoUrl ? (
                    <img
                      src={logoUrl}
                      alt={`${technology} logo`}
                      className="h-5 w-5 object-contain"
                    />
                  ) : (
                    <Cpu className="h-4 w-4 text-blue-600" />
                  )}
                  <span>{technology}</span>
                </span>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Step Process + Short CTA */}
      <section className="border-t border-slate-200 bg-slate-50/70 py-14 text-slate-900 sm:py-20">
        <div className="container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                4-Step Delivery Process
              </h2>
              <p className="mt-1 text-sm text-slate-600 sm:text-base">
                Predictable engineering cycles from architecture to production launch.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
            >
              <span>Talk to us</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.slice(0, 4).map((step) => (
              <TiltCard key={step.number} className="rounded-2xl">
                <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm transition-all duration-300 hover:border-blue-400 hover:shadow-md">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 font-mono text-xs font-bold text-blue-700">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {step.description}
                  </p>
                </article>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <AeoStructuredAnswers
        pageUrl={`https://gozepra.tech/services/${service.slug}`}
        pageTitle={`${service.title} | Zepra Tech`}
        aiSummaryTitle={`What is ${service.title} at Zepra Tech?`}
        aiSummaryBody={service.fullDescription}
      />

      <ContactSection showHeader={false} />
    </>
  );
}
