"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function HeroParallax({ children }: { children: ReactNode }) {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame: number | null = null;
    let heroTop = 0;
    let heroHeight = 0;
    let previousDistance = -1;

    function updatePosition() {
      animationFrame = null;
      if (!hero) return;

      if (motionPreference.matches) {
        previousDistance = -1;
        hero.style.removeProperty("--hero-background-offset");
        hero.style.removeProperty("--hero-heading-offset");
        return;
      }

      const distance = Math.min(heroHeight, Math.max(0, window.scrollY - heroTop));
      if (distance === previousDistance) return;
      previousDistance = distance;
      hero.style.setProperty("--hero-background-offset", `${Math.min(distance * 0.12, 96)}px`);
      hero.style.setProperty("--hero-heading-offset", `${Math.min(distance * 0.035, 18)}px`);
    }

    function scheduleUpdate() {
      if (animationFrame === null) animationFrame = window.requestAnimationFrame(updatePosition);
    }

    function measureHero() {
      if (!hero) return;
      const bounds = hero.getBoundingClientRect();
      heroTop = bounds.top + window.scrollY;
      heroHeight = bounds.height;
      scheduleUpdate();
    }

    const observer = new ResizeObserver(measureHero);
    observer.observe(hero);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    motionPreference.addEventListener("change", scheduleUpdate);
    measureHero();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      motionPreference.removeEventListener("change", scheduleUpdate);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
      hero.style.removeProperty("--hero-background-offset");
      hero.style.removeProperty("--hero-heading-offset");
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="hero-section relative overflow-hidden text-white"
      aria-labelledby="hero-title"
    >
      {children}
    </section>
  );
}
