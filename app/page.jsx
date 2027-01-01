import Link from "next/link";
import dynamic from "next/dynamic";
import { AeoStructuredAnswers } from "@/components/sections/aeo-structured-answers";
import { HomeHero } from "@/components/sections/home-hero";
import { MemeWeekSection } from "@/components/sections/meme-week-section";
import { HumanBusinessBridge } from "@/components/sections/human-business-bridge";
import { OurProductsSection } from "@/components/sections/our-products-section";
import { services } from "@/lib/site";
import { twelveServiceSlugs } from "@/lib/service-seo";

const InteractiveServiceDemos = dynamic(() =>
  import("@/components/sections/interactive-service-demos").then((m) => m.InteractiveServiceDemos)
);
const DevCrafterHomeExperience = dynamic(() =>
  import("@/components/sections/devcrafter-home-experience").then((m) => m.DevCrafterHomeExperience)
);
const AiToolsAutomationSection = dynamic(() =>
  import("@/components/sections/ai-tools-automation-section").then((m) => m.AiToolsAutomationSection)
);
const WhyUs = dynamic(() =>
  import("@/components/sections/why-us").then((m) => m.WhyUs)
);
const TestimonialsSection = dynamic(() =>
  import("@/components/sections/testimonials-section").then((m) => m.TestimonialsSection)
);
const ContactSection = dynamic(() =>
  import("@/components/sections/contact-section").then((m) => m.ContactSection)
);

export const metadata = {
  title: {
    absolute: "Zepra Tech | Digital Engineering, Web & AI Automation Agency",
  },
  description:
    "Zepra Tech is an independent digital engineering, Next.js web development, and AI automation agency serving the US, Pakistan, and global teams. Let's talk.",
  alternates: {
    canonical: "https://gozepra.tech",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Zepra Tech | Digital Engineering, Web & AI Automation Agency",
    description:
      "Zepra Tech is an independent digital engineering, Next.js web development, and AI automation agency serving the US, Pakistan, and global teams.",
    url: "https://gozepra.tech",
    type: "website",
    images: [{ url: "/assets/img/og-share.jpg", width: 1200, height: 630, alt: "Zepra Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zepra Tech | Digital Engineering, Web & AI Automation Agency",
    description:
      "Zepra Tech is an independent digital engineering, Next.js web development, and AI automation agency serving the US, Pakistan, and global teams.",
    images: ["/assets/img/og-share.jpg"],
  },
};

export default function HomePage() {
  const coreTwelveServices = twelveServiceSlugs
    .map((slug) => services.find((s) => s.slug === slug))
    .filter(Boolean);

  return (
    <>
      <HomeHero />
      <MemeWeekSection />
      <HumanBusinessBridge />
      <OurProductsSection />
      <InteractiveServiceDemos />
      <DevCrafterHomeExperience />
      {/* AI Tools & Automation section placed between the portfolio teaser and the stats row (WhyUs) */}
      <AiToolsAutomationSection />
      <WhyUs />
      <TestimonialsSection />
      <section className="border-t border-slate-200 bg-slate-50 py-10 text-slate-900">
        <div className="container max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Explore Our 12 Core Digital, Web &amp; AI Services
            </h2>
            <Link href="/services" className="text-xs font-bold text-blue-600 hover:underline">
              View All Services →
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {coreTwelveServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600"
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <AeoStructuredAnswers
        pageUrl="https://gozepra.tech"
        pageTitle="Zepra Tech | Digital Engineering, Web & AI Automation Agency"
        aiSummaryTitle="What does Zepra Tech engineer?"
        aiSummaryBody="Zepra Tech is an independent digital engineering, Next.js web development, and AI automation agency delivering custom software development, multi-tenant SaaS products, iOS & Android mobile apps, autonomous AI automation, digital marketing, e-commerce platforms, and full-stack development for businesses in the US, Pakistan, and worldwide."
      />
      <ContactSection />
    </>
  );
}
