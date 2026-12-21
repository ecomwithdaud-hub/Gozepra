"use client";

import { Globe, ShieldCheck, Zap } from "lucide-react";

const DEPLOYMENT_REGIONS = [
  { region: "US-East (N. Virginia)", stack: "Vercel & AWS", status: "Ready" },
  { region: "US-West (Silicon Valley)", stack: "Edge CDN", status: "Ready" },
  { region: "EU-Central (Frankfurt)", stack: "Multi-Region", status: "Ready" },
  { region: "AP-South (Singapore)", stack: "Global Routing", status: "Ready" },
];

export function GlobalEdgeTelemetry({ className = "" }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-slate-800 bg-[#070f24] p-3.5 text-white shadow-xl backdrop-blur-md ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-2.5">
        <div className="flex items-center gap-2">
          <Globe className="h-3.5 w-3.5 text-cyan-400" />
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-400">
            Global Cloud &amp; Edge Deployment Architecture
          </span>
        </div>

        <div className="flex items-center gap-3 text-[11px] text-slate-300">
          <span className="inline-flex items-center gap-1 font-semibold text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            Multi-Region Ready
          </span>
          <span className="hidden sm:inline-block text-slate-600">•</span>
          <span className="hidden sm:inline-flex items-center gap-1 font-semibold text-cyan-300">
            <Zap className="h-3.5 w-3.5" />
            Next.js Edge Architecture
          </span>
        </div>
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {DEPLOYMENT_REGIONS.map((node) => (
          <div
            key={node.region}
            className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-[#0a1638]/70 px-3 py-2 text-xs"
          >
            <div className="min-w-0">
              <div className="truncate font-medium text-slate-200">{node.region}</div>
              <div className="text-[10px] text-slate-400">{node.stack}</div>
            </div>
            <span className="ml-2 shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
              {node.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
