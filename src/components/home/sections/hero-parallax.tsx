"use client";

import { useRef, type ReactNode } from "react";
import { usePinnedParallax } from "@/hooks/use-pinned-parallax";

export function HeroParallax({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  usePinnedParallax(trackRef, heroRef);

  return (
    <div className="hero-scroll-track parallax-track" ref={trackRef}>
      <section
        ref={heroRef}
        id="home"
        className="hero-section parallax-panel overflow-hidden text-white"
        aria-labelledby="hero-title"
      >
        {children}
      </section>
    </div>
  );
}
