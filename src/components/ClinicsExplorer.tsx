"use client";

import React, { useState, useRef } from "react";
import {
  MapPin,
  ExternalLink,
  Copy,
  Check,
  Navigation,
  CalendarCheck,
} from "lucide-react";
import { PRACTICE_INFO } from "@/data/practiceData";

export function ClinicsExplorer() {
  const [activeClinicId, setActiveClinicId] = useState<string>(
    PRACTICE_INFO.clinics[0].id
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const mapCardRef = useRef<HTMLDivElement>(null);

  const activeClinic =
    PRACTICE_INFO.clinics.find((c) => c.id === activeClinicId) ??
    PRACTICE_INFO.clinics[0];

  const handleSelectClinic = (id: string, scrollIntoViewOnMobile = false) => {
    setActiveClinicId(id);
    if (
      scrollIntoViewOnMobile &&
      typeof window !== "undefined" &&
      window.innerWidth < 1024
    ) {
      mapCardRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  };

  const handleCopyAddress = async (id: string, fullAddress: string) => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2400);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const embedMapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    activeClinic.fullAddress
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Interactive Clinic Selection Cards */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        {PRACTICE_INFO.clinics.map((clinic) => {
          const isSelected = clinic.id === activeClinic.id;
          const isCopied = copiedId === clinic.id;

          return (
            <article
              key={clinic.id}
              className={`lively-card rounded-2xl border p-5 transition-all ${
                isSelected
                  ? "border-brand-teal bg-surface shadow-md ring-2 ring-brand-teal/20"
                  : "border-border-subtle bg-surface/90 hover:bg-surface"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span
                    className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold ${
                      isSelected
                        ? "bg-brand-teal text-white"
                        : "bg-surface-sage text-brand-teal-dark"
                    }`}
                  >
                    {clinic.regionTag}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-foreground">
                    {clinic.suburb} Clinic
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectClinic(clinic.id, true)}
                  aria-pressed={isSelected}
                  className={`lively-btn inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    isSelected
                      ? "bg-surface-sage text-brand-teal-dark"
                      : "border border-border-subtle bg-background text-foreground/80 hover:border-brand-teal/50"
                  }`}
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isSelected ? "Showing" : "Preview Map"}</span>
                </button>
              </div>

              <address className="mt-2.5 not-italic text-sm leading-relaxed text-foreground/80">
                <strong className="block font-semibold text-foreground">
                  {clinic.facility}
                </strong>
                <span>
                  {clinic.streetAddress}, {clinic.suburb} {clinic.postcode}
                </span>
              </address>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border-subtle/70 pt-3.5">
                <a
                  href={clinic.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-brand-teal-dark hover:text-brand-teal underline underline-offset-4"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() =>
                    handleCopyAddress(clinic.id, clinic.fullAddress)
                  }
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-foreground/75 hover:bg-surface-sage hover:text-brand-teal-dark transition-colors cursor-pointer"
                  aria-label={`Copy ${clinic.suburb} clinic address`}
                >
                  {isCopied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-brand-teal"
                        aria-hidden="true"
                      />
                      <span className="text-brand-teal-dark font-semibold">
                        Copied
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy address</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Right: Interactive Live Map Preview Card */}
      <div
        ref={mapCardRef}
        className="lg:col-span-7 flex flex-col rounded-3xl border border-border-subtle bg-surface overflow-hidden shadow-sm scroll-mt-28"
      >
        {/* Quick Suburb Switcher Tabs for Mobile/Tablet */}
        <div
          role="group"
          aria-label="Quick map clinic selector"
          className="flex lg:hidden border-b border-border-subtle bg-background/70 p-2 gap-1.5 overflow-x-auto"
        >
          {PRACTICE_INFO.clinics.map((clinic) => {
            const active = clinic.id === activeClinic.id;
            return (
              <button
                key={clinic.id}
                type="button"
                onClick={() => handleSelectClinic(clinic.id, false)}
                aria-pressed={active}
                className={`min-h-10 flex-1 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-brand-teal text-white shadow-2xs"
                    : "bg-surface text-foreground/80 border border-border-subtle"
                }`}
              >
                {clinic.suburb}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-background/80 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-teal text-white">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-brand-teal">
                Interactive Location Preview
              </p>
              <h3 className="truncate font-serif text-base sm:text-lg font-semibold text-foreground">
                {activeClinic.suburb} &mdash; {activeClinic.facility}
              </h3>
            </div>
          </div>

          <a
            href="#contact"
            className="lively-btn inline-flex min-h-10 w-full sm:w-auto items-center justify-center gap-1.5 rounded-full bg-brand-teal px-4 py-2 text-xs font-semibold text-white hover:bg-brand-teal-dark"
          >
            <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book at {activeClinic.suburb}</span>
          </a>
        </div>

        <div className="relative flex-1 min-h-[280px] sm:min-h-[380px] lg:min-h-[420px] bg-surface-sage/50">
          <iframe
            key={activeClinic.id}
            title={`Map showing ${activeClinic.suburb} consulting clinic at ${activeClinic.fullAddress}`}
            src={embedMapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full min-h-[280px] sm:min-h-[380px] lg:min-h-[420px] border-0"
          />
        </div>
      </div>
    </div>
  );
}
