import Link from "next/link";
import { SmartImage } from "@/components/media/SmartImage";
import { LoopVideo } from "@/components/media/LoopVideo";
import { Sticker } from "@/components/playful/Sticker";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 py-16 text-slate-900">
      <div className="container max-w-2xl text-center">
        <div className="mx-auto grid max-w-xl gap-4 sm:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border-[3px] border-slate-900 bg-slate-900 shadow-[5px_5px_0px_#0f172a]">
            <SmartImage assetKey="404" priority className="aspect-[4/3] w-full object-cover" />
          </div>
          <LoopVideo assetKey="v7-404" label="Zep searching everywhere..." fallbackPose="confused" />
        </div>
        <div className="mt-6">
          <Sticker label="404 — PAGE NOT FOUND" tone="rose" />
        </div>
        <h1 className="mt-4 font-display text-3xl font-black sm:text-4xl">
          Zep looked everywhere. This page is not here.
        </h1>
        <p className="mt-3 text-sm text-slate-600 sm:text-base">
          It may have moved, or the link has a typo. Let&apos;s get you back on track.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-full bg-blue-600 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-blue-700">
            Home
          </Link>
          <Link href="/services" className="rounded-full border border-slate-300 bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-800 hover:border-blue-500">
            Services
          </Link>
          <Link href="/blog" className="rounded-full border border-slate-300 bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-800 hover:border-blue-500">
            Blog &amp; Memes
          </Link>
        </div>
      </div>
    </main>
  );
}
