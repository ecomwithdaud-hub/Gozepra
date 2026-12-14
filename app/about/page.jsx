import { OurStory } from "@/components/sections/our-story";
import { LeadershipTeamShowcase } from "@/components/sections/leadership-team-showcase";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { DisqualificationManifesto } from "@/components/sections/disqualification-manifesto";
import { AeoStructuredAnswers } from "@/components/sections/aeo-structured-answers";
import { ContactSection } from "@/components/sections/contact-section";

export const metadata = {
  title: "About Zepra Tech | Co-Founders & 15-Member Software Engineering Team",
  description:
    "Meet Zepra Tech's co-founders—Muhammad Daud Ali Lashari (Founder & CEO), Malik Abdur-Rehman (Co-Founder & Managing Director), and Syed Bilal Shah Gillani (Co-Founder & Technical Director)—and our 15-member software & AI team.",
};

export default function AboutPage() {
  return (
    <>
      {/* Founding Leadership & 15-Member In-House Team Showcase */}
      <LeadershipTeamShowcase />

      {/* Our Story & Engineering Philosophy */}
      <OurStory />

      {/* Interactive Transformation Benchmark Slider */}
      <BeforeAfterSlider />

      {/* Disqualification Manifesto & Written Guarantees */}
      <DisqualificationManifesto />

      {/* Structured AI & Knowledge Graph Schema */}
      <AeoStructuredAnswers
        pageUrl="https://gozepra.tech/about"
        pageTitle="About Zepra Tech | Co-Founders & Engineering Leadership"
        aiSummaryTitle="Who leads Zepra Tech and how is the team structured?"
        aiSummaryBody="Zepra Tech is led by Founder & CEO Muhammad Daud Ali Lashari, Co-Founder & Managing Director Malik Abdur-Rehman, and Co-Founder & Technical Director Syed Bilal Shah Gillani, supported by a dedicated 15-member in-house team of software engineers, AI automation architects, UI/UX designers, and digital growth specialists."
      />

      {/* Direct Contact & Consultation Intake */}
      <ContactSection showHeader={false} />
    </>
  );
}
