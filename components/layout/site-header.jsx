"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  FileText,
  Globe,
  Image as ImageIcon,
  Megaphone,
  Menu,
  X,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

import { Logo } from "@/components/shared/logo";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { SiteSearch } from "@/components/layout/site-search";
import { useLanguage } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { navItems } from "@/lib/site";
import { cn } from "@/lib/utils";
import { serviceIconMap } from "@/components/shared/service-card";

const projectIcons = {
  "/website-development": Globe,
  "/case-studies": FileText,
  "/social-media-marketing": Megaphone,
  "/thumbnail-designing": ImageIcon,
};

const navTranslationKeys = {
  "/": "nav.home",
  "/about": "nav.about",
  "/services": "nav.services",
  "/products/jharoka": "nav.products",
  "/portfolio": "nav.portfolio",
  "/blog": "nav.blog",
  "/memes": "nav.memes",
  "/case-studies": "nav.caseStudies",
  "/contact": "nav.contact",
};

const projectTranslationKeys = {
  "/website-development": "nav.websiteDevelopment",
  "/case-studies": "nav.caseStudies",
  "/social-media-marketing": "nav.socialMediaMarketing",
  "/thumbnail-designing": "nav.thumbnailDesigning",
};

const portfolioRelatedPaths = [
  "/portfolio",
  "/website-development",
  "/case-studies",
  "/social-media-marketing",
  "/thumbnail-designing",
];

function isPathActive(pathname, href) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function isItemActive(item, pathname) {
  const childActive = item.children?.some((child) => isPathActive(pathname, child.href)) ?? false;

  if (!item.href) return childActive;
  if (item.href === "/") return pathname === "/";
  if (item.href === "/portfolio") {
    return portfolioRelatedPaths.some((p) => isPathActive(pathname, p));
  }
  return isPathActive(pathname, item.href) || childActive;
}

function ProjectIconBadge({ href }) {
  const Icon = projectIcons[href];
  if (!Icon) return null;

  return (
    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-cyan-400 transition-colors duration-200 group-hover/item:bg-blue-600 group-hover/item:text-white">
      <Icon className="h-4 w-4" />
    </span>
  );
}

function ServiceIconBadge({ icon }) {
  const Icon = serviceIconMap[icon];
  if (!Icon) return null;

  return (
    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-cyan-400 transition-colors duration-200 group-hover/item:bg-blue-600 group-hover/item:text-white">
      <Icon className="h-4 w-4" />
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLanguage();
  const translatedServices = t("services.items");
  const [isOpen, setIsOpen] = useState(false);
  const [expandedNavItem, setExpandedNavItem] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const sentinelRef = useRef(null);
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false, snap: true });

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Toggles scrolled state using IntersectionObserver on a top sentinel (no per-pixel scroll updates).
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setScrolled(!entry.isIntersecting);
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [pathname]);

  // Moves the soft highlight under whichever nav item is hovered or focused.
  const movePillTo = (element) => {
    const nav = navRef.current;
    if (!nav || !element) return;

    const navBox = nav.getBoundingClientRect();
    const box = element.getBoundingClientRect();

    setPill((current) => ({
      left: box.left - navBox.left,
      width: box.width,
      visible: true,
      snap: !current.visible,
    }));
  };

  const hidePill = () => setPill((current) => ({ ...current, visible: false }));


  return (
    <>
      {/* 1px top sentinel for IntersectionObserver scroll detection */}
      <div ref={sentinelRef} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-3 w-px" />

      {/* Subtle SVG edge displacement filter for Chromium liquid glass */}
      <svg aria-hidden="true" className="pointer-events-none fixed h-0 w-0 overflow-hidden">
        <defs>
          <filter id="zepra-liquid-glass" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015 0.03"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <header className="fixed inset-x-0 top-0 z-50 bg-transparent px-1.5 sm:px-3 pt-2 sm:pt-4 pointer-events-none">
        <div className="w-full max-w-[1380px] mx-auto px-1 sm:px-4 pointer-events-none">
          <div
            className={cn(
              "liquid-glass-nav pointer-events-auto relative mx-auto flex w-full items-center justify-between gap-1.5 sm:gap-2 rounded-full px-2.5 py-1.5 [backface-visibility:hidden] transition-all duration-300 motion-reduce:transition-none sm:px-4 sm:py-2.5 xl:gap-3 xl:px-5 text-white",
              scrolled ? "liquid-glass-nav-scrolled py-1.5 sm:py-2" : "py-2 sm:py-2.5",
            )}
          >
            {/* Edge-only liquid refraction overlay (center behind text remains clean) */}
            <span
              aria-hidden="true"
              className="liquid-glass-edge pointer-events-none absolute inset-0 rounded-full"
            />
          <Link href="/" aria-label="Zepra Tech home" className="shrink-0 flex items-center">
            <Logo compact dark className="gap-2 sm:gap-3 scale-90 sm:scale-100 origin-left" />
          </Link>

          <nav
            ref={navRef}
            className="relative hidden shrink-0 items-center gap-0.5 lg:flex xl:gap-1"
            onMouseLeave={hidePill}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) hidePill();
            }}
          >
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute top-1/2 h-8 -translate-y-1/2 rounded-full bg-slate-800/80 border border-slate-700/80 motion-reduce:transition-none",
                pill.snap
                  ? "transition-opacity duration-200"
                  : "transition-[left,width,opacity] duration-300 ease-out",
                pill.visible ? "opacity-100" : "opacity-0",
              )}
              style={{ left: pill.left, width: pill.width }}
            />

            {navItems.map((item) => {
              const isActive = isItemActive(item, pathname);

              if (item.children?.length) {
                const isServicesMenu = item.href === "/services";

                return (
                  <div
                    key={item.label}
                    className="group relative shrink-0"
                    onMouseEnter={(event) => movePillTo(event.currentTarget)}
                    onFocus={(event) => movePillTo(event.currentTarget)}
                  >
                    <button
                      type="button"
                      onDoubleClick={(e) => {
                        e.preventDefault();
                        if (isServicesMenu) router.push("/services");
                      }}
                      title={isServicesMenu ? "Double-click to open dedicated Services page" : undefined}
                      className={cn(
                        "relative z-10 inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-medium text-slate-300 transition-colors duration-300 hover:text-white xl:px-3 xl:text-sm",
                        isActive && "border border-cyan-500/40 bg-cyan-950/60 text-cyan-300 shadow-sm hover:bg-cyan-900/60 hover:text-cyan-200",
                      )}
                      aria-haspopup="menu"
                      aria-expanded={isActive}
                    >
                      <span>{isServicesMenu ? t("nav.services") : t("nav.projects")}</span>
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180",
                          isActive ? "text-cyan-300" : "text-slate-400 group-hover:text-white",
                        )}
                      />
                    </button>
                    <div className="invisible absolute left-0 top-full z-[9999] isolate w-[min(460px,94vw)] translate-y-2 pt-3 opacity-0 transition-all duration-200 motion-reduce:transition-none group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                      <div className="liquid-glass-menu relative isolate z-[9999] rounded-2xl p-3.5 text-white">
                        
                        {isServicesMenu && (
                          <div className="mb-2.5 flex items-center justify-between rounded-xl border border-slate-800 bg-[#0a1638] px-3.5 py-2">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                              All Services ({item.children.length})
                            </span>
                            <Link
                              href="/services"
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-300 transition-colors hover:text-cyan-300"
                            >
                              <span>Open Services Page</span>
                              <ChevronRight className="h-3 w-3" />
                            </Link>
                          </div>
                        )}
                        <div className="max-h-[min(460px,65vh)] space-y-2 overflow-y-auto pr-1.5 scrollbar-thin overscroll-contain">
                          {item.children.map((child) => {
                            const title = isServicesMenu
                              ? translatedServices?.[child.index]?.title ?? child.label
                              : t(projectTranslationKeys[child.href] ?? "nav.projects");
                            const description = isServicesMenu
                              ? translatedServices?.[child.index]?.summary ?? child.description
                              : t(`${projectTranslationKeys[child.href]}Description`);

                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={cn(
                                  "group/item relative flex items-start gap-3 rounded-xl border border-slate-800/80 bg-[#0a1638]/70 px-3.5 py-2.5 text-white shadow-sm transition-all duration-200 hover:border-cyan-500/50 hover:bg-cyan-950/40 hover:shadow-sm",
                                )}
                              >
                                {isServicesMenu
                                  ? <ServiceIconBadge icon={child.icon} />
                                  : <ProjectIconBadge href={child.href} />}
                                <span className="block min-w-0 flex-1">
                                  <span className="block text-sm font-bold text-white group-hover/item:text-cyan-300">
                                    {title}
                                  </span>
                                  <span className="mt-0.5 block truncate text-xs leading-5 text-slate-400 group-hover/item:text-slate-200">
                                    {description}
                                  </span>
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={(event) => movePillTo(event.currentTarget)}
                  onFocus={(event) => movePillTo(event.currentTarget)}
                  className={cn(
                    "relative z-10 inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-medium text-slate-300 transition-colors duration-300 hover:text-white xl:px-3 xl:text-sm",
                    isActive && "border border-cyan-500/40 bg-cyan-950/60 text-cyan-300 shadow-sm hover:bg-cyan-900/60 hover:text-cyan-200",
                  )}
                >
                  {t(navTranslationKeys[item.href] ?? "nav.contact") || item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5 xl:gap-2">
            <SiteSearch />

            <div className="hidden items-center gap-2 lg:flex">
              <Button asChild className="group h-9 shrink-0 whitespace-nowrap bg-blue-600 hover:bg-blue-500 px-3.5 text-xs font-bold text-white shadow-md shadow-blue-500/30 xl:h-10 xl:px-4 xl:text-sm">
                <Link href="/contact">
                  {t("nav.bookConsultation")}
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>

            <div className="shrink-0">
              <LanguageSwitcher />
            </div>

            <button
              type="button"
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-slate-800 bg-[#0a1638] text-slate-200 shadow-sm transition-colors hover:border-cyan-500/40 hover:text-white lg:hidden"
              onClick={() => setIsOpen((current) => !current)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-7 bottom-0 h-[2px] overflow-hidden rounded-full transition-opacity duration-300 motion-reduce:transition-none",
              scrolled ? "opacity-100" : "opacity-0",
            )}
          >
            <div className="h-full w-full bg-gradient-to-r from-brand-blue/60 via-brand-cyan/70 to-brand-blue/60" />
          </div>
        </div>

        {isOpen ? (
          <div className="liquid-glass-menu pointer-events-auto mt-2 max-h-[82vh] overflow-y-auto rounded-3xl p-3.5 text-white sm:p-5 lg:hidden">
            <nav className="flex flex-col gap-1.5">
              {navItems.map((item) => {
                const isActive = isItemActive(item, pathname);

                if (item.children?.length) {
                  const isServicesMenu = item.href === "/services";
                  const isExpanded = expandedNavItem === item.label;

                  return (
                    <div key={item.label}>
                      <button
                        type="button"
                        onDoubleClick={(e) => {
                          e.preventDefault();
                          if (item.href) {
                            router.push(item.href);
                            setIsOpen(false);
                          }
                        }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-semibold text-slate-200 transition-all duration-300 hover:bg-[#0a1638] hover:text-white",
                          isActive && "border border-cyan-500/40 bg-cyan-950/60 text-cyan-300",
                        )}
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedNavItem(isExpanded ? null : item.label)}
                      >
                        <span>{isServicesMenu ? t("nav.services") : t("nav.projects")}</span>
                        <ChevronDown className={cn("h-4 w-4 shrink-0 transition-transform duration-300", isExpanded && "rotate-180 text-cyan-300")} />
                      </button>
                      <div className={cn(
                        "mt-2 grid max-h-[42vh] gap-2 overflow-y-auto pl-2 pr-1 scrollbar-thin",
                        !isExpanded && "hidden",
                      )}>
                        {item.href && (
                          <Link
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            className="flex items-center justify-between rounded-xl border border-cyan-500/40 bg-cyan-950/60 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-cyan-300"
                          >
                            <span>Open All {isServicesMenu ? "Services" : "Portfolio & Case Studies"}</span>
                            <ChevronRight className="h-4 w-4" />
                          </Link>
                        )}
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setIsOpen(false)}
                            className="group/item flex items-start gap-3 rounded-2xl border border-slate-800 bg-[#0a1638] px-3.5 py-2.5 text-white transition-colors duration-200 hover:border-cyan-500/40 hover:bg-cyan-950/40"
                          >
                            {isServicesMenu
                              ? <ServiceIconBadge icon={child.icon} />
                              : <ProjectIconBadge href={child.href} />}
                            <span className="block min-w-0 flex-1">
                              <span className="block text-sm font-semibold text-white group-hover/item:text-cyan-300">
                                {isServicesMenu
                                  ? translatedServices?.[child.index]?.title ?? child.label
                                  : t(projectTranslationKeys[child.href] ?? "nav.projects")}
                              </span>
                              <span className="mt-0.5 line-clamp-2 text-xs leading-5 text-slate-400">
                                {isServicesMenu
                                  ? translatedServices?.[child.index]?.summary ?? child.description
                                  : t(`${projectTranslationKeys[child.href]}Description`)}
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-slate-200 transition-all duration-300 hover:bg-[#0a1638] hover:text-white",
                      isActive && "border border-cyan-500/40 bg-cyan-950/60 text-cyan-300",
                    )}
                  >
                    <span>{t(navTranslationKeys[item.href] ?? "nav.contact") || item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              <Button asChild variant="outline" className="w-full border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 hover:text-white">
                <Link href="/services" onClick={() => setIsOpen(false)}>{t("nav.viewServices")}</Link>
              </Button>
              <Button asChild className="w-full bg-blue-600 font-bold text-white shadow-soft hover:bg-blue-500">
                <Link href="/contact" onClick={() => setIsOpen(false)}>{t("nav.bookConsultation")}</Link>
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </header>
    </>
  );
}
