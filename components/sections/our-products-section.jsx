import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

export function OurProductsSection() {
  return (
    <section className="border-t border-slate-200 bg-slate-50 py-14 text-slate-900 sm:py-20">
      <div className="container max-w-6xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Built &amp; Owned by Zepra Tech
            </p>
            <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Our products
            </h2>
          </div>
        </div>

        <div className="grid overflow-hidden rounded-3xl border-[3px] border-slate-900 bg-white shadow-[6px_6px_0px_#0f172a] lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
            <div className="space-y-4">
              <img
                src="/jharoka/logos/jharoka-by-zepra-tech-dark-text.png"
                alt="Jharoka by Zepra Tech logo"
                width={200}
                height={58}
                loading="lazy"
                className="h-11 w-auto object-contain"
              />
              <p className="text-base leading-relaxed text-slate-600">
                Jharoka is our 3D property map of DHA Phase 1, Lahore — fly over the area, open buildings floor by floor, and message dealers on WhatsApp.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/products/jharoka"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-blue-700"
              >
                <span>See Jharoka</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://jharoka.vercel.app"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 transition hover:border-blue-500 hover:text-blue-600"
              >
                <span>Open the site</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div
            className="flex flex-col justify-between p-4 sm:p-5 lg:col-span-6"
            style={{ backgroundColor: "#170d1a" }}
          >
            <img
              src="/jharoka/images/building-opened.webp"
              alt="Computer-made sample of a building opened floor by floor in Jharoka"
              width={900}
              height={540}
              loading="lazy"
              className="aspect-[16/10] w-full rounded-2xl object-cover"
            />
            <p className="mt-2 text-right text-[11px]" style={{ color: "#f4eff2" }}>
              Computer-made sample
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
