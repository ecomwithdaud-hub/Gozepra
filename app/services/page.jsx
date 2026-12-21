import { CtaBanner } from "@/components/sections/cta-banner";
import { ServicesGrid } from "@/components/sections/services-grid";
import { PricingTiers } from "@/components/sections/pricing-tiers";
import { IndustriesSection } from "@/components/sections/industries-section";
import { DisqualificationManifesto } from "@/components/sections/disqualification-manifesto";
import { ScrollZepTips } from "@/components/playful/ScrollZepTips";

export const metadata = {
  title: "Software, SaaS, Mobile Apps & AI Services",
  description:
    "Custom software development, SaaS products, mobile apps, AI chatbots, SEO, and websites in Lahore & globally by Zepra Tech.",
};

export default function ServicesPage() {
  return (
    <>
      <h1 className="sr-only">
        Custom Software, SaaS, Mobile App, AI Automation &amp; Web Development Services
      </h1>
      <ServicesGrid showCta={false} />
      <PricingTiers />
      <IndustriesSection />

      <DisqualificationManifesto />
      <CtaBanner />
      <ScrollZepTips />
    </>
  );
}
