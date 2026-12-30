"use client";

import { useEffect, useState, type RefObject } from "react";

type ScrollSequenceOptions = {
  trackRef: RefObject<HTMLElement | null>;
  panelRef: RefObject<HTMLElement | null>;
  steps: number;
  onProgress?: (position: number, reducedMotion: boolean) => void;
};

/** Maps a sticky panel's scrollable track to a reversible sequence of states. */
export function useScrollSequence({
  trackRef,
  panelRef,
  steps,
  onProgress,
}: ScrollSequenceOptions) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const panel = panelRef.current;
    if (!track || !panel) return;

    let animationFrame: number | null = null;
    let previousPosition = -1;
    let previousStep = -1;
    let previousPreference = false;
    const motionPreference = onProgress
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : undefined;

    function update() {
      animationFrame = null;
      if (!track || !panel) return;

      const distance = track.offsetHeight - panel.offsetHeight;
      const progress = distance > 0 ? -track.getBoundingClientRect().top / distance : 0;
      const position = Math.min(1, Math.max(0, progress)) * steps;
      const reducedMotion = motionPreference?.matches ?? false;
      if (position === previousPosition && reducedMotion === previousPreference) return;

      previousPosition = position;
      previousPreference = reducedMotion;
      onProgress?.(position, reducedMotion);
      const nextStep = Math.min(steps - 1, Math.floor(position));
      if (nextStep !== previousStep) {
        previousStep = nextStep;
        setStep(nextStep);
      }
    }

    function scheduleUpdate() {
      if (animationFrame === null) animationFrame = window.requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(track);
    observer.observe(panel);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    motionPreference?.addEventListener("change", scheduleUpdate);
    scheduleUpdate();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      motionPreference?.removeEventListener("change", scheduleUpdate);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
    };
  }, [trackRef, panelRef, steps, onProgress]);

  return step;
}
