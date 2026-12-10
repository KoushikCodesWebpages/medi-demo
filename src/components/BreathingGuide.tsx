"use client";

import React, { useEffect, useState } from "react";
import { Play, Pause, Wind } from "lucide-react";

type BreathPhase = "Ready" | "Inhale" | "Hold" | "Exhale";

const PHASES: Array<{ phase: Exclude<BreathPhase, "Ready">; seconds: number; instruction: string }> = [
  { phase: "Inhale", seconds: 4, instruction: "Breathe in gently through your nose…" },
  { phase: "Hold", seconds: 4, instruction: "Hold softly and relax your shoulders…" },
  { phase: "Exhale", seconds: 6, instruction: "Exhale slowly and evenly…" },
];

/**
 * Opt-in interactive 4-4-6 paced calm breathing exercise ("Breathe Easy, Sleep Well").
 * User-initiated with an explicit Play / Pause button per WCAG 2.2.2 (no unsolicited looping motion).
 */
export function BreathingGuide() {
  const [isRunning, setIsRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(PHASES[0].seconds);

  useEffect(() => {
    if (!isRunning) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setPhaseIdx((currentIdx) => {
          const nextIdx = (currentIdx + 1) % PHASES.length;
          setSecondsLeft(PHASES[nextIdx].seconds);
          return nextIdx;
        });
        return 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isRunning]);

  const activePhase: BreathPhase = isRunning ? PHASES[phaseIdx].phase : "Ready";
  const instruction = isRunning
    ? PHASES[phaseIdx].instruction
    : "Take a 14-second guided respiratory cadence (4s inhale · 4s hold · 6s exhale).";

  const toggleRunning = () => {
    if (isRunning) {
      setIsRunning(false);
    } else {
      setPhaseIdx(0);
      setSecondsLeft(PHASES[0].seconds);
      setIsRunning(true);
    }
  };

  // Compositor-only scale based on breath phase
  const circleScale =
    activePhase === "Inhale" || activePhase === "Hold"
      ? "scale-110"
      : activePhase === "Exhale"
      ? "scale-90"
      : "scale-100";

  const transitionDuration =
    activePhase === "Inhale"
      ? "duration-[4000ms]"
      : activePhase === "Exhale"
      ? "duration-[6000ms]"
      : "duration-500";

  return (
    <div className="lively-card rounded-2xl border border-brand-teal/25 bg-gradient-to-br from-surface-sage via-surface to-brand-rose/15 p-5 sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          {/* Animated Dual-Ring Breathing Orb */}
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
            <div
              aria-hidden="true"
              className={`absolute inset-0 rounded-full bg-brand-teal/18 transition-transform ease-in-out ${transitionDuration} ${circleScale}`}
            />
            <div
              aria-hidden="true"
              className={`relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand-teal bg-surface text-brand-teal-dark shadow-2xs transition-transform ease-in-out ${transitionDuration} ${circleScale}`}
            >
              {isRunning ? (
                <span className="font-mono text-sm font-bold">{secondsLeft}s</span>
              ) : (
                <Wind className="h-5 w-5 text-brand-teal" />
              )}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-teal">
                Breathe Easy, Sleep Well
              </span>
              {isRunning && (
                <span className="inline-flex items-center rounded-full bg-brand-teal px-2 py-0.5 text-[11px] font-semibold text-white">
                  {activePhase}
                </span>
              )}
            </div>
            <h3 className="mt-0.5 text-base font-semibold text-foreground">
              Interactive Calm Breathing Exercise
            </h3>
            <p className="mt-0.5 text-xs sm:text-sm text-foreground/75">
              {instruction}
            </p>
          </div>
        </div>

        {/* Note per Modern Web Guidance motion guide: label toggles between Start and Pause, so omit aria-pressed */}
        <button
          type="button"
          onClick={toggleRunning}
          className="lively-btn inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white shadow-2xs hover:bg-brand-teal-dark cursor-pointer"
        >
          {isRunning ? (
            <>
              <Pause className="h-4 w-4" aria-hidden="true" />
              <span>Pause Guide</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>Start Breathing Guide</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
