import React from "react";
import { Phone, CalendarCheck, MapPin } from "lucide-react";
import { PRACTICE_INFO } from "@/data/practiceData";

/**
 * Sticky bottom quick-action bar for mobile viewports (< sm).
 * Provides one-thumb access to Call Reception, Clinics, and Book/Refer.
 */
export function MobileQuickBar() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border-subtle bg-surface/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-6px_rgba(28,42,39,0.12)] backdrop-blur-lg sm:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={`tel:${PRACTICE_INFO.phoneRaw}`}
          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-brand-teal/30 bg-surface-sage px-2.5 py-2 text-xs font-semibold text-brand-teal-dark active:scale-98"
        >
          <Phone className="h-3.5 w-3.5 text-brand-teal" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href="#locations"
          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-background px-2.5 py-2 text-xs font-semibold text-foreground active:scale-98"
        >
          <MapPin className="h-3.5 w-3.5 text-brand-teal" aria-hidden="true" />
          <span>Clinics</span>
        </a>

        <a
          href="#contact"
          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-brand-teal px-2.5 py-2 text-xs font-semibold text-white shadow-2xs active:scale-98"
        >
          <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Book / Refer</span>
        </a>
      </div>
    </div>
  );
}
