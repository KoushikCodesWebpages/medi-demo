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
    value: 2013,
    label: "FRACP Fellowship",
    sublabel: "Royal Australasian College of Physicians",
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
      // Ease out cubic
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
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-8 relative z-10"
    >
      <dl className="grid grid-cols-1 gap-4 rounded-3xl border border-border-subtle bg-surface p-5 shadow-md sm:grid-cols-2 lg:grid-cols-4 sm:p-6">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="lively-card flex items-start gap-3.5 rounded-2xl border border-border-subtle/70 bg-background/75 p-4"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-sage text-brand-teal">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <dd className="font-serif text-2xl font-bold tracking-tight text-brand-teal-dark sm:text-3xl">
                  <AnimatedNumber
                    target={stat.value}
                    suffix={stat.suffix}
                    active={inView}
                  />
                </dd>
                <dt className="text-sm font-semibold text-foreground">
                  {stat.label}
                </dt>
                <p className="mt-0.5 text-xs text-foreground/70">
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
