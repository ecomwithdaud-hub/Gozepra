import { StructuredData } from "@/components/StructuredData";
import { ContactSection } from "@/components/sections/contact-section";
import { CharacterGuide } from "@/components/playful/CharacterGuide";

export const metadata = {
  title: {
    absolute: "Contact Zepra Tech | Custom Project Scope & Audit",
  },
  description:
    "Contact Zepra Tech in Lahore or Delaware for custom web development, AI automation, SEO, and software. Reach us on WhatsApp, phone, or email today.",
  alternates: {
    canonical: "https://gozepra.tech/contact",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Contact Zepra Tech | Custom Project Scope & Audit",
    description:
      "Contact Zepra Tech in Lahore or Delaware for custom web development, AI automation, SEO, and software.",
    url: "https://gozepra.tech/contact",
    type: "website",
    images: [{ url: "/assets/img/og-share.jpg", width: 1200, height: 630, alt: "Contact Zepra Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Zepra Tech | Custom Project Scope & Audit",
    description:
      "Contact Zepra Tech in Lahore or Delaware for custom web development, AI automation, SEO, and software.",
    images: ["/assets/img/og-share.jpg"],
  },
};

export default function ContactPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://gozepra.tech" },
      { "@type": "ListItem", position: 2, name: "Contact", item: "https://gozepra.tech/contact" },
    ],
  };

  return (
    <>
      <StructuredData data={breadcrumbJsonLd} />
      <section className="border-b border-slate-200 bg-white py-8">
        <div className="container space-y-4">
          <h1 className="font-display text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            Contact Zepra Tech — Let&apos;s Talk About Your Project
          </h1>
          <CharacterGuide
            avatarId={1}
            name="The Developer"
            sticker="START HERE"
            badge="👋"
            message="Tell us what you are building or ask for a free website audit below—your message goes straight to our co-founders."
          />
        </div>
      </section>
      <div id="inquiry-form">
        <ContactSection showHeader={false} />
      </div>
      <section className="border-t border-slate-200 bg-white py-8">
        <div className="container flex justify-end">
          <CharacterGuide
            avatarId={11}
            name="Quick Helper"
            sticker="FAST REPLY"
            badge="💬"
            align="right"
            message="In a hurry? Tap the green WhatsApp link or Call button above to reach us directly in Lahore or the US."
          />
        </div>
      </section>
    </>
  );
}
