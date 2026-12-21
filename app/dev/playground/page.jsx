import { ZepMascot } from "@/components/playful/ZepMascot";
import { SpeechBubble } from "@/components/playful/SpeechBubble";
import { Sticker } from "@/components/playful/Sticker";
import { MemeCard } from "@/components/playful/MemeCard";
import { MarqueeTicker } from "@/components/playful/MarqueeTicker";
import { BlogCover } from "@/components/playful/BlogCover";

export const metadata = {
  title: "Zep Playground (Internal)",
  robots: { index: false, follow: false },
};

const POSES = [
  "happy",
  "thinking",
  "confused",
  "facepalm",
  "thumbs-up",
  "celebrating",
  "sleeping",
  "pointing",
];

export default function DevPlaygroundPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-16 text-slate-900">
      <div className="container space-y-12">
        <div>
          <Sticker label="INTERNAL PLAYGROUND" tone="blue" />
          <h1 className="mt-3 font-display text-3xl font-black">
            Zep Mascot &amp; Meme Design Kit
          </h1>
        </div>

        {/* All 8 Poses */}
        <section>
          <h2 className="font-display text-xl font-bold">1. Zep Poses (8)</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {POSES.map((pose) => (
              <div
                key={pose}
                className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <ZepMascot pose={pose} size={96} />
                <span className="mt-3 font-mono text-xs font-bold text-slate-700">
                  {pose}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* SpeechBubble + Stickers */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold">2. SpeechBubble &amp; Stickers</h2>
          <div className="flex flex-wrap items-center gap-3">
            <Sticker label="NEW" tone="amber" />
            <Sticker label="FREE" tone="emerald" rotate="rotate-3" />
            <Sticker label="LOL" tone="rose" rotate="-rotate-2" />
            <Sticker label="NO JARGON" tone="cyan" rotate="rotate-2" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <SpeechBubble tail="left">
              Hi! I am Zep. Ask me anything about websites, apps, and AI.
            </SpeechBubble>
            <SpeechBubble tail="right" variant="dark">
              No spam. No 3 AM calls. Just good software.
            </SpeechBubble>
          </div>
        </section>

        {/* MemeCard */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold">3. MemeCard</h2>
          <div className="grid gap-5 sm:grid-cols-3">
            <MemeCard
              topText="Client: Can you make it pop?"
              bottomText="Developer: What is pop?"
              caption="Clear design sprints beat vague feedback every time."
              tag="Web Development"
              pose="confused"
              prop="laptop"
            />
            <MemeCard
              topText="400 Unread WhatsApp Messages"
              bottomText="All asking: What is the price?"
              caption="An AI assistant replies in seconds so you don't have to."
              tag="AI Chatbots"
              pose="facepalm"
              prop="phone"
            />
            <MemeCard
              topText="Principal vs 500 Paper Files"
              bottomText="Where is that 2023 fee slip?"
              caption="Move admissions, fees, and attendance into one clean portal."
              tag="Schools"
              pose="thinking"
              prop="papers"
            />
          </div>
        </section>

        {/* MarqueeTicker */}
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold">4. MarqueeTicker</h2>
          <MarqueeTicker
            items={[
              "Your website should load before your customer loses patience.",
              "Stop running a whole school on WhatsApp voice notes.",
              "leads_FINAL_final2_NEW.xlsx is not a CRM.",
            ]}
          />
        </section>

        {/* BlogCover */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold">5. BlogCover</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <BlogCover
              category="Schools"
              title="How to check if your school website is losing admissions"
              pose="thinking"
              sticker="CHECKLIST"
            />
            <BlogCover
              category="Real Estate"
              title="Real estate CRM vs Excel: when it is time to switch"
              pose="thumbs-up"
              sticker="GUIDE"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
