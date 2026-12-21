"use client";

import { CartoonAvatar } from "@/components/playful/CartoonAvatar";
import { SpeechBubble } from "@/components/playful/SpeechBubble";
import { Sticker } from "@/components/playful/Sticker";

export function CharacterGuide({
  avatarId = 1,
  name = "Guide",
  badge = "💡",
  sticker = "GUIDE",
  message,
  align = "left",
  variant = "light",
  className = "",
}) {
  const isRight = align === "right";

  return (
    <div
      className={`flex items-center gap-3.5 ${isRight ? "flex-row-reverse text-right" : "flex-row text-left"} ${className}`}
    >
      <CartoonAvatar id={avatarId} size={68} badge={badge} />
      <SpeechBubble
        tail={isRight ? "right" : "left"}
        variant={variant}
        className="max-w-md border-2 border-slate-900 shadow-[4px_4px_0px_#0f172a]"
      >
        <div className={`mb-1 flex items-center gap-2 ${isRight ? "justify-end" : "justify-start"}`}>
          <Sticker label={sticker} tone="amber" rotate="-rotate-1" />
          <span className="text-[11px] font-black uppercase tracking-wider text-blue-600">
            {name}
          </span>
        </div>
        <p className="text-xs font-medium leading-relaxed sm:text-sm">{message}</p>
      </SpeechBubble>
    </div>
  );
}
