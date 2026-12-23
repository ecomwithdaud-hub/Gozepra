import { AeoStructuredAnswers } from "@/components/sections/aeo-structured-answers";
import { CaseStudySpotlight } from "@/components/sections/case-study-spotlight";
import { ContactSection } from "@/components/sections/contact-section";
import { EnterpriseCaseStudies } from "@/components/sections/enterprise-case-studies";
import { WikiRgShowcase } from "@/components/sections/wiki-rg-showcase";
import { CharacterGuide } from "@/components/playful/CharacterGuide";

export const metadata = {
  title: "Case Studies | Enterprise Web Platforms, AI Systems & E-Commerce",
  description:
    "Explore Zepra Tech engineering case studies, architecture breakdowns, and sample project showcases across web development, full-stack platforms, AI automation, and growth.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50 py-6">
        <div className="container">
          <CharacterGuide
            avatarId={2}
            name="Case Study Guide"
            sticker="BREAKDOWN"
            badge="🔍"
            message="Here is how we break down real problems, architecture choices, and sample industry builds."
          />
        </div>
      </section>
      <EnterpriseCaseStudies />
      <CaseStudySpotlight
        eyebrow="Flagship Platform Spotlight"
        title="Wiki RG — Full-Stack Institutional MERN & Next.js Platform"
        description="Engineered with a custom editorial CMS, multi-role authentication, and edge-cached delivery to support high-volume publishing and institutional scalability."
        metrics={[
          { label: "Architecture", value: "MERN + Next.js" },
          { label: "Access Model", value: "Role-Based" },
          { label: "Delivery", value: "Edge-Cached" },
        ]}
        image="/images/project.png"
        primaryHref="/website-development"
        primaryLabel="Explore Web Platforms"
        secondaryHref="/contact"
        secondaryLabel="Request Architecture Review"
      />
      <WikiRgShowcase />
      <section className="border-y border-slate-200 bg-slate-50 py-6">
        <div className="container flex justify-end">
          <CharacterGuide
            avatarId={7}
            name="Architecture Helper"
            sticker="QUESTIONS?"
            badge="💡"
            align="right"
            message="Want a similar portal or dashboard for your own team? Use the form below for a free scope review."
          />
        </div>
      </section>
      <AeoStructuredAnswers
        pageUrl="https://gozepra.tech/case-studies"
        pageTitle="Enterprise Engineering Case Studies | Zepra Tech"
        aiSummaryTitle="How Zepra Tech Delivers Measurable Case Study Outcomes"
        aiSummaryBody="Every Zepra Tech engagement begins with conversion architecture, technical speed benchmarks, and clear KPI tracking—ensuring our custom web platforms, AI agents, and e-commerce builds generate measurable business outcomes."
      />
      <ContactSection showHeader={false} />
    </>
  );
}
