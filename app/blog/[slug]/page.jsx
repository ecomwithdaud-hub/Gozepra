import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { blogPosts, getPostBySlug } from "@/lib/blog";
import { siteMeta } from "@/lib/site";
import { ReadingProgressBar } from "@/components/blog/ReadingProgressBar";
import { CartoonAvatar } from "@/components/playful/CartoonAvatar";
import { Sticker } from "@/components/playful/Sticker";
import { BlogCover } from "@/components/playful/BlogCover";
import { SmartImage } from "@/components/media/SmartImage";
import { LoopVideo } from "@/components/media/LoopVideo";
import { IMG_ASSETS } from "@/lib/assets";

const SECTION_VISUALS_BY_CATEGORY = {
  "Who We Are": [
    "/blog/section_agency_1798013483053.jpg",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  ],
  Schools: [
    "/assets/img/schools-hero.jpg",
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80",
  ],
  "Real Estate": [
    "/blog/section_realestate_1798013484831.jpg",
    "/assets/img/realestate-hero.jpg",
    "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
  ],
  "AI & Automation": [
    "/blog/section_ai_1798013482150.jpg",
    "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
  ],
  "Web & SaaS": [
    "/blog/section_web_growth_1798013485548.jpg",
    "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  ],
  "Growth & Memes": [
    "/blog/section_web_growth_1798013485548.jpg",
    "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80",
  ],
};

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Zepra Tech Blog`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      images: [{ url: post.coverImage, alt: post.imageAlt }],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const postIndex = blogPosts.findIndex((p) => p.slug === slug);
  const post = postIndex >= 0 ? blogPosts[postIndex] : null;
  if (!post) notFound();

  const coverKey = `blog-cover-${String(postIndex + 1).padStart(2, "0")}`;
  const hasGeneratedCover = IMG_ASSETS[coverKey]?.exists;

  const related = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: siteMeta.name, url: siteMeta.url },
    image: post.coverImage,
  };

  return (
    <main className="bg-white py-12 text-slate-900 sm:py-20">
      <ReadingProgressBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="container max-w-4xl space-y-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-blue-600">Blog</Link>
          <span>/</span>
          <span className="truncate text-slate-800">{post.category}</span>
        </nav>

        {/* Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Sticker label={post.category} tone="blue" />
            <span className="text-xs font-semibold text-slate-500">
              Published {post.date} • Updated {post.updated} • {post.readingTime}
            </span>
          </div>

          <h1 className="font-display text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">
            {post.title}
          </h1>

          {/* Author Box */}
          <div className="flex items-center gap-3 pt-2">
            <img
              src={post.authorAvatar}
              alt={post.author}
              className="h-11 w-11 rounded-full border-2 border-blue-600 object-cover object-top"
            />
            <div>
              <div className="text-sm font-bold text-slate-900">{post.author}</div>
              <div className="text-xs text-slate-500">{post.authorRole}</div>
            </div>
          </div>
        </header>

        {/* Cover Image */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border-[3px] border-slate-900 shadow-[6px_6px_0px_#0f172a]">
          {hasGeneratedCover ? (
            <SmartImage
              assetKey={coverKey}
              alt={post.imageAlt}
              priority
              className="h-full w-full object-cover"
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
          <div className="absolute bottom-4 right-4 z-20">
            <CartoonAvatar id={post.avatarId} size={68} badge="💡" />
          </div>
        </div>

        {slug === "client-feedback-translated-what-make-it-pop-means" && (
          <LoopVideo assetKey="v6-make-it-pop" label="Client: Can you make it pop?" fallbackPose="confused" />
        )}

        {/* Direct Answer (TL;DR) */}
        <div className="rounded-2xl border-2 border-blue-200 bg-blue-50/70 p-6">
          <div className="text-xs font-black uppercase tracking-wider text-blue-700">
            Quick Answer
          </div>
          <p className="mt-2 text-base font-medium leading-relaxed text-slate-800">
            {post.tldr}
          </p>
        </div>

        {/* Table of Contents */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            In this guide
          </div>
          <ul className="mt-2 space-y-1.5 text-sm font-semibold text-blue-700">
            {post.sections.map((s, idx) => (
              <li key={s.heading}>
                <a href={`#sec-${idx}`} className="hover:underline">
                  {idx + 1}. {s.heading}
                </a>
              </li>
            ))}
            <li>
              <a href="#faq" className="hover:underline">
                {post.sections.length + 1}. Frequently Asked Questions
              </a>
            </li>
          </ul>
        </div>

        {/* Sections */}
        <div className="space-y-10">
          {post.sections.map((sec, idx) => {
            const categoryPool =
              SECTION_VISUALS_BY_CATEGORY[post.category] ||
              SECTION_VISUALS_BY_CATEGORY["Web & SaaS"];
            const sectionImage =
              sec.image ||
              categoryPool[(postIndex + idx) % categoryPool.length];

            return (
              <section key={sec.heading} id={`sec-${idx}`} className="space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {sec.heading}
                </h2>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
                  <img
                    src={sectionImage}
                    alt={`${post.title} — ${sec.heading}`}
                    width={1200}
                    height={675}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
                {sec.paragraphs?.map((p) => (
                  <p key={p} className="text-base leading-relaxed text-slate-700">
                    {p}
                  </p>
                ))}
                {sec.checklist && (
                  <ul className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    {sec.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-slate-800">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>

        {/* Inline Cartoon Meme Card */}
        {post.meme && (
          <div className="flex flex-col items-center gap-5 rounded-3xl border-[3px] border-slate-900 bg-[#070f24] p-6 text-white shadow-[6px_6px_0px_#2563eb] sm:flex-row sm:p-8">
            <CartoonAvatar id={post.meme.avatarId || post.avatarId} size={92} badge="😂" />
            <div className="space-y-2 text-center sm:text-left">
              <Sticker label={post.meme.tag} tone="amber" />
              <p className="font-display text-lg font-black uppercase text-white">
                {post.meme.topText}
              </p>
              <p className="font-display text-lg font-black uppercase text-amber-300">
                {post.meme.bottomText}
              </p>
              <p className="text-xs text-slate-300 sm:text-sm">{post.meme.caption}</p>
            </div>
          </div>
        )}

        {/* FAQs */}
        <section id="faq" className="space-y-4">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {post.faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="font-display text-base font-bold text-slate-900">{f.q}</h3>
                <p className="mt-2 text-sm text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* End CTA Box */}
        <div className="rounded-3xl border-2 border-blue-600 bg-blue-50 p-6 sm:p-8">
          <h2 className="font-display text-2xl font-black text-slate-900">
            Want us to review your website or app idea for free?
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            No sales pressure—just an honest look at what to fix first.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/contact?service=website-audit"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-blue-700"
            >
              <span>Free website audit</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact?service=app-idea-review"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 hover:border-blue-500"
            >
              <span>Free app idea review</span>
            </Link>
          </div>
        </div>

        {/* Related Posts */}
        <section className="border-t border-slate-200 pt-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold">More from the blog</h2>
            <Link href="/blog" className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline">
              <ArrowLeft className="h-3.5 w-3.5" />
              All posts
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition hover:border-blue-400"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-slate-200">
                  <img
                    src={r.coverImage}
                    alt={r.imageAlt || r.title}
                    width={600}
                    height={338}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] font-bold uppercase text-blue-600">{r.category}</span>
                  <h3 className="mt-1 font-display text-sm font-bold text-slate-900 line-clamp-2 group-hover:text-blue-600">
                    {r.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
