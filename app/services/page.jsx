import { Suspense } from "react";
import { StructuredData } from "@/components/StructuredData";
import { CtaBanner } from "@/components/sections/cta-banner";
import { ServicesGrid } from "@/components/sections/services-grid";
import { ServicesSearchBanner } from "@/components/sections/services-search-banner";
import { PricingTiers } from "@/components/sections/pricing-tiers";
import { IndustriesSection } from "@/components/sections/industries-section";
import { DisqualificationManifesto } from "@/components/sections/disqualification-manifesto";
import { ScrollZepTips } from "@/components/playful/ScrollZepTips";
import { services, siteMeta } from "@/lib/site";
import { twelveServiceSlugs } from "@/lib/service-seo";

export const metadata = {
  title: {
    absolute: "Digital, Web, AI & Marketing Services | Zepra Tech",
  },
  description:
    "Explore custom-scoped web development, AI agents, SEO, digital marketing, ecommerce, and design services by Zepra Tech. Let's scope your project together.",
  alternates: {
    canonical: "https://gozepra.tech/services",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Digital, Web, AI & Marketing Services | Zepra Tech",
    description:
      "Explore custom-scoped web development, AI agents, SEO, digital marketing, ecommerce, and design services by Zepra Tech.",
    url: "https://gozepra.tech/services",
    type: "website",
    images: [{ url: "/assets/img/og-share.jpg", width: 1200, height: 630, alt: "Zepra Tech Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital, Web, AI & Marketing Services | Zepra Tech",
    description:
      "Explore custom-scoped web development, AI agents, SEO, digital marketing, ecommerce, and design services by Zepra Tech.",
    images: ["/assets/img/og-share.jpg"],
  },
};

export default function ServicesPage() {
  const twelveServices = twelveServiceSlugs
    .map((slug) => services.find((s) => s.slug === slug))
    .filter(Boolean);

  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "Zepra Tech Services",
        url: `${siteMeta.url}/services`,
        itemListElement: twelveServices.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: service.title,
          url: `${siteMeta.url}/services/${service.slug}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteMeta.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${siteMeta.url}/services` },
        ],
      },
    ],
  };

  return (
    <>
      <StructuredData data={servicesJsonLd} />
      <h1 className="sr-only">
        Zepra Tech Services — Custom-Scoped Web Development, AI Automation &amp; Digital Growth
      </h1>
      <Suspense fallback={null}>
        <ServicesSearchBanner />
      </Suspense>
      <ServicesGrid showCta={false} />
      <PricingTiers />
      <IndustriesSection />

      <DisqualificationManifesto />
      <CtaBanner />
      <ScrollZepTips />
    </>
  );
}
