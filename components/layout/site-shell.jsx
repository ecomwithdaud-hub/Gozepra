import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export function SiteShell({ children }) {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <SiteHeader />
      <div aria-hidden="true" className="h-20 sm:h-24" />

      {/* Slim Clarity Strip near the top of every main page */}
      <div className="border-b border-slate-200 bg-slate-900 px-3 py-2 text-white">
        <div className="container mx-auto flex items-center justify-center text-center text-[11px] sm:text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-200">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
            <span>
              <strong className="font-bold text-white">Zepra Tech:</strong> Cloud-native software, SaaS, mobile apps, AI automation, digital marketing &amp; development.
            </span>
          </span>
        </div>
      </div>

      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
