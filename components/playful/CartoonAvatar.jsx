"use client";

export function CartoonAvatar({
  id = 1,
  size = 76,
  alt = "Zepra Tech cartoon character avatar",
  badge = null,
  animate = true,
  className = "",
}) {
  const num = Math.max(1, Math.min(12, Number(id) || 1));
  const padded = String(num).padStart(2, "0");

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative inline-flex shrink-0 select-none items-center justify-center rounded-2xl border-[3px] border-slate-900 bg-white p-0.5 shadow-[4px_4px_0px_#0f172a] transition-transform duration-300 hover:-rotate-2 hover:scale-105 ${animate ? "zep-float" : ""} ${className}`}
    >
      <img
        src={`/avatars/avatar-${padded}.jpg`}
        alt={alt}
        width={size}
        height={size}
        loading="lazy"
        className="h-full w-full rounded-[11px] object-cover object-top"
      />
      {badge && (
        <span
          aria-hidden="true"
          className="absolute -bottom-2 -right-2 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-slate-900 bg-amber-400 px-1 text-xs font-black text-slate-950 shadow-[2px_2px_0px_#0f172a]"
        >
          {badge}
        </span>
      )}
    </div>
  );
}
