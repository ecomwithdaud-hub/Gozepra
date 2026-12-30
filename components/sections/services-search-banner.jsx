"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";

import { services } from "@/lib/site";

export function ServicesSearchBanner() {
  const searchParams = useSearchParams();
  const q = (searchParams.get("q") || "").trim();

  if (!q) return null;

  const lower = q.toLowerCase();
  const matches = services.filter((s) =>
    [s.title, s.slug, s.summary, s.shortDescription, ...(s.technologies || [])]
      .join(" ")
      .toLowerCase()
      .includes(lower),
  );

  return (
    <section className="border-b border-slate-200 bg-slate-50 py-8 text-slate-900">
      <div className="container max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Search className="h-4 w-4 text-blue-600" aria-hidden="true" />
            <span>
              Search results for &ldquo;{q}&rdquo; ({matches.length})
            </span>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-600"
          >
            <X className="h-3.5 w-3.5" />
            Clear filter
          </Link>
        </div>

        {matches.length > 0 ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {matches.map((service) => (
              <Link
                key={service.slug}
                href={service.href || `/services/${service.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-500"
              >
                <div className="min-w-0 pr-3">
                  <div className="truncate font-display text-sm font-bold text-slate-900 group-hover:text-blue-600">
                    {service.title}
                  </div>
                  <div className="mt-1 line-clamp-1 text-xs text-slate-500">
                    {service.shortDescription || service.summary}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-600" />
              </Link>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-slate-600">
            No exact service match for &ldquo;{q}&rdquo;. Browse all services below or{" "}
            <Link href="/contact" className="font-semibold text-blue-600 underline">
              send us your custom project details
            </Link>
            .
          </p>
        )}
      </div>
    </section>
  );
}
