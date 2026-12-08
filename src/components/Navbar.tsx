"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const ignoreScrollUntilRef = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace("#", ""));

    const syncFromHash = () => {
      const hashId = window.location.hash.replace("#", "");
      if (hashId && sectionIds.includes(hashId)) {
        ignoreScrollUntilRef.current = Date.now() + 750;
        setActiveSection(hashId);
      }
    };

    const updateActiveSection = () => {
      if (Date.now() < ignoreScrollUntilRef.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      const activationOffset = 180;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= activationOffset) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    let rafId = 0;
    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveSection();
      });
    };

    syncFromHash();
    if (!window.location.hash) {
      updateActiveSection();
    }

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    window.addEventListener("hashchange", syncFromHash);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    if (mobileOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLinkClick = (sectionId?: string) => {
    if (sectionId) {
      ignoreScrollUntilRef.current = Date.now() + 750;
      setActiveSection(sectionId);
    }
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        isScrolled || mobileOpen
          ? "border-b border-white/[0.08] bg-[#09090B]/90 backdrop-blur-md"
          : "border-b border-transparent bg-[#09090B]/70 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[72px] sm:px-8 lg:px-10"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={() => handleLinkClick("home")}
          className="font-[family-name:var(--font-jakarta)] text-lg font-semibold tracking-[-0.04em] text-[#F4F4F5] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-4 focus-visible:ring-offset-[#09090B]"
        >
          ARSLAN<span className="text-[#3B82F6]">.</span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => handleLinkClick(id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-4 focus-visible:ring-offset-[#09090B] ${
                    isActive
                      ? "font-medium text-[#F4F4F5]"
                      : "text-[#A1A1AA] hover:text-[#F4F4F5]"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#3B82F6] transition-transform duration-200 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={() => handleLinkClick("contact")}
            className="group hidden items-center gap-1.5 rounded-sm border border-white/15 bg-[#111114] px-4 py-2 text-sm font-medium text-[#F4F4F5] transition-all duration-200 hover:border-[#3B82F6]/70 hover:bg-[#3B82F6] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] md:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/10 bg-[#111114] text-[#F4F4F5] transition-colors hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/[0.08] bg-[#09090B] px-5 pb-8 pt-6 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-white/[0.06]">
            {NAV_LINKS.map((link, idx) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => handleLinkClick(id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between py-4 text-base transition-colors ${
                      isActive ? "font-medium text-[#F4F4F5]" : "text-[#A1A1AA] hover:text-[#F4F4F5]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                      )}
                      <span>{link.label}</span>
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-xs text-[#71717A]">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 flex flex-col gap-3 border-t border-white/[0.08] pt-6">
            <a
              href="#contact"
              onClick={() => handleLinkClick("contact")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#3B82F6] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#2563EB]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="text-center text-xs text-[#71717A]">
              {SITE_CONFIG.location} · Remote Worldwide
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
