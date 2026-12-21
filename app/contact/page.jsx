import { ContactSection } from "@/components/sections/contact-section";
import { CharacterGuide } from "@/components/playful/CharacterGuide";

export const metadata = {
  title: "Contact Zepra Tech | Free Website Audit & App Review",
  description:
    "Contact Zepra Tech in Lahore or the US for websites, school software, real estate CRMs, AI chatbots, and free website audits.",
};

export default function ContactPage() {
  return (
    <>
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
