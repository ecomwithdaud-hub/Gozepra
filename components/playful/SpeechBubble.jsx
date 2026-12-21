"use client";

export function SpeechBubble({
  children,
  tail = "left",
  variant = "light",
  className = "",
}) {
  const isDark = variant === "dark";
  const boxStyle = isDark
    ? "border-cyan-500/40 bg-[#0a1638] text-slate-100 shadow-lg"
    : "border-blue-200 bg-white text-slate-800 shadow-md";

  const tailStyle = isDark
    ? "border-cyan-500/40 bg-[#0a1638]"
    : "border-blue-200 bg-white";

  return (
    <div
      className={`relative rounded-2xl border px-4 py-3 text-xs leading-relaxed sm:text-sm ${boxStyle} ${className}`}
    >
      {children}
      {tail === "left" && (
        <span
          aria-hidden="true"
          className={`absolute -left-2 top-4 h-3.5 w-3.5 rotate-45 border-b border-l ${tailStyle}`}
        />
      )}
      {tail === "right" && (
        <span
          aria-hidden="true"
          className={`absolute -right-2 top-4 h-3.5 w-3.5 rotate-45 border-r border-t ${tailStyle}`}
        />
      )}
    </div>
  );
}
