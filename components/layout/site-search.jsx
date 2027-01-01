"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, BookOpen, FileText, Globe, HelpCircle, Search, Sparkles, X } from "lucide-react";

import { services } from "@/lib/site";
import { blogPosts } from "@/lib/blog";
import { cn } from "@/lib/utils";

const corePages = [
  {
    title: "Home — Zepra Tech",
    href: "/",
    category: "Core Page",
    description: "Digital engineering, Next.js web development, and AI automation agency.",
    keywords: ["home", "zepra tech", "gozepra", "agency", "digital engineering"],
  },
  {
    title: "About Zepra Tech",
    href: "/about",
    category: "Core Page",
    description: "Meet Daud Ali Lashari, our leadership team, Delaware & Lahore offices, and independent brand identity.",
    keywords: ["about", "daud ali lashari", "lahore", "delaware", "zebra technologies", "independent"],
  },
  {
    title: "All Services",
    href: "/services",
    category: "Core Page",
    description: "Explore all custom-scoped software, web, AI, marketing, SEO, and design services.",
    keywords: ["services", "custom scoped", "solutions", "capabilities"],
  },
  {
    title: "Jharoka — 3D Property Map of DHA Phase 1, Lahore",
    href: "/products/jharoka",
    category: "Product",
    description: "A product of Zepra Tech: explore DHA Phase 1, Lahore on a 3D map and message dealers on WhatsApp.",
    keywords: ["jharoka", "3d map", "dha phase 1", "lahore", "property", "real estate", "product"],
  },
  {
    title: "Portfolio & Live AI Demos",
    href: "/portfolio",
    category: "Core Page",
    description: "Shipped web platforms, SaaS dashboards, mobile apps, and 28 live industry demos.",
    keywords: ["portfolio", "demos", "projects", "work", "showcase"],
  },
  {
    title: "Case Studies",
    href: "/case-studies",
    category: "Core Page",
    description: "Detailed engineering case studies, architecture breakdowns, and client outcomes.",
    keywords: ["case studies", "results", "architecture", "clients"],
  },
  {
    title: "Contact Zepra Tech",
    href: "/contact",
    category: "Core Page",
    description: "Reach us via WhatsApp (+92 320 4154156), US Direct (+1 302 469-4003), or email (info@gozepra.tech).",
    keywords: ["contact", "quote", "pricing", "whatsapp", "email", "call", "audit"],
  },
  {
    title: "Blog & Guides",
    href: "/blog",
    category: "Core Page",
    description: "Practical guides on websites, AI automation, SEO/GEO/AEO, and software engineering.",
    keywords: ["blog", "guides", "articles", "faq"],
  },
  {
    title: "Schools & Education Solutions",
    href: "/industries/schools",
    category: "Industry",
    description: "School management portals, parent apps, attendance, and fee systems.",
    keywords: ["schools", "education", "portal", "lms"],
  },
  {
    title: "Real Estate Solutions",
    href: "/industries/real-estate",
    category: "Industry",
    description: "Property portals, CRM lead pipelines, and interactive listing platforms.",
    keywords: ["real estate", "property", "crm", "lahore"],
  },
];

const coreFaqs = [
  {
    title: "Is Zepra Tech affiliated with Zebra Technologies?",
    href: "/about",
    category: "FAQ",
    description: "No — Zepra Tech (gozepra.tech) is an independent digital engineering, AI automation, and marketing agency.",
    keywords: ["zebra technologies", "disambiguation", "independent", "zepra tech"],
  },
  {
    title: "How does Zepra Tech handle project pricing?",
    href: "/services#pricing",
    category: "FAQ",
    description: "Every project is scoped to what you actually need. Let's talk together regarding your requirements.",
    keywords: ["pricing", "quote", "scope", "cost", "estimate"],
  },
];

function buildSearchIndex() {
  const serviceItems = services.map((s) => ({
    title: s.title,
    href: s.href || `/services/${s.slug}`,
    category: "Service",
    description: s.shortDescription || s.summary || "",
    keywords: [
      s.slug,
      ...(s.technologies || []),
      ...(s.features || []),
    ],
  }));

  const blogItems = (blogPosts || []).map((post) => ({
    title: post.title,
    href: `/blog/${post.slug}`,
    category: "Guide",
    description: post.description || post.tldr || "",
    keywords: [
      post.slug,
      post.category || "",
      post.primaryKeyword || "",
      ...(post.tags || []),
    ],
  }));

  return [...corePages, ...serviceItems, ...blogItems, ...coreFaqs];
}

function CategoryIcon({ category }) {
  if (category === "Service") return <Sparkles className="h-4 w-4 text-cyan-400" />;
  if (category === "Guide") return <BookOpen className="h-4 w-4 text-emerald-400" />;
  if (category === "FAQ") return <HelpCircle className="h-4 w-4 text-amber-400" />;
  if (category === "Industry") return <FileText className="h-4 w-4 text-indigo-400" />;
  return <Globe className="h-4 w-4 text-blue-400" />;
}

export function SiteSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const searchIndex = useMemo(() => buildSearchIndex(), []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchIndex.slice(0, 8);

    const terms = q.split(/\s+/).filter(Boolean);
    return searchIndex
      .filter((item) => {
        const haystack = [
          item.title,
          item.href,
          item.category,
          item.description,
          ...(item.keywords || []),
        ]
          .join(" ")
          .toLowerCase();
        return terms.every((term) => haystack.includes(term));
      })
      .slice(0, 12);
  }, [query, searchIndex]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    function handleGlobalKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
      return () => clearTimeout(timer);
    }
  }, [open]);

  function navigateTo(href) {
    setOpen(false);
    setQuery("");
    router.push(href);
  }

  function handleInputKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (results[activeIndex]) {
        navigateTo(results[activeIndex].href);
      } else if (query.trim()) {
        navigateTo(`/services?q=${encodeURIComponent(query.trim())}`);
      }
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search Zepra Tech"
        title="Search Zepra Tech (Ctrl+K)"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-800/80 bg-[#0a1638]/80 text-slate-300 transition-colors hover:border-cyan-500/40 hover:bg-slate-800 hover:text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
      >
        <Search className="h-4 w-4" aria-hidden="true" />
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search Zepra Tech"
          className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-950/70 px-4 pt-20 backdrop-blur-sm sm:pt-28"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-700 bg-[#070f24] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3.5 sm:px-5">
              <Search className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Search services, Next.js, AI agents, SEO, FAQs, or guides..."
                aria-label="Search query"
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              <kbd className="hidden rounded-md border border-slate-700 bg-slate-900 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 sm:inline-block">
                ESC
              </kbd>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[60vh] overflow-y-auto p-2 sm:p-3">
              {results.length > 0 ? (
                <ul role="listbox" className="space-y-1">
                  {results.map((item, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <li key={`${item.href}-${item.title}`} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => navigateTo(item.href)}
                          className={cn(
                            "flex w-full items-start gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-colors",
                            isSelected
                              ? "border border-cyan-500/40 bg-[#0a1638] text-white"
                              : "border border-transparent text-slate-300 hover:bg-[#0a1638]/60",
                          )}
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900">
                            <CategoryIcon category={item.category} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center gap-2">
                              <span className="truncate text-sm font-semibold text-white">
                                {item.title}
                              </span>
                              <span className="shrink-0 rounded-full border border-slate-700 bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-slate-400">
                                {item.category}
                              </span>
                            </span>
                            {item.description ? (
                              <span className="mt-0.5 line-clamp-1 block text-xs text-slate-400">
                                {item.description}
                              </span>
                            ) : null}
                          </span>
                          <ArrowRight className={cn("mt-2 h-3.5 w-3.5 shrink-0 transition-opacity", isSelected ? "text-cyan-400 opacity-100" : "opacity-0")} />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="px-4 py-8 text-center">
                  <p className="text-sm text-slate-300">
                    No exact match for &ldquo;{query}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigateTo(`/services?q=${encodeURIComponent(query.trim())}`)}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
                  >
                    Filter Services for &ldquo;{query.trim()}&rdquo;
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-slate-800 bg-[#050b1d] px-4 py-2.5 text-[11px] text-slate-400">
              <span>Use ↑↓ to navigate, Enter to open, Esc to close</span>
              <span className="hidden sm:inline">Ctrl/Cmd + K</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
