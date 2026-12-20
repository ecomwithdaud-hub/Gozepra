"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, MessageCircle, Phone, X } from "lucide-react";
import { siteMeta } from "@/lib/site";

export function QuickConnectDock() {
  const [open, setOpen] = useState(false);
  const dockRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event) {
      if (dockRef.current && !dockRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const pkWhatsappHref = `https://wa.me/923204154156?text=${encodeURIComponent(
    "Hi Zepra Tech! I'd like to discuss a project."
  )}`;

  return (
    <div
      ref={dockRef}
      className="fixed bottom-4 right-4 z-[9990] flex flex-col items-end gap-3 sm:bottom-5 sm:right-5"
      role="region"
      aria-label="Connect With Us"
    >
      {open ? (
        <div className="w-[calc(100vw-32px)] max-w-xs overflow-hidden rounded-3xl border border-slate-200 bg-white/95 p-4 text-slate-900 shadow-2xl backdrop-blur-xl sm:w-80">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <p className="font-display text-xs font-bold uppercase tracking-wider text-slate-900">
                Connect With Us
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close contact options"
              className="rounded-full border border-slate-200 bg-slate-100 p-1.5 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-3 space-y-2">
            {/* Option 1: Contact Call (US & Pakistan) */}
            <div className="rounded-2xl border border-slate-200/90 bg-slate-50/80 p-2.5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                  <Phone className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-slate-900">Contact Call</div>
                  <div className="mt-0.5 flex flex-col gap-0.5 text-[11px] font-medium">
                    <a
                      href="tel:+13024694003"
                      onClick={() => setOpen(false)}
                      className="text-slate-700 hover:text-blue-600 hover:underline"
                    >
                      US: +1 (302) 469-4003
                    </a>
                    <a
                      href="tel:+923204154156"
                      onClick={() => setOpen(false)}
                      className="text-slate-700 hover:text-blue-600 hover:underline"
                    >
                      Pakistan: +92 320 4154156
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Option 2: Contact / WhatsApp (PK) */}
            <a
              href={pkWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="WHATSAPP"
              onClick={() => setOpen(false)}
              className="group flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-2.5 transition-all hover:border-emerald-400 hover:bg-emerald-50/60"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                <MessageCircle className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-xs font-bold text-slate-900 group-hover:text-emerald-700">
                  Contact / WhatsApp (PK)
                </div>
                <div className="truncate text-[11px] font-medium text-slate-600">
                  +92 320 4154156
                </div>
              </div>
            </a>

            {/* Option 3: Reach Us (Email) */}
            <a
              href={`mailto:${siteMeta.email || "info@gozepra.tech"}`}
              data-cursor="EMAIL"
              onClick={() => setOpen(false)}
              className="group flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-2.5 transition-all hover:border-blue-400 hover:bg-blue-50/60"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
                <Mail className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-xs font-bold text-slate-900 group-hover:text-blue-600">
                  Reach Us (Email)
                </div>
                <div className="truncate text-[11px] font-medium text-slate-600">
                  {siteMeta.email || "info@gozepra.tech"}
                </div>
              </div>
            </a>
          </div>
        </div>
      ) : null}

      {/* Single Floating Pill */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        data-cursor="CONNECT"
        aria-expanded={open}
        aria-label="Connect With Us"
        className="group inline-flex h-11 items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 text-xs font-bold text-slate-900 shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400 sm:h-12 sm:px-5 sm:text-sm"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm">
          {open ? <X className="h-4 w-4" /> : <Phone className="h-4 w-4" />}
        </span>
        <span className="pr-0.5">Connect With Us</span>
      </button>
    </div>
  );
}
