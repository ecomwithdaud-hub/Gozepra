import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/blog";
import { BlogIndexClient } from "@/components/blog/BlogIndexClient";
import { CartoonAvatar } from "@/components/playful/CartoonAvatar";
import { Sticker } from "@/components/playful/Sticker";

export const metadata = {
  title: {
    absolute: "Blog & Practical Guides on Web, AI & SEO | Zepra Tech",
  },
  description:
    "20 plain-English guides, checklists, and original agency memes on school software, real estate CRMs, AI chatbots, and web development by Zepra Tech.",
  alternates: {
    canonical: "https://gozepra.tech/blog",
  },
};

export default function BlogPage() {
  return (
    <main className="bg-slate-50 py-14 text-slate-900 sm:py-20">
      <div className="container space-y-12">
        {/* Header */}
        <header className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="flex items-center gap-3">
            <CartoonAvatar id={3} size={72} badge="✍️" />
            <CartoonAvatar id={7} size={72} badge="😂" />
          </div>
          <div className="mt-4 inline-flex items-center gap-2">
            <Sticker label="20 GUIDES + MEMES" tone="amber" />
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Zepra Tech Journal
            </span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-5xl">
            Free advice, served with memes.
          </h1>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Who we are, what we build, what clients can expect from us, and plain-English guides for schools, real estate teams, and founders.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/memes"
              className="inline-flex items-center gap-2 rounded-full border-2 border-slate-900 bg-amber-400 px-5 py-2 text-xs font-black uppercase tracking-wider text-slate-950 shadow-[3px_3px_0px_#0f172a] transition hover:-translate-y-0.5"
            >
              <span>Open Full Memes Gallery</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/contact?service=website-audit"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-slate-800 hover:border-blue-500"
            >
              <span>Free Website Audit</span>
            </Link>
          </div>
        </header>

        <BlogIndexClient posts={blogPosts} />
      </div>
    </main>
  );
}
