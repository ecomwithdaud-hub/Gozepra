import { cn } from "@/lib/utils";

export function Logo({ className = "", textClassName = "", compact = false, dark = false }) {
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <span
        className={cn(
          "flex shrink-0 items-center justify-center overflow-hidden rounded-xl transition-transform duration-200",
          compact ? "h-9 w-9 p-1" : "h-10 w-10 p-1",
          dark ? "bg-white shadow-sm ring-1 ring-white/20" : "bg-white border border-slate-200 shadow-sm",
        )}
      >
        <img
          src="/zepra-mark.png"
          alt="Zepra Tech logo"
          className="h-full w-full object-contain"
        />
      </span>
      <div className={cn("leading-none", textClassName)}>
        <div className={cn("font-display text-lg font-semibold tracking-[0.06em]", dark ? "text-white" : "text-slate-900")}>
          Zepra <span className={dark ? "text-[#38BDF8]" : "text-[#0B6FF2]"}>Tech</span>
        </div>
        <div
          className={cn(
            "mt-1",
            dark ? "text-slate-400" : "text-slate-500",
            compact ? "text-[10px] tracking-[0.18em]" : "text-[11px] uppercase tracking-[0.22em]",
          )}
        >
          {compact ? "Since 2025" : "Software & AI"}
        </div>
      </div>
    </div>
  );
}
