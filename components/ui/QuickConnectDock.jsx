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

  const options = [
    {
      label: "Contact Call",
      sub: "+1 (302) 469-4003",
      href: "tel:+13024694003",
      icon: Phone,
      iconStyle: "bg-blue-600 text-white",
      newTab: false,
    },
    {
      label: "Contact / WhatsApp (PK)",
      sub: "+92 320 4154156",
      href: pkWhatsappHref,
      icon: MessageCircle,
      iconStyle: "bg-emerald-600 text-white",
      newTab: true,
    },
    {
      label: "Reach Us (Email)",
      sub: siteMeta.email || "info@gozepra.tech",
      href: `mailto:${siteMeta.email || "info@gozepra.tech"}`,
      icon: Mail,
      iconStyle: "bg-slate-900 text-white",
      newTab: false,
    },
  ];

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
            {options.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  {...(item.newTab
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  data-cursor="CONNECT"
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-2.5 transition-all hover:border-blue-400 hover:bg-blue-50/60"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-sm ${item.iconStyle}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-bold text-slate-900 group-hover:text-blue-600">
                      {item.label}
                    </div>
                    <div className="truncate text-[11px] font-medium text-slate-600">
                      {item.sub}
                    </div>
                  </div>
                </a>
              );
            })}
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
