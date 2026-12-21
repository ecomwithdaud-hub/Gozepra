"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  GraduationCap,
  Landmark,
  MapPin,
  Sprout,
  Stethoscope,
} from "lucide-react";
import { CharacterGuide } from "@/components/playful/CharacterGuide";
import { Sticker } from "@/components/playful/Sticker";

const INDUSTRIES = [
  {
    title: "Real Estate & Property",
    desc: "Mobile-friendly listing sites, society project pages, and automated lead follow-ups.",
    departments: ["Agents & Brokerages", "Housing Societies", "Listing Portals", "Lead CRM & Alerts"],
    href: "/industries/real-estate",
    icon: Building2,
    tag: "Property & CRM",
  },
  {
    title: "Schools & Education",
    desc: "Clear admission portals, parent & teacher mobile apps, and paperless daily workflows.",
    departments: ["Admissions Desk", "Fee & Accounts", "Attendance & Exams", "Parent-Teacher App"],
    href: "/industries/schools",
    icon: GraduationCap,
    tag: "Education Tech",
  },
  {
    title: "Healthcare & Clinics",
    desc: "Patient trust websites, online consultation booking, and 24/7 FAQ assistants.",
    departments: ["Dental & MedSpas", "Patient Booking", "Lab & Diagnostics", "24/7 Intake Bots"],
    href: "/portfolio",
    icon: Stethoscope,
    tag: "Clinics & Care",
  },
  {
    title: "Finance & Accounting",
    desc: "Clean client portals, billing automation, and structured operational dashboards.",
    departments: ["Client Portals", "Invoicing & Billing", "Document Workflows", "Audit Dashboards"],
    href: "/services/software-development",
    icon: Landmark,
    tag: "FinOps & SaaS",
  },
  {
    title: "Urban & Local Services",
    desc: "Tap-to-call websites, dispatch tracking, and Google Maps visibility for city teams.",
    departments: ["Home Contractors", "Logistics & Fleet", "Facility Management", "Google Maps SEO"],
    href: "/website-development",
    icon: MapPin,
    tag: "City & Trades",
  },
  {
    title: "Agriculture & AgTech",
    desc: "Supply chain portals, B2B export catalogs, and direct buyer inquiry systems.",
    departments: ["Farm & Mill Portals", "Inventory & Dispatch", "B2B Export Catalogs", "Dealer Inquiries"],
    href: "/contact",
    icon: Sprout,
    tag: "Agri & Export",
  },
];

export function IndustriesSection() {
  return (
    <section className="border-b border-slate-200 bg-white py-16 text-slate-900 sm:py-24">
      <div className="container space-y-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Sticker label="6 CORE INDUSTRIES" tone="cyan" />
            <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl">
              Software, websites &amp; AI across 6 industries and their departments
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              From school admissions and real estate CRMs to healthcare, finance, urban services, and agriculture—we build around your exact departments.
            </p>
          </div>
          <CharacterGuide
            avatarId={6}
            name="Industry Guide"
            sticker="EXPLORE"
            badge="🏢"
            align="right"
            message="Each card shows the departments we automate—tap Schools or Real Estate for dedicated industry pages."
          />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind) => {
            const Icon = ind.icon;
            return (
              <Link
                key={ind.title}
                href={ind.href}
                className="zep-wobble group flex flex-col justify-between rounded-3xl border-2 border-slate-900 bg-slate-50 p-6 shadow-[5px_5px_0px_#0f172a] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[7px_7px_0px_#2563eb]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-slate-900 bg-blue-600 text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                      {ind.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-extrabold text-slate-900 group-hover:text-blue-600">
                    {ind.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {ind.desc}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {ind.departments.map((dept) => (
                      <span
                        key={dept}
                        className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-800"
                      >
                        {dept}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-600">
                  <span>Explore {ind.title}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
