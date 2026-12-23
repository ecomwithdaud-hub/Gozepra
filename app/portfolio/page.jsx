import { StructuredData } from "@/components/StructuredData";
import { UnifiedPortfolioHub } from "@/components/sections/unified-portfolio-hub";
import { CharacterGuide } from "@/components/playful/CharacterGuide";

export const metadata = {
  title: {
    absolute: "Portfolio & Live AI Demos | Zepra Tech",
  },
  description:
    "Explore Zepra Tech's shipped web platforms, SaaS dashboards, mobile apps, live AI chatbot sandbox, and 28 sample industry demos. Request a custom build.",
  alternates: {
    canonical: "https://gozepra.tech/portfolio",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Portfolio & Live AI Demos | Zepra Tech",
    description:
      "Explore Zepra Tech's shipped web platforms, SaaS dashboards, mobile apps, live AI chatbot sandbox, and 28 sample industry demos.",
    url: "https://gozepra.tech/portfolio",
    type: "website",
    images: [{ url: "/assets/img/og-share.jpg", width: 1200, height: 630, alt: "Zepra Tech Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio & Live AI Demos | Zepra Tech",
    description:
      "Explore Zepra Tech's shipped web platforms, SaaS dashboards, mobile apps, live AI chatbot sandbox, and 28 sample industry demos.",
    images: ["/assets/img/og-share.jpg"],
  },
};

export default function PortfolioPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://gozepra.tech" },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: "https://gozepra.tech/portfolio" },
    ],
  };

  return (
    <>
      <StructuredData data={breadcrumbJsonLd} />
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
