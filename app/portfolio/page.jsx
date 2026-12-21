import { UnifiedPortfolioHub } from "@/components/sections/unified-portfolio-hub";
import { CharacterGuide } from "@/components/playful/CharacterGuide";

export const metadata = {
  title: "Portfolio & Live AI Demos | Software, Web & Apps",
  description:
    "Explore Zepra Tech's software platforms, SaaS dashboards, mobile apps, live AI chatbot sandbox, and 28 sample industry demos.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50 py-6">
        <div className="container">
          <CharacterGuide
            avatarId={6}
            name="Portfolio Guide"
            sticker="TOUR"
            badge="🚀"
            message="Scroll down to test our live AI Chatbot Sandbox, browse 28 sample industry sites, and inspect real shipped platforms."
          />
        </div>
      </section>
      <UnifiedPortfolioHub />
      <section className="border-t border-slate-200 bg-white py-8">
        <div className="container flex justify-end">
          <CharacterGuide
            avatarId={8}
            name="Industry Sidekick"
            sticker="NEXT STEP"
            badge="🎯"
            align="right"
            message="Spot a layout you like? Tell us which demo caught your eye and we will tailor it to your business."
          />
        </div>
      </section>
    </>
  );
}
