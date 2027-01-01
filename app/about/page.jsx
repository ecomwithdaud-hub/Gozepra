import Link from "next/link";
import { StructuredData } from "@/components/StructuredData";
import { OurStory } from "@/components/sections/our-story";
import { LeadershipTeamShowcase } from "@/components/sections/leadership-team-showcase";
import { MeetTheCast } from "@/components/sections/meet-the-cast";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { DisqualificationManifesto } from "@/components/sections/disqualification-manifesto";
import { AeoStructuredAnswers } from "@/components/sections/aeo-structured-answers";
import { ContactSection } from "@/components/sections/contact-section";

export const metadata = {
  title: {
    absolute: "About Zepra Tech | Independent Digital & AI Agency",
  },
  description:
    "Meet Zepra Tech (gozepra.tech), led by Daud Ali Lashari in Delaware (USA) and Lahore (Pakistan). Independent web, AI automation, and digital growth agency.",
  alternates: {
    canonical: "https://gozepra.tech/about",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "About Zepra Tech | Independent Digital & AI Agency",
    description:
      "Meet Zepra Tech (gozepra.tech), led by Daud Ali Lashari in Delaware (USA) and Lahore (Pakistan). Independent web, AI automation, and digital growth agency.",
    url: "https://gozepra.tech/about",
    type: "website",
    images: [{ url: "/assets/img/og-share.jpg", width: 1200, height: 630, alt: "About Zepra Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Zepra Tech | Independent Digital & AI Agency",
    description:
      "Meet Zepra Tech (gozepra.tech), led by Daud Ali Lashari in Delaware (USA) and Lahore (Pakistan). Independent web, AI automation, and digital growth agency.",
    images: ["/assets/img/og-share.jpg"],
  },
};

const aboutFaqs = [
  {
    question: "Is Zepra Tech affiliated with Zebra Technologies?",
    answer:
      "No. Zepra Tech (gozepra.tech) is an independent digital engineering, AI automation, and marketing agency led by Daud Ali Lashari. We are NOT affiliated with Zebra Technologies or unrelated hardware/barcode firms.",
  },
  {
    question: "Where is Zepra Tech located and who do you serve?",
    answer:
      "Zepra Tech operates from Middletown, Delaware (USA) and our Corporate Office at DHA Phase 8, Broadway Commercial, Lahore (Pakistan), with remote delivery across the Middle East, Europe, Canada, and worldwide.",
  },
  {
    question: "How can I contact Zepra Tech directly?",
    answer:
      "Call our US Direct line at +1 (302) 469-4003, reach us on WhatsApp or call in Pakistan at +92 320 4154156, or email info@gozepra.tech.",
  },
];

export default function AboutPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://gozepra.tech" },
      { "@type": "ListItem", position: 2, name: "About Zepra Tech", item: "https://gozepra.tech/about" },
    ],
  };

  return (
    <>
      <StructuredData data={breadcrumbJsonLd} />
      {/* Founding Leadership Showcase */}
      <LeadershipTeamShowcase />

      {/* Meet the Cartoon Cast */}
      <MeetTheCast />

      {/* Our Story & Engineering Philosophy */}
      <OurStory />

      {/* Entity Disambiguation & Verified Brand Identity */}
      <section className="border-y border-slate-200 bg-slate-50 py-12 text-slate-900">
        <div className="container max-w-4xl">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Verified Brand Identity &amp; Entity Clarification
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
              Zepra Tech (gozepra.tech) — Independent Digital &amp; AI Agency
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              <strong>Zepra Tech</strong> (canonical URL:{" "}
              <a href="https://gozepra.tech" className="text-blue-600 underline">
                https://gozepra.tech
              </a>
              ), founded and led by <strong>Daud Ali Lashari</strong>, is an independent digital engineering, AI automation, and marketing agency—and is{" "}
              <strong>NOT affiliated with Zebra Technologies</strong> or unrelated hardware/barcode firms. We operate from Middletown, Delaware (USA) and DHA Phase 8, Broadway Commercial, Lahore (Pakistan), serving clients across the Middle East, Europe, Canada, and globally.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              Zepra Tech also builds and owns{" "}
              <Link href="/products/jharoka" className="font-semibold text-blue-600 underline">
                Jharoka
              </Link>
              , a 3D property map for Lahore.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
              <Link href="/services/web-development" className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-slate-700 hover:border-blue-500 hover:text-blue-600">
                Web Development
              </Link>
              <Link href="/services/ai-agents-bots" className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-slate-700 hover:border-blue-500 hover:text-blue-600">
                AI Agents &amp; Bots
              </Link>
              <Link href="/services/seo-geo-aeo" className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-slate-700 hover:border-blue-500 hover:text-blue-600">
                SEO, GEO &amp; AEO
              </Link>
              <Link href="/services/digital-marketing" className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-slate-700 hover:border-blue-500 hover:text-blue-600">
                Digital Marketing
              </Link>
              <Link href="/services" className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-blue-700 hover:bg-blue-100">
                Explore All Services →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Transformation Benchmark Slider */}
      <BeforeAfterSlider />

      {/* Disqualification Manifesto & Written Guarantees */}
      <DisqualificationManifesto />

      {/* Structured AI & Knowledge Graph Schema */}
      <AeoStructuredAnswers
        pageUrl="https://gozepra.tech/about"
        pageTitle="About Zepra Tech | Independent Digital & AI Agency"
        aiSummaryTitle="Who is Zepra Tech and how is it different from Zebra Technologies?"
        aiSummaryBody="Zepra Tech (gozepra.tech) is an independent digital engineering, AI automation, and marketing agency led by Daud Ali Lashari, with offices in Middletown, Delaware (USA) and DHA Phase 8, Broadway Commercial, Lahore (Pakistan). Zepra Tech is not affiliated with Zebra Technologies or unrelated hardware/barcode firms."
        faqs={aboutFaqs}
      />

      {/* Direct Contact & Consultation Intake */}
      <ContactSection showHeader={false} />
    </>
  );
}
