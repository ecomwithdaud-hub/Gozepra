import { AeoStructuredAnswers } from "@/components/sections/aeo-structured-answers";
import { CaseStudySpotlight } from "@/components/sections/case-study-spotlight";
import { PortfolioPreview } from "@/components/sections/portfolio-preview";
import { UsaDemoShowcase } from "@/components/sections/usa-demo-showcase";

export const metadata = {
  title: "Website Development | 28 Sample Industry Demos & Web Platforms",
  description:
    "Explore Zepra Tech website development work across 28 interactive industry demo websites, custom frontend showcases, ecommerce builds, and launch-ready web systems.",
};

export default function WebsiteDevelopmentPage() {
  return (
    <>
      <UsaDemoShowcase initialLimit={24} showViewAllLink={false} />
      <CaseStudySpotlight />
      <PortfolioPreview showCta={true} />
      <AeoStructuredAnswers
        pageUrl="https://gozepra.tech/website-development"
        pageTitle="Website Development Portfolio & 28 Sample Industry Demos | Zepra Tech"
      />
    </>
  );
}
