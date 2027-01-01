"use client";

import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

import { Logo } from "@/components/shared/logo";
import { useLanguage } from "@/components/providers/language-provider";
import { siteMeta, socialLinks } from "@/lib/site";
import { GlobalEdgeTelemetry } from "@/components/ui/GlobalEdgeTelemetry";
import { ZepMascot } from "@/components/playful/ZepMascot";

function XIcon({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const socialIcons = {
  LinkedIn: Linkedin,
  Instagram: Instagram,
  Facebook: Facebook,
  X: XIcon,
};

const navigationGroups = [
  {
    title: "Services",
    links: [
      { label: "Software Development", href: "/services/software-development" },
      { label: "SaaS App & Product Development", href: "/services/saas-development" },
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
      { label: "Web Development", href: "/services/web-development" },
      { label: "AI Automation", href: "/services/ai-agents-bots" },
      { label: "Cold Outreaching", href: "/cold-outreaching" },
      { label: "UI/UX & Graphic Design", href: "/services/graphic-design" },
      { label: "Ecommerce", href: "/services/ecommerce-solutions" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Schools & Education", href: "/industries/schools" },
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "Workflow Automation", href: "/services#ai-agents-bots" },
      { label: "AI Ops", href: "/services#ai-agents-bots" },
      { label: "Enterprise Systems", href: "/services" },
    ],
  },
  {
    title: "Products / Tech Stack",
    links: [
      { label: "Jharoka", href: "/products/jharoka" },
      { label: "Web Platforms", href: "/website-development" },
      { label: "Mobile Platforms", href: "/services" },
      { label: "APIs", href: "/services" },
      { label: "Cloud Infrastructure", href: "/services" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Memes", href: "/memes" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Case Studies", href: "/portfolio#case-studies-section" },
      { label: "Sample Demos (28)", href: "/portfolio#web-development" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Portfolio & Case Studies", href: "/portfolio" },
      { label: "Careers", href: "/contact" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

const partners = [
  { name: "Google", mark: "google" },
  { name: "Microsoft", mark: "microsoft" },
  { name: "AWS", mark: "aws" },
  { name: "Shopify", mark: "shopify" },
  { name: "Salesforce", mark: "salesforce" },
];

const defaultLocations = [
  {
    flag: "🇺🇸",
    name: "USA",
    detail: "Middletown, Delaware",
    note: "Serving US & International Clients",
  },
  {
    flag: "🇵🇰",
    name: "Pakistan (HQ)",
    detail:
      "Corporate Office DHA Phase 8, Broadway Commercial, Lahore Pakistan",
  },
  {
    flag: "🌍",
    name: "Remote Offshore Operations",
    detail:
      "Remote engineering and client delivery across Middle East, Europe & Canada.",
  },
  {
    flag: "🌐",
    name: "Global Reach",
    detail: "Distributed delivery for clients across multiple time zones.",
  },
];

const footerSocialLinks = [
  ...socialLinks.map((social) => ({
    ...social,
    label: social.label === "X" ? "X / Twitter" : social.label,
  })),
];

const contactIconWrap =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-800 bg-[#0a1638] text-cyan-400 ring-1 ring-slate-800 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white";

const footerGroupKeys = {
  Services: "services",
  Solutions: "solutions",
  "Products / Tech Stack": "products",
  Resources: "resources",
  Company: "company",
};

const footerLinkKeys = {
  "Web Development": "webDevelopment",
  "AI Automation": "aiAutomation",
  "Mobile Apps": "mobileApps",
  Cloud: "cloud",
  "UI/UX": "uiux",
  Ecommerce: "ecommerce",
  "Custom Software": "customSoftware",
  "Workflow Automation": "workflowAutomation",
  "AI Ops": "aiOps",
  "Enterprise Systems": "enterpriseSystems",
  "Web Platforms": "webPlatforms",
  "Mobile Platforms": "mobilePlatforms",
  APIs: "apis",
  "Cloud Infrastructure": "cloudInfrastructure",
  Blogs: "blogs",
  "Case Studies": "caseStudies",
  Portfolio: "portfolio",
  Guides: "guides",
  News: "news",
  "About Us": "aboutUs",
  Careers: "careers",
  "Contact Us": "contactUs",
  "Partner Program": "partnerProgram",
};

export function SiteFooter() {
  const { t } = useLanguage();
  const rawLocations = t("footer.locations");
  const translatedLocations = Array.isArray(rawLocations) ? rawLocations : defaultLocations;

  const getTranslation = (key, fallback) => {
    const val = t(key);
    return val && typeof val === "string" && !val.startsWith("footer.") ? val : fallback;
  };

  return (
    <footer className="section-shell-tight relative border-t border-slate-800 bg-[#070f24] text-white">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

      <div className="w-full px-6 lg:px-12">
        <div className="flex flex-col gap-6 border-b border-slate-800 pb-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-sm">
            <Logo dark />
            <p className="mt-4 text-sm leading-7 text-slate-400">
              {getTranslation("footer.tagline", "Cloud-native software, SaaS, mobile apps, AI automation, digital marketing & development.")}
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm text-slate-300 sm:flex-row sm:flex-wrap sm:gap-5">
            <a
              href={`mailto:${siteMeta.email}`}
              className="group inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-cyan-300"
            >
              <span className={contactIconWrap}>
                <Mail className="h-4 w-4" />
              </span>
              {siteMeta.email}
            </a>
            <a
              href={`tel:${siteMeta.phoneRaw || "+13024694003"}`}
              className="group inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-cyan-300"
            >
              <span className={contactIconWrap}>
                <Phone className="h-4 w-4" />
              </span>
              {siteMeta.phone || "+1 (302) 469-4003"}
            </a>
            <a
              href={`tel:${siteMeta.phonePkRaw || "+923204154156"}`}
              className="group inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-cyan-300"
            >
              <span className={contactIconWrap}>
                <Phone className="h-4 w-4" />
              </span>
              PK: {siteMeta.phonePk || "+92 320 4154156"}
            </a>
            <a
              href={`https://wa.me/923204154156?text=${encodeURIComponent("Hi Zepra Tech! I'd like to discuss a project.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-emerald-300"
            >
              <span className={contactIconWrap}>
                <MessageCircle className="h-4 w-4" />
              </span>
              WhatsApp (PK): {siteMeta.phonePk || "+92 320 4154156"}
            </a>
          </div>
        </div>

        {/* Global Edge Telemetry Bar (Desktop only) */}
        <div className="hidden md:block py-6 border-b border-slate-800">
          <GlobalEdgeTelemetry />
        </div>

        <nav aria-label="Footer navigation" className="py-6 sm:py-8">
          <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 xl:grid-cols-5">
            {navigationGroups.map((group) => {
              const isSecondaryOnMobile =
                group.title === "Solutions" ||
                group.title === "Products / Tech Stack" ||
                group.title === "Resources";

              return (
                <div
                  key={group.title}
                  className={isSecondaryOnMobile ? "hidden md:block" : ""}
                >
                  <h3 className="font-display text-sm font-semibold text-white sm:text-base">
                    {getTranslation(`footer.${footerGroupKeys[group.title]}`, group.title)}
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-xs text-slate-400 sm:mt-4 sm:space-y-3 sm:text-sm">
                    {group.links.map((link) => (
                      <li key={`${group.title}-${link.label}`}>
                        <Link
                          href={link.href}
                          className="transition-colors duration-200 hover:text-cyan-300"
                        >
                          {getTranslation(`footer.links.${footerLinkKeys[link.label]}`, link.label)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </nav>

        {/* Technology Partners (Desktop only) */}
        <div className="hidden md:block border-t border-b border-slate-800 py-6">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              {getTranslation("footer.technology", "PLATFORMS & CLOUD ECOSYSTEM")}
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-3 sm:gap-4">
              {partners.map((partner) => (
                <div
                  key={partner.mark}
                  className="flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-800 bg-[#0a1638] px-4 py-2 text-slate-200 shadow-sm transition-all duration-300 hover:border-cyan-500/40 hover:bg-slate-900 hover:text-white"
                >
                  <PartnerMark mark={partner.mark} />
                  {partner.mark === "shopify" ? (
                    <span className="whitespace-nowrap text-xs font-semibold">
                      Shopify
                    </span>
                  ) : partner.mark === "salesforce" ? (
                    <span className="text-sm font-semibold">salesforce</span>
                  ) : (
                    <span className="text-sm font-semibold">
                      {partner.mark === "aws" ? "aws" : partner.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Global Presence (USA & PK HQ on mobile, all 4 on desktop) */}
        <section aria-labelledby="global-presence-heading" className="py-6 sm:py-8 border-t border-slate-800 md:border-t-0">
          <h3
            id="global-presence-heading"
            className="font-display text-base font-semibold text-white sm:text-lg"
          >
            {getTranslation("footer.globalPresence", "Global Presence")}
          </h3>
          <div className="mt-4 grid gap-4 sm:mt-5 sm:gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {defaultLocations.map((location, index) => {
              const translatedLocation = translatedLocations?.[index] ?? location;
              const isSecondaryLocation = index >= 2;

              return (
                <div
                  key={location.name}
                  className={`min-w-0 ${isSecondaryLocation ? "hidden md:block" : ""}`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg sm:text-xl" aria-hidden="true">
                      {location.flag}
                    </span>
                    <h4 className="text-xs font-semibold text-white sm:text-sm">
                      {translatedLocation.name || location.name}
                    </h4>
                  </div>
                  <p className="mt-1.5 break-words text-xs leading-relaxed text-slate-400 sm:mt-3 sm:text-sm sm:leading-6">
                    {translatedLocation.detail || location.detail}
                  </p>
                  {(translatedLocation.note || location.note) ? (
                    <p className="mt-1 text-[11px] leading-4 text-slate-500 sm:text-xs sm:leading-5">
                      {translatedLocation.note || location.note}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>

        <div className="flex flex-col gap-5 border-t border-slate-800 pt-6 text-sm text-slate-400 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <ZepMascot pose="sleeping" size={44} animate={false} />
            <span className="font-semibold text-cyan-300">No spam. No 3 AM calls. Just good software.</span>
            <span aria-hidden="true">|</span>
            <span>© 2026 Zepra Tech</span>
            <span aria-hidden="true">|</span>
            <span>{getTranslation("footer.allRightsReserved", "All Rights Reserved")}</span>
            <span aria-hidden="true">|</span>
            <Link
              href="/privacy-policy"
              className="transition-colors duration-200 hover:text-cyan-300"
            >
              {getTranslation("footer.privacy", "Privacy Policy")}
            </Link>
            <span aria-hidden="true">|</span>
            <Link
              href="/terms-of-use"
              className="transition-colors duration-200 hover:text-cyan-300"
            >
              {getTranslation("footer.terms", "Terms of Service")}
            </Link>
            <span aria-hidden="true">|</span>
            <Link
              href="/privacy-policy"
              className="transition-colors duration-200 hover:text-cyan-300"
            >
              {getTranslation("footer.security", "Security")}
            </Link>
          </div>

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-3" aria-label={getTranslation("footer.social", "Social Links")}>
            {footerSocialLinks.map((social) => {
              const Icon = social.label.startsWith("X")
                ? XIcon
                : socialIcons[social.label];
              if (!Icon) return null;
              const isExternal = social.href.startsWith("http");

              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-cyan-300"
                  >
                    <Icon className="h-4 w-4" />
                    <span>{social.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="mt-4 text-center text-[11px] leading-relaxed text-slate-500">
          Zepra Tech (gozepra.tech) is an independent digital engineering, AI automation, and marketing agency led by Daud Ali Lashari — not affiliated with Zebra Technologies or unrelated hardware/barcode firms.
        </p>
      </div>
    </footer>
  );
}

function PartnerMark({ mark }) {
  if (mark === "google") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <path
          fill="#4285F4"
          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.25 21.36 7.34 24 12 24z"
        />
        <path
          fill="#FBBC05"
          d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.25 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
        />
      </svg>
    );
  }

  if (mark === "microsoft") {
    return (
      <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5 shrink-0">
        <path fill="#F25022" d="M0 1.1 8.7 0v8.4H0z" />
        <path fill="#7FBA00" d="M10 0h10v8.4H10z" />
        <path fill="#00A4EF" d="M0 10h8.7v8.5L0 17.3z" />
        <path fill="#FFB900" d="M10 10h10v10l-10-1.2z" />
      </svg>
    );
  }

  if (mark === "aws") {
    return (
      <svg aria-hidden="true" viewBox="0 0 28 20" className="h-5 w-7 shrink-0">
        <path
          d="M3 5.5c6.4 5.1 15.3 6.2 22 1.4"
          fill="none"
          stroke="#FF9900"
          strokeLinecap="round"
          strokeWidth="2"
        />
        <path
          d="m21.1 5.5 4.2 1.1-1.1 4"
          fill="none"
          stroke="#FF9900"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (mark === "shopify") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 shrink-0">
        <path fill="#95BF47" d="m5 7 2-2h10l2 2 1 15H4z" />
        <path
          d="M8 8V6a4 4 0 0 1 8 0v2"
          fill="none"
          stroke="#5E8E3E"
          strokeLinecap="round"
          strokeWidth="1.5"
        />
        <text
          x="12"
          y="18"
          fill="white"
          fontFamily="Georgia, serif"
          fontSize="11"
          fontStyle="italic"
          fontWeight="700"
          textAnchor="middle"
        >
          S
        </text>
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 28 22" className="h-5 w-7 shrink-0">
      <path
        fill="#00A1E0"
        d="M9 20.5C4.6 20.5 1 17.4 1 13.5c0-3.5 2.9-6.3 6.5-6.3.8-3 3.5-5.2 6.7-5.2 3.1 0 5.8 2 6.7 5 .5-.2 1.1-.3 1.7-.3 3.1 0 5.5 2.5 5.5 5.6 0 .5-.1 1-.2 1.4 1.2 1 2 2.4 2 4 0 1.6-1 2.8-2.6 2.8z"
      />
    </svg>
  );
}

export default SiteFooter;