"use client";

import React, { useState } from "react";
import {
  Activity,
  Microscope,
  Stethoscope,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { PRACTICE_INFO, type DiagnosticProcedure } from "@/data/practiceData";

type FilterOption = "All" | DiagnosticProcedure["category"];

const FILTERS: Array<{ label: string; value: FilterOption }> = [
  { label: "All Services", value: "All" },
  { label: "Interventional Procedures", value: "Interventional Procedure" },
  { label: "Diagnostic Studies", value: "Diagnostic Study" },
  { label: "Specialist Care", value: "Specialist Care" },
];

export function ProceduresShowcase() {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>("All");

  const filteredItems =
    selectedFilter === "All"
      ? PRACTICE_INFO.proceduresAndDiagnostics
      : PRACTICE_INFO.proceduresAndDiagnostics.filter(
          (item) => item.category === selectedFilter
        );

  const getCategoryIcon = (category: DiagnosticProcedure["category"]) => {
    if (category === "Interventional Procedure") return Activity;
    if (category === "Diagnostic Study") return Microscope;
    return Stethoscope;
  };

  return (
    <div className="mt-8">
      {/* Interactive Filter Pills — horizontally scrollable on narrow mobile, wrapped on sm+ */}
      <div
        role="group"
        aria-label="Filter tests and procedures by category"
        className="-mx-4 flex flex-nowrap items-center gap-2.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
      >
        {FILTERS.map((filter) => {
          const isActive = selectedFilter === filter.value;
          const count =
            filter.value === "All"
              ? PRACTICE_INFO.proceduresAndDiagnostics.length
              : PRACTICE_INFO.proceduresAndDiagnostics.filter(
                  (p) => p.category === filter.value
                ).length;

          return (
            <button
              key={filter.value}
              type="button"
              onClick={() => setSelectedFilter(filter.value)}
              aria-pressed={isActive}
              className={`lively-btn inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold cursor-pointer ${
                isActive
                  ? "border-brand-teal bg-brand-teal text-white shadow-sm"
                  : "border-border-subtle bg-surface text-foreground/80 hover:border-brand-teal/50 hover:bg-surface-sage"
              }`}
            >
              <span>{filter.label}</span>
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-bold ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-surface-sage text-brand-teal-dark"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated Cards Grid */}
      <div className="mt-6 sm:mt-7 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => {
          const CategoryIcon = getCategoryIcon(item.category);
          return (
            <article
              key={item.title}
              className="lively-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6 shadow-2xs"
            >
              {/* Subtle animated top accent bar on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-teal to-brand-rose transition-transform duration-300 group-hover:scale-x-100"
              />

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-sage px-3 py-1 text-xs font-semibold text-brand-teal-dark">
                    <Sparkles className="h-3 w-3 text-brand-teal" aria-hidden="true" />
                    <span>{item.category}</span>
                  </span>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-background border border-border-subtle text-brand-teal transition-colors duration-200 group-hover:bg-brand-teal group-hover:text-white">
                    <CategoryIcon className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="mt-4 font-serif text-lg font-semibold text-foreground transition-colors group-hover:text-brand-teal-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-border-subtle/70 flex items-center justify-between">
                <a
                  href="#contact"
                  className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-brand-teal-dark group-hover:text-brand-teal"
                >
                  <span>Enquire about {item.title.split(" (")[0]}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
