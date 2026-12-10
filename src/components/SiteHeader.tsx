"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Phone,
  Mail,
  Menu,
  X,
  Copy,
  Check,
  FileText,
  Globe,
  CalendarCheck,
} from "lucide-react";
import { LungLogo } from "./LungLogo";
import { PRACTICE_INFO } from "@/data/practiceData";

const NAV_LINKS = [
  { label: "About & Team", href: "#about", sectionId: "about" },
  { label: "Clinical Areas", href: "#services", sectionId: "services" },
  { label: "Procedures & Tests", href: "#procedures", sectionId: "procedures" },
  { label: "Clinic Locations", href: "#locations", sectionId: "locations" },
  { label: "Referrals & Contact", href: "#contact", sectionId: "contact" },
] as const;

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copiedEdi, setCopiedEdi] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  // Passive scroll elevation + fallback progress bar for browsers without CSS scroll-driven animations
  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
      if (!supportsScrollTimeline && !prefersReducedMotion && progressRef.current) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(1, window.scrollY / docHeight) : 0;
        progressRef.current.style.setProperty("--scroll-progress", String(pct));
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section highlight spy via IntersectionObserver
  useEffect(() => {
    const elements = NAV_LINKS.map((item) =>
      document.getElementById(item.sectionId)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopyEdi = async () => {
    try {
      await navigator.clipboard.writeText(PRACTICE_INFO.healthlinkEdi);
      setCopiedEdi(true);
      setTimeout(() => setCopiedEdi(false), 2500);
    } catch {
      // Clipboard API blocked fallback
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-shadow duration-300 ${
        isScrolled
          ? "border-brand-teal/20 bg-surface/95 shadow-md backdrop-blur-lg"
          : "border-border-subtle bg-surface/92 backdrop-blur-md"
      }`}
    >
      {/* Skip to main content link — visible on keyboard focus */}
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-[60] rounded-lg bg-brand-teal-dark px-4 py-2.5 text-sm font-semibold text-white shadow-lg"
      >
        Skip to main content
      </a>

      {/* Top Clinical Utility Bar */}
      <div className="bg-brand-teal-dark text-white/95 text-xs sm:text-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={`tel:${PRACTICE_INFO.phoneRaw}`}
              className="inline-flex items-center gap-1.5 font-medium hover:text-brand-rose transition-colors py-0.5"
            >
              <Phone className="h-3.5 w-3.5 text-brand-rose" aria-hidden="true" />
              <span>{PRACTICE_INFO.phoneDisplay}</span>
            </a>
            <span className="hidden md:inline text-white/40" aria-hidden="true">
              |
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-white/85">
              <FileText className="h-3.5 w-3.5 text-brand-rose" aria-hidden="true" />
              <span>Fax {PRACTICE_INFO.faxDisplay}</span>
            </span>
            <span className="hidden lg:inline text-white/40" aria-hidden="true">
              |
            </span>
            <a
              href={`mailto:${PRACTICE_INFO.email}`}
              className="hidden lg:inline-flex items-center gap-1.5 hover:text-brand-rose transition-colors py-0.5"
            >
              <Mail className="h-3.5 w-3.5 text-brand-rose" aria-hidden="true" />
              <span>{PRACTICE_INFO.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-x-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-white/85">
              <Globe className="h-3.5 w-3.5 text-brand-rose" aria-hidden="true" />
              <span>
                English &amp; <span lang="ta">தமிழ்</span> (Tamil)
              </span>
            </span>
            <button
              type="button"
              onClick={handleCopyEdi}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-0.5 text-[11px] sm:text-xs font-medium text-white hover:bg-white/22 transition-colors cursor-pointer"
              aria-label={`Copy Healthlink EDI code ${PRACTICE_INFO.healthlinkEdi}`}
            >
              <span>
                EDI:{" "}
                <code className="font-mono font-semibold text-brand-rose">
                  {PRACTICE_INFO.healthlinkEdi}
                </code>
              </span>
              {copiedEdi ? (
                <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
              ) : (
                <Copy className="h-3 w-3 text-white/80" aria-hidden="true" />
              )}
            </button>
            <span className="visually-hidden" aria-live="polite">
              {copiedEdi
                ? `Copied Healthlink EDI ${PRACTICE_INFO.healthlinkEdi} to clipboard`
                : ""}
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 transition-[padding] duration-200 ${
          isScrolled ? "py-2.5" : "py-3 sm:py-3.5"
        }`}
      >
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3 rounded-lg py-0.5"
        >
          <LungLogo
            className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 object-contain transition-transform duration-300 group-hover:scale-108"
            priority
          />
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-serif text-base sm:text-xl font-semibold tracking-tight text-foreground leading-tight">
              {PRACTICE_INFO.formalName}
            </span>
            <span className="truncate text-[11px] sm:text-xs font-medium text-brand-teal tracking-wide">
              MBBS, FRACP &middot; {PRACTICE_INFO.groupName}
            </span>
          </div>
        </a>

        {/* Primary Navigation Landmark */}
        <nav aria-label="Primary" className="flex shrink-0 items-center gap-2">
          <ul className="hidden xl:flex items-center gap-1" role="list">
            {NAV_LINKS.map((item) => {
              const isCurrent = activeSection === item.sectionId;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isCurrent ? "location" : undefined}
                    className={`inline-flex min-h-10 items-center rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                      isCurrent
                        ? "bg-surface-sage font-semibold text-brand-teal-dark ring-1 ring-brand-teal/25"
                        : "text-foreground/85 hover:bg-surface-sage hover:text-brand-teal-dark"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#contact"
            className="lively-btn hidden sm:inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-teal-dark"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book / Refer</span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            className="inline-flex xl:hidden min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-3 py-2 text-sm font-medium text-foreground hover:bg-surface-sage transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>
        </nav>
      </div>

      {/* Scroll-Driven Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-transparent overflow-hidden"
      >
        <div
          ref={progressRef}
          className="scroll-progress-bar h-full w-full bg-gradient-to-r from-brand-teal via-brand-teal-dark to-brand-rose"
        />
      </div>

      {/* Collapsible Mobile/Tablet Navigation Panel (scroll-safe on short screens) */}
      <div
        id="mobile-nav-panel"
        hidden={!mobileOpen}
        className="xl:hidden max-h-[calc(100dvh-7.5rem)] overflow-y-auto border-t border-border-subtle bg-surface px-4 pt-3 pb-5 shadow-lg sm:px-6"
      >
        <ul className="flex flex-col gap-1" role="list">
          {NAV_LINKS.map((item) => {
            const isCurrent = activeSection === item.sectionId;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isCurrent ? "location" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-12 items-center rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors ${
                    isCurrent
                      ? "bg-surface-sage font-semibold text-brand-teal-dark"
                      : "text-foreground hover:bg-surface-sage hover:text-brand-teal-dark"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mt-4 flex flex-col sm:flex-row gap-2.5 border-t border-border-subtle pt-4">
          <a
            href={`tel:${PRACTICE_INFO.phoneRaw}`}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-brand-teal px-4 py-2.5 text-sm font-semibold text-brand-teal-dark hover:bg-surface-sage transition-colors"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call {PRACTICE_INFO.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${PRACTICE_INFO.email}`}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-border-subtle bg-background px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-surface-sage transition-colors"
          >
            <Mail className="h-4 w-4 text-brand-teal" aria-hidden="true" />
            <span>Email Reception</span>
          </a>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-brand-teal px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-teal-dark transition-colors"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book / Refer</span>
          </a>
        </div>
      </div>
    </header>
  );
}
