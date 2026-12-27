"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function HeroParallax({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const hero = heroRef.current;
    if (!track || !hero) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame: number | null = null;
    let trackTop = 0;
    let heroHeight = 0;
    let viewportHeight = 0;
    let previousScroll = -1;

    function updatePosition() {
      animationFrame = null;
      if (!track || !hero) return;

      if (motionPreference.matches) {
        previousScroll = -1;
        hero.style.removeProperty("--hero-sticky-top");
        hero.style.removeProperty("--hero-background-offset");
        hero.style.removeProperty("--hero-background-scale");
        hero.style.removeProperty("--hero-reveal-inset");
        hero.style.removeProperty("--hero-content-offset");
        return;
      }

      hero.style.setProperty("--hero-sticky-top", `${Math.min(0, viewportHeight - heroHeight)}px`);

      const scrollOffset = Math.max(0, window.scrollY - trackTop);
      if (scrollOffset === previousScroll) return;
      previousScroll = scrollOffset;

      const stickyStart = Math.max(0, heroHeight - viewportHeight);
      const preDistance = Math.min(scrollOffset, stickyStart);
      const preProgress = stickyStart > 0 ? preDistance / stickyStart : 1;

      const stickyElapsed = Math.max(0, scrollOffset - stickyStart);
      const zoomDistance = Math.max(1, viewportHeight * 0.45);
      const zoomProgress = Math.min(1, stickyElapsed / zoomDistance);

      const backgroundOffset = Math.min(preDistance * 0.12, 96);
      const backgroundScale = 1.02 + preProgress * 0.02 + zoomProgress * 0.085;
      const revealInset = 14 * (1 - preProgress);
      const contentOffset = Math.max(-420, -scrollOffset * 0.38);

      hero.style.setProperty("--hero-background-offset", `${backgroundOffset}px`);
      hero.style.setProperty("--hero-background-scale", `${backgroundScale}`);
      hero.style.setProperty("--hero-reveal-inset", `${revealInset}%`);
      hero.style.setProperty("--hero-content-offset", `${contentOffset}px`);
    }

    function scheduleUpdate() {
      if (animationFrame === null) animationFrame = window.requestAnimationFrame(updatePosition);
    }

    function measureHero() {
      if (!track || !hero) return;
      const bounds = track.getBoundingClientRect();
      trackTop = bounds.top + window.scrollY;
      heroHeight = hero.offsetHeight;
      viewportHeight = window.innerHeight;
      previousScroll = -1;
      scheduleUpdate();
    }

    const observer = new ResizeObserver(measureHero);
    observer.observe(track);
    observer.observe(hero);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", measureHero, { passive: true });
    motionPreference.addEventListener("change", scheduleUpdate);
    measureHero();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", measureHero);
      motionPreference.removeEventListener("change", scheduleUpdate);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
      hero.style.removeProperty("--hero-sticky-top");
      hero.style.removeProperty("--hero-background-offset");
      hero.style.removeProperty("--hero-background-scale");
      hero.style.removeProperty("--hero-reveal-inset");
      hero.style.removeProperty("--hero-content-offset");
    };
  }, []);

  return (
    <div className="hero-scroll-track" ref={trackRef}>
      <section
        ref={heroRef}
        id="home"
        className="hero-section overflow-hidden text-white"
        aria-labelledby="hero-title"
      >
        {children}
      </section>
    </div>
  );
}
