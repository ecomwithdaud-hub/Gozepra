import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ExternalLink,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import { StructuredData } from "@/components/StructuredData";
import { JharokaHeroVideo } from "@/components/products/jharoka-hero-video";

export const metadata = {
  title: {
    absolute: "Jharoka by Zepra Tech: 3D property map of DHA Phase 1, Lahore",
  },
  description:
    "Jharoka is a 3D property map of DHA Phase 1, Lahore built and owned by Zepra Tech. Fly over the area, open buildings floor by floor, and message dealers on WhatsApp.",
  alternates: {
    canonical: "https://gozepra.tech/products/jharoka",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Jharoka by Zepra Tech: 3D property map of DHA Phase 1, Lahore",
    description:
      "Jharoka is a 3D property map of DHA Phase 1, Lahore built and owned by Zepra Tech. Fly over the area, open buildings floor by floor, and message dealers on WhatsApp.",
    url: "https://gozepra.tech/products/jharoka",
    type: "website",
    images: [
      {
        url: "/jharoka/images/og-jharoka-1200x630.jpg",
        width: 1200,
        height: 630,
        alt: "Jharoka by Zepra Tech: 3D property map of DHA Phase 1, Lahore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jharoka by Zepra Tech: 3D property map of DHA Phase 1, Lahore",
    description:
      "Jharoka is a 3D property map of DHA Phase 1, Lahore built and owned by Zepra Tech.",
    images: ["/jharoka/images/og-jharoka-1200x630.jpg"],
  },
};

const JHAROKA_WHATSAPP =
  "https://wa.me/923204154156?text=Hi%2C%20I%20saw%20Jharoka%20on%20the%20Zepra%20Tech%20website.";

const JHAROKA_SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/jharokamap/" },
  { label: "Facebook", href: "https://www.facebook.com/jharokamap" },
  { label: "TikTok", href: "https://www.tiktok.com/@jharokamap" },
  { label: "YouTube", href: "https://www.youtube.com/@jharokamap" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/jharokamap/" },
];

export default function JharokaProductPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": "https://gozepra.tech/products/jharoka#app",
        name: "Jharoka",
        url: "https://jharoka.vercel.app",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        description:
          "Jharoka is a 3D property map of DHA Phase 1, Lahore built and owned by Zepra Tech. Visitors fly over the area, open buildings floor by floor, and message dealers on WhatsApp.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "PKR",
        },
        creator: {
          "@id": "https://gozepra.tech/#organization",
        },
        publisher: {
          "@id": "https://gozepra.tech/#organization",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://gozepra.tech" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Jharoka",
            item: "https://gozepra.tech/products/jharoka",
          },
        ],
      },
    ],
  };

  return (
    <main className="bg-white text-slate-900">
      <StructuredData data={jsonLd} />

      {/* Top Hero */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-20">
        <div className="container max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-800">Jharoka</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="inline-block">
                <img
                  src="/jharoka/logos/jharoka-by-zepra-tech-dark-text.png"
                  alt="Jharoka by Zepra Tech logo"
                  width={220}
                  height={64}
                  className="h-12 w-auto object-contain"
                />
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                A product of Zepra Tech
              </p>

              <h1 className="font-display text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">
                Jharoka: DHA Phase 1, Lahore, on a 3D map
              </h1>

              <p className="text-base leading-relaxed text-slate-600">
                Fly over the area, open a building floor by floor, see what is for rent or sale, and message the dealer on WhatsApp. Runs in a phone or computer browser with no app to install.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="https://jharoka.vercel.app"
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-blue-700"
                >
                  <span>Open Jharoka</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href="https://jharoka.vercel.app/map/index.html?demo"
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 transition hover:border-blue-500 hover:text-blue-600"
                >
                  <span>Try it with samples</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                className="overflow-hidden rounded-3xl border-[3px] border-slate-900 shadow-[6px_6px_0px_#0f172a]"
                style={{ backgroundColor: "#170d1a" }}
              >
                <JharokaHeroVideo />
                <div
                  className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-[11px]"
                  style={{ backgroundColor: "#170d1a", color: "#f4eff2" }}
                >
                  <span>DHA Phase 1, Lahore — Browser 3D Map</span>
                  <span style={{ color: "#ff7d6b" }}>No app install needed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works (3 steps) */}
      <section className="py-16 sm:py-20">
        <div className="container max-w-6xl space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              How it works
            </p>
            <h2 className="mt-2 font-display text-3xl font-black text-slate-900 sm:text-4xl">
              Three simple steps from map to WhatsApp
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Step 1 */}
            <article className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="p-3" style={{ backgroundColor: "#170d1a" }}>
                <img
                  src="/jharoka/screenshots/map-desktop.jpg"
                  alt="Desktop 3D map view of DHA Phase 1, Lahore in Jharoka"
                  width={800}
                  height={500}
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
                <p className="mt-2 text-[10px] leading-snug" style={{ color: "#f4eff2" }}>
                  Map data © OpenStreetMap contributors, Overture Maps, Google Open Buildings (CC BY 4.0)
                </p>
              </div>
              <div className="p-5">
                <span className="font-mono text-xs font-bold text-blue-600">01</span>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                  Fly over the area
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Explore DHA Phase 1 in 3D right from your browser and spot available buildings at a glance.
                </p>
              </div>
            </article>

            {/* Step 2 */}
            <article className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="p-3" style={{ backgroundColor: "#170d1a" }}>
                <img
                  src="/jharoka/images/building-opened.webp"
                  alt="Computer-made sample showing a building opened floor by floor in Jharoka"
                  width={800}
                  height={500}
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
                <p className="mt-2 text-[10px] leading-snug" style={{ color: "#f4eff2" }}>
                  Computer-made sample
                </p>
              </div>
              <div className="p-5">
                <span className="font-mono text-xs font-bold text-blue-600">02</span>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                  Open a building, floor by floor
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Tap any building to inspect each floor and see what is for rent or sale.
                </p>
              </div>
            </article>

            {/* Step 3 */}
            <article className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="p-3" style={{ backgroundColor: "#170d1a" }}>
                <img
                  src="/jharoka/screenshots/home-phone.jpg"
                  alt="Mobile screen showing Jharoka property listing and WhatsApp dealer contact"
                  width={800}
                  height={500}
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
                <p className="mt-2 text-[10px] leading-snug" style={{ color: "#f4eff2" }}>
                  Works on phone and computer browsers
                </p>
              </div>
              <div className="p-5">
                <span className="font-mono text-xs font-bold text-blue-600">03</span>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                  Message the dealer on WhatsApp
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Review the price, photo, and video, then message the dealer directly on WhatsApp.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* For dealers */}
      <section className="border-y border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="container max-w-5xl">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border-2 border-slate-900 bg-white p-7 shadow-[5px_5px_0px_#0f172a] sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                For dealers
              </p>
              <h2 className="font-display text-2xl font-black text-slate-900 sm:text-3xl">
                List free on Jharoka
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                List free. Register with a company name and WhatsApp number, pick the building, add the price, a photo and a video. Every listing is checked before it goes live.
              </p>
            </div>
            <a
              href="https://jharoka.vercel.app/dealers/"
              target="_blank"
              rel="noopener"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-blue-700"
            >
              <span>List a property</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Coming next: AI furniture */}
      <section className="py-16 sm:py-20">
        <div className="container max-w-6xl space-y-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-blue-700">
              <Sparkles className="h-3.5 w-3.5" />
              Coming next
            </div>
            <h2 className="mt-3 font-display text-2xl font-black text-slate-900 sm:text-3xl">
              AI furniture for empty rooms, always marked as AI, with the real video one tap away.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <figure
              className="overflow-hidden rounded-3xl border border-slate-200 p-3"
              style={{ backgroundColor: "#170d1a" }}
            >
              <img
                src="/jharoka/images/room-empty.webp"
                alt="Empty room before AI furniture staging (computer-made sample)"
                width={900}
                height={560}
                loading="lazy"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
              <figcaption className="mt-2.5 flex items-center justify-between px-1 text-xs" style={{ color: "#f4eff2" }}>
                <span>Empty room</span>
                <span style={{ color: "#ff7d6b" }}>Computer-made sample</span>
              </figcaption>
            </figure>

            <figure
              className="overflow-hidden rounded-3xl border border-slate-200 p-3"
              style={{ backgroundColor: "#170d1a" }}
            >
              <img
                src="/jharoka/images/room-furnished.webp"
                alt="Room shown with AI furniture preview (computer-made sample)"
                width={900}
                height={560}
                loading="lazy"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
              <figcaption className="mt-2.5 flex items-center justify-between px-1 text-xs" style={{ color: "#f4eff2" }}>
                <span>AI furniture preview (always marked as AI)</span>
                <span style={{ color: "#ff7d6b" }}>Computer-made sample</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* For builders and developers */}
      <section className="border-t border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="container max-w-5xl">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                <Building2 className="h-4 w-4" />
                For builders and developers
              </div>
              <h2 className="font-display text-2xl font-black text-slate-900 sm:text-3xl">
                Want this for your own building or housing scheme?
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Zepra Tech builds 3D property pages to order.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-blue-600"
            >
              <span>Talk to Zepra Tech</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom: Jharoka WhatsApp, email, social links & independence notice */}
      <section className="border-t border-slate-200 bg-white py-12">
        <div className="container max-w-5xl space-y-6">
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="space-y-2">
              <img
                src="/jharoka/logos/jharoka-logo-dark-text.png"
                alt="Jharoka logo"
                width={160}
                height={44}
                loading="lazy"
                className="h-9 w-auto object-contain"
              />
              <p className="text-sm text-slate-600">
                Questions about Jharoka? Reach the Jharoka team directly:
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-sm font-semibold text-slate-800">
                <a
                  href={JHAROKA_WHATSAPP}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 text-emerald-700 hover:underline"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp: 0320 4154156</span>
                </a>
                <a
                  href="mailto:jharoka01@gmail.com"
                  className="inline-flex items-center gap-1.5 text-blue-700 hover:underline"
                >
                  <Mail className="h-4 w-4" />
                  <span>jharoka01@gmail.com</span>
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {JHAROKA_SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener"
                  className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <p className="text-center text-xs text-slate-500">
            Jharoka is independent, and not affiliated with or endorsed by the Defence Housing Authority.
          </p>
        </div>
      </section>
    </main>
  );
}
