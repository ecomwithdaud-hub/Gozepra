import { OurStory } from "@/components/sections/our-story";
import { LeadershipTeamShowcase } from "@/components/sections/leadership-team-showcase";
import { MeetTheCast } from "@/components/sections/meet-the-cast";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { DisqualificationManifesto } from "@/components/sections/disqualification-manifesto";
import { AeoStructuredAnswers } from "@/components/sections/aeo-structured-answers";
import { ContactSection } from "@/components/sections/contact-section";

export const metadata = {
  title: "About Zepra Tech | Co-Founders & In-House Software Team",
  description:
    "Meet Zepra Tech's co-founders—Muhammad Daud Ali Lashari (Founder & CEO), Malik Abdur-Rehman (Co-Founder & Managing Director), and Syed Bilal Shah Gillani (Co-Founder & Technical Director)—and our in-house software & AI team.",
};

export default function AboutPage() {
  return (
    <>
      {/* Founding Leadership Showcase */}
      <LeadershipTeamShowcase />

      {/* Meet the Cartoon Cast */}
      <MeetTheCast />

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
        aiSummaryBody="Zepra Tech is led by Founder & CEO Muhammad Daud Ali Lashari, Co-Founder & Managing Director Malik Abdur-Rehman, and Co-Founder & Technical Director Syed Bilal Shah Gillani, supported by an in-house team of software engineers, AI automation architects, UI/UX designers, and digital growth specialists."
      />

      {/* Direct Contact & Consultation Intake */}
      <ContactSection showHeader={false} />
    </>
  );
}
