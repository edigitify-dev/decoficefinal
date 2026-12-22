"use client";

import { useEffect, useState, type RefObject } from "react";

type ScrollSequenceOptions = {
  trackRef: RefObject<HTMLElement | null>;
  panelRef: RefObject<HTMLElement | null>;
  steps: number;
};

/** Maps a sticky panel's scrollable track to a reversible sequence of states. */
export function useScrollSequence({ trackRef, panelRef, steps }: ScrollSequenceOptions) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const panel = panelRef.current;
    if (!track || !panel) return;

    let animationFrame: number | null = null;

    function update() {
      animationFrame = null;
      if (!track || !panel) return;

      const distance = track.offsetHeight - panel.offsetHeight;
      const progress = distance > 0 ? -track.getBoundingClientRect().top / distance : 0;
      const boundedProgress = Math.min(1, Math.max(0, progress));
      const nextStep = Math.min(steps - 1, Math.floor(boundedProgress * steps));

      setStep((current) => (current === nextStep ? current : nextStep));
    }

    function scheduleUpdate() {
      if (animationFrame === null) animationFrame = window.requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(track);
    observer.observe(panel);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    scheduleUpdate();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
    };
  }, [trackRef, panelRef, steps]);

  return step;
}
