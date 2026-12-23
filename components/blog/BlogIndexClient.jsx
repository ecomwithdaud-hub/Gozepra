"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { BLOG_CATEGORIES } from "@/lib/blog";
import { CartoonAvatar } from "@/components/playful/CartoonAvatar";
import { Sticker } from "@/components/playful/Sticker";
import { BlogCover } from "@/components/playful/BlogCover";
import { IMG_ASSETS } from "@/lib/assets";
import { SmartImage } from "@/components/media/SmartImage";

export function BlogIndexClient({ posts }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [posts, category, query]);

  const featured = posts[0];

  return (
    <div className="space-y-12">
      {/* Featured Post */}
      {featured && category === "All" && !query && (
        <Link
          href={`/blog/${featured.slug}`}
          className="group grid overflow-hidden rounded-3xl border-[3px] border-slate-900 bg-white shadow-[6px_6px_0px_#0f172a] transition-transform hover:-translate-y-1 md:grid-cols-12"
        >
          <div className="relative min-h-[240px] overflow-hidden bg-slate-900 md:col-span-6">
            {IMG_ASSETS["blog-cover-01"]?.exists ? (
              <SmartImage
                assetKey="blog-cover-01"
                alt={featured.imageAlt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <BlogCover
                category={featured.category}
                title={featured.title}
                coverImage={featured.coverImage}
                imageAlt={featured.imageAlt}
                pose="happy"
                sticker="FEATURED"
                className="h-full rounded-none"
              />
            )}
            <div className="absolute bottom-4 right-4 z-20">
              <CartoonAvatar id={featured.avatarId} size={64} animate={false} badge="👋" />
            </div>
          </div>
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
                <span>{featured.category}</span>
                <span>•</span>
                <span>{featured.readingTime}</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-black leading-tight text-slate-900 group-hover:text-blue-600 sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {featured.description}
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
              <span>Read full guide</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </Link>
      )}

      {/* Search + Category Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                category === cat
                  ? "border-slate-900 bg-slate-900 text-white shadow-[2px_2px_0px_#2563eb]"
                  : "border-slate-300 bg-white text-slate-700 hover:border-blue-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides, memes, tips..."
            className="w-full rounded-full border border-slate-300 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 outline-none focus:border-blue-600"
          />
        </div>
      </div>

      {/* Posts Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center rounded-3xl border border-slate-200 bg-white p-10 text-center">
          <CartoonAvatar id={10} size={80} badge="?" />
          <p className="mt-4 font-display text-lg font-bold text-slate-900">
            No posts matched that search.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="mt-3 rounded-full bg-blue-600 px-5 py-2 text-xs font-bold text-white"
          >
            Show all 20 posts
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post, idx) => {
            const coverKey = `blog-cover-${String(idx + 1).padStart(2, "0")}`;
            const hasGeneratedCover = IMG_ASSETS[coverKey]?.exists;
            return (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="zep-wobble group flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-slate-900 bg-white shadow-[4px_4px_0px_#0f172a] transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#2563eb]"
            >
              <div>
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                  {hasGeneratedCover ? (
                    <SmartImage
                      assetKey={coverKey}
                      alt={post.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <BlogCover
                      category={post.category}
                      title={post.title}
                      coverImage={post.coverImage}
                      imageAlt={post.imageAlt}
                      pose="happy"
                      sticker={post.category}
                      className="h-full rounded-none"
                    />
                  )}
                  <div className="absolute bottom-2.5 right-3 z-20">
                    <CartoonAvatar id={post.avatarId} size={48} animate={false} />
                  </div>
                </div>

                <div className="p-5">
                  <div className="text-[11px] font-semibold text-slate-500">
                    {post.date} • {post.readingTime}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-extrabold leading-snug text-slate-900 group-hover:text-blue-600">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-2 sm:text-sm">
                    {post.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 px-5 py-3.5 text-xs font-bold text-blue-600">
                <span className="inline-flex items-center gap-1.5">
                  Read article
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
