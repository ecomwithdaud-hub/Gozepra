"use client";

import { MessageCircle, Phone } from "lucide-react";
import { siteMeta } from "@/lib/site";

export function QuickConnectDock() {
  const phoneRaw = siteMeta.phoneRaw || "+13024694003";
  const whatsappNumber = phoneRaw.replace(/[^0-9]/g, "");
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi Zepra Tech! I'd like to discuss a software / AI project."
  )}`;

  return (
    <div
      className="fixed bottom-4 right-4 z-[9990] flex items-center gap-2 sm:bottom-5 sm:right-5"
      role="region"
      aria-label="Floating WhatsApp and Call actions"
    >
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="WHATSAPP"
        aria-label="Chat on WhatsApp"
        className="inline-flex h-11 items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-600 px-4 text-xs font-bold text-white shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-500 sm:h-12 sm:px-5 sm:text-sm"
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span>WhatsApp</span>
      </a>

      <a
        href={`tel:${phoneRaw}`}
        data-cursor="CALL"
        aria-label={`Call ${siteMeta.phone}`}
        className="inline-flex h-11 items-center gap-2 rounded-full border border-blue-500/30 bg-blue-600 px-4 text-xs font-bold text-white shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-500 sm:h-12 sm:px-5 sm:text-sm"
      >
        <Phone className="h-4 w-4 shrink-0" />
        <span>Call</span>
      </a>
    </div>
  );
}
