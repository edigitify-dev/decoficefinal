"use client";

import { useEffect, type RefObject } from "react";

function clampProgress(value: number) {
  return Math.min(1, Math.max(0, value));
}

function easeInOut(value: number) {
  const progress = clampProgress(value);
  return progress * progress * (3 - 2 * progress);
}

export function usePinnedParallax(
  trackRef: RefObject<HTMLElement | null>,
  panelRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const track = trackRef.current;
    const panel = panelRef.current;
    if (!track || !panel) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame: number | null = null;
    let scrollDistance = 0;
    let progress = 0;
    let previousFrameTime: number | null = null;

    const readProgress = () => clampProgress(-track.getBoundingClientRect().top / scrollDistance);

    const render = () => {
      panel.style.setProperty("--parallax-copy-progress", String(easeInOut(progress / 0.54)));
      panel.style.setProperty("--parallax-pan-progress", String(easeInOut(progress / 0.6)));
      const pushIn = clampProgress((progress - 0.6) / 0.4);
      panel.style.setProperty("--parallax-zoom-progress", String(pushIn ** 2));
    };

    const updatePosition = (now: number) => {
      animationFrame = null;
      const target = readProgress();
      if (target === progress) {
        previousFrameTime = null;
        return;
      }
      const elapsed = previousFrameTime === null ? 16 : Math.min(now - previousFrameTime, 50);
      progress += (target - progress) * (1 - Math.exp(-elapsed / 70));
      if (Math.abs(target - progress) < 0.001) {
        progress = target;
        previousFrameTime = null;
      } else {
        previousFrameTime = now;
        scheduleUpdate();
      }
      render();
    };

    function scheduleUpdate() {
      if (scrollDistance > 0 && animationFrame === null) {
        animationFrame = window.requestAnimationFrame(updatePosition);
      }
    }

    const measurePanel = () => {
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
      animationFrame = null;
      previousFrameTime = null;

      // Let longer content scroll normally when it cannot fit in a pinned frame.
      const canPin = !motionPreference.matches && panel.offsetHeight <= window.innerHeight + 1;
      track.toggleAttribute("data-parallax", canPin);
      scrollDistance = track.offsetHeight - panel.offsetHeight;
      progress = scrollDistance > 0 ? readProgress() : 0;
      render();
    };

    const observer = new ResizeObserver(measurePanel);
    observer.observe(panel);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", measurePanel, { passive: true });
    motionPreference.addEventListener("change", measurePanel);
    measurePanel();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", measurePanel);
      motionPreference.removeEventListener("change", measurePanel);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
      track.removeAttribute("data-parallax");
      panel.style.removeProperty("--parallax-copy-progress");
      panel.style.removeProperty("--parallax-pan-progress");
      panel.style.removeProperty("--parallax-zoom-progress");
    };
  }, [trackRef, panelRef]);
}
