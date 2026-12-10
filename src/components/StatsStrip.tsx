"use client";

import React, { useEffect, useRef, useState } from "react";
import { Award, Building2, Languages, Stethoscope } from "lucide-react";

interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
}

const STATS: StatItem[] = [
  {
    value: 2,
    label: "Hospital Affiliations",
    sublabel: "Joondalup Health Campus & Ramsay Private",
    icon: Award,
  },
  {
    value: 3,
    label: "Perth Metro Clinics",
    sublabel: "Joondalup, Marangaroo & Canning Vale",
    icon: Building2,
  },
  {
    value: 6,
    suffix: "+",
    label: "Diagnostic & Procedural Areas",
    sublabel: "EBUS, Bronchoscopy, Pleural, Sleep & LFTs",
    icon: Stethoscope,
  },
  {
    value: 2,
    label: "Consultation Languages",
    sublabel: "Fluent in English & Tamil (தமிழ்)",
    icon: Languages,
  },
];

function AnimatedNumber({
  target,
  suffix = "",
  active,
}: {
  target: number;
  suffix?: string;
  active: boolean;
}) {
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const startValue = target > 1000 ? 2000 : 0;
    const duration = 950;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = Math.round(startValue + (target - startValue) * eased);
      setDisplay(current);
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export function StatsStrip() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 relative z-10"
    >
      <dl className="grid grid-cols-2 gap-3 rounded-2xl sm:rounded-3xl border border-border-subtle bg-surface p-3.5 shadow-md sm:gap-4 sm:p-6 lg:grid-cols-4">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="lively-card flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3.5 rounded-xl sm:rounded-2xl border border-border-subtle/70 bg-background/75 p-3 sm:p-4"
            >
              <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-surface-sage text-brand-teal">
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <dd className="font-serif text-xl sm:text-3xl font-bold tracking-tight text-brand-teal-dark">
                  <AnimatedNumber
                    target={stat.value}
                    suffix={stat.suffix}
                    active={inView}
                  />
                </dd>
                <dt className="text-xs sm:text-sm font-semibold text-foreground leading-snug">
                  {stat.label}
                </dt>
                <p className="mt-0.5 text-[11px] sm:text-xs text-foreground/70 leading-snug">
                  {stat.sublabel}
                </p>
              </div>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
