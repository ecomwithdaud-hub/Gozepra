import { CtaBanner } from "@/components/sections/cta-banner";
import { ServicesGrid } from "@/components/sections/services-grid";
import { PricingTiers } from "@/components/sections/pricing-tiers";
import { DisqualificationManifesto } from "@/components/sections/disqualification-manifesto";

export const metadata = {
  title: "Cloud-Native Software, SaaS, Mobile Apps & AI Services",
  description:
    "Explore Zepra Tech services: custom software development, SaaS product engineering, iOS & Android mobile apps, autonomous AI automation, web platforms, and digital growth.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesGrid showCta={false} />
      <PricingTiers />

      <DisqualificationManifesto />
      <CtaBanner />
    </>
  );
}
