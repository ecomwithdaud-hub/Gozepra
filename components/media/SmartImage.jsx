"use client";

import { useState } from "react";
import Image from "next/image";
import { IMG_ASSETS } from "@/lib/assets";
import { ZepMascot } from "@/components/playful/ZepMascot";

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjEwIiBmaWxsPSIjMGYxNzJhIi8+PC9zdmc+";

export function SmartImage({
  assetKey,
  src,
  alt,
  width = 960,
  height = 640,
  fallbackPose = "happy",
  fallbackLabel,
  priority = false,
  className = "",
}) {
  const asset = assetKey ? IMG_ASSETS[assetKey] : null;
  const resolvedSrc = src || asset?.src;
  const canRenderImage = asset ? asset.exists : Boolean(resolvedSrc);
  const [failed, setFailed] = useState(false);

  if (!canRenderImage || failed) {
    return (
      <div
        role="img"
        aria-label={alt || asset?.alt || "Zepra Tech illustration"}
        className={`flex flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-br from-[#070f24] via-blue-950 to-slate-900 p-6 text-center text-white ${className}`}
      >
        <ZepMascot pose={fallbackPose} size={88} />
        {fallbackLabel && (
          <span className="rounded-full border border-cyan-400/30 bg-cyan-950/60 px-3 py-1 text-[11px] font-bold text-cyan-200">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <Image
      src={resolvedSrc}
      alt={alt || asset?.alt || "Zepra Tech illustration"}
      width={asset?.width || width}
      height={asset?.height || height}
      placeholder="blur"
      blurDataURL={BLUR_DATA_URL}
      loading={priority ? "eager" : "lazy"}
      priority={priority}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
