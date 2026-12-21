import { AeoStructuredAnswers } from "@/components/sections/aeo-structured-answers";
import { AiToolsAutomationSection } from "@/components/sections/ai-tools-automation-section";
import { ContactSection } from "@/components/sections/contact-section";
import { DevCrafterHomeExperience } from "@/components/sections/devcrafter-home-experience";
import { HomeHero } from "@/components/sections/home-hero";
import { MemeWeekSection } from "@/components/sections/meme-week-section";
import { HumanBusinessBridge } from "@/components/sections/human-business-bridge";
import { InteractiveServiceDemos } from "@/components/sections/interactive-service-demos";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { WhyUs } from "@/components/sections/why-us";
import { siteMeta } from "@/lib/site";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteMeta.name,
    url: siteMeta.url,
    email: siteMeta.email,
    description: siteMeta.description,
    areaServed: ["Pakistan", "United States", "International"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: siteMeta.email,
        telephone: siteMeta.phone,
        contactType: "sales",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeHero />
      <MemeWeekSection />
      <HumanBusinessBridge />
      <InteractiveServiceDemos />
      <DevCrafterHomeExperience />
      {/* AI Tools & Automation section placed between the portfolio teaser and the stats row (WhyUs) */}
      <AiToolsAutomationSection />
      <WhyUs />
      <TestimonialsSection />
      <AeoStructuredAnswers
        pageUrl="https://gozepra.tech"
        pageTitle="Zepra Tech | Cloud-Native Software, SaaS, Mobile Apps, AI Automation, Digital Marketing & Development"
        aiSummaryTitle="What does Zepra Tech engineer?"
        aiSummaryBody="Zepra Tech is a cloud-native software engineering and digital growth agency delivering custom software development, multi-tenant SaaS products, iOS & Android mobile apps, autonomous AI automation, digital marketing, e-commerce platforms, and full-stack development for businesses in the US, Pakistan, and worldwide."
      />
      <ContactSection />
    </>
  );
}
