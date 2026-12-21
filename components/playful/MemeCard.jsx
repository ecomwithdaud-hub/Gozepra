"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CartoonAvatar } from "./CartoonAvatar";
import { ZepMascot } from "./ZepMascot";
import { IMG_ASSETS } from "@/lib/assets";

export function MemeCard({
  topText,
  bottomText,
  caption,
  tag = "Agency Life",
  avatarId,
  pose = "confused",
  badge = "😂",
  bgAssetKey,
  ctaLabel = "Need this fixed? Free website audit",
  ctaHref = "/contact?service=website-audit",
  bgClass = "from-slate-900 via-[#0a1638] to-blue-950",
  className = "",
}) {
  return (
    <article
      className={`zep-pop-in group flex h-full flex-col justify-between overflow-hidden rounded-3xl border-[3px] border-slate-900 bg-white shadow-[5px_5px_0px_#0f172a] transition-all duration-300 hover:-translate-y-1 hover:shadow-[7px_7px_0px_#2563eb] ${className}`}
    >
      {/* Cartoon Meme Visual Frame */}
      <div className={`relative flex min-h-[225px] flex-col justify-between overflow-hidden bg-gradient-to-br ${bgClass} p-4 text-center`}>
        {bgAssetKey && IMG_ASSETS[bgAssetKey]?.exists && (
          <img
            src={IMG_ASSETS[bgAssetKey].src}
            alt={IMG_ASSETS[bgAssetKey].alt}
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1.2px,transparent_1.2px)] [background-size:14px_14px]"
        />
        <span className="relative z-10 self-start rounded-full border-2 border-slate-900 bg-amber-400 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-950 shadow-[2px_2px_0px_#0f172a]">
          {tag}
        </span>

        {topText && (
          <p
            className="relative z-10 mt-2 font-display text-sm font-black uppercase leading-tight tracking-wide text-white sm:text-base"
            style={{ textShadow: "0 2px 6px rgba(2, 6, 23, 0.95)" }}
          >
            {topText}
          </p>
        )}

        {/* Cartoon Character Scene */}
        <div className="relative z-10 my-2.5 flex items-center justify-center">
          {avatarId ? (
            <CartoonAvatar id={avatarId} size={88} badge={badge} animate={false} />
          ) : (
            <ZepMascot pose={pose} size={84} animate={false} />
          )}
        </div>

        {bottomText && (
          <p
            className="relative z-10 font-display text-sm font-black uppercase leading-tight tracking-wide text-amber-300 sm:text-base"
            style={{ textShadow: "0 2px 6px rgba(2, 6, 23, 0.95)" }}
          >
            {bottomText}
          </p>
        )}
      </div>

      {/* Caption & Link */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <p className="text-xs font-medium leading-relaxed text-slate-700 sm:text-sm">
          {caption}
        </p>
        {ctaHref && (
          <Link
            href={ctaHref}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-600 transition-colors hover:text-blue-700"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
    </article>
  );
}
