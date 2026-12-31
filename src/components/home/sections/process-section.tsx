"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { assets } from "@/config/assets";
import { philosophy, processSteps } from "@/data/home";
import { usePinnedParallax } from "@/hooks/use-pinned-parallax";

const photos = [...assets.projectImages, assets.residential, assets.hospitality, assets.commercial];
const SLOTS = 12;
const GAP = 360 / SLOTS; // degrees between two photos
const ACTIVE_ANGLE = 225; // upper left of the wheel
const PHOTOS_PER_STEP = 2; // higher = more spin for the same scroll
const SMOOTHING = 240; // ms, higher = softer, longer glide
const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function ProcessSection() {
  const trackRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const panel = panelRef.current;
    const wheel = wheelRef.current;
    if (!track || !panel || !wheel) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tiles = Array.from(wheel.children) as HTMLElement[];
    const last = processSteps.length - 1;
    let frame = 0;
    let time = 0;
    let current: number | null = null;

    const render = (now: number) => {
      frame = 0;
      const box = track.getBoundingClientRect();
      const panelHeight = panel.getBoundingClientRect().height;
      const distance = box.height - panelHeight;
      const travel = Math.min(box.height, Math.max(0, -box.top));
      const scrollPosition = distance > 0 ? travel / distance : 0;
      const progress = clamp(scrollPosition);
      const reducedMotion = reduced.matches;
      const target = reducedMotion ? Math.round(progress * last) : scrollPosition * last;

      const delta = time ? Math.min(now - time, 50) : 16;
      time = now;
      // Follow the same rotation rate as the panel scrolls out after releasing.
      current =
        current === null || reducedMotion || progress === 0 || box.bottom <= 0
          ? target
          : current + (target - current) * (1 - Math.exp(-delta / SMOOTHING));

      const turn = current * PHOTOS_PER_STEP;
      wheel.style.setProperty("--turn", `${turn * GAP}deg`);
      tiles.forEach((tile, index) => {
        const offset = (((index - turn) % SLOTS) + SLOTS) % SLOTS;
        const near = clamp(1 - Math.min(offset, SLOTS - offset) / 1.5);
        tile.style.setProperty("--near", near.toFixed(3));
      });

      const stepPosition = progress * processSteps.length;
      const step = Math.min(last, Math.floor(stepPosition));
      // The first step enters as the panel approaches its pin.
      // Later steps rise in during the first quarter of their scroll range.
      const reveal = clamp(
        step === 0 ? 1 - box.top / (panelHeight * 0.42) : (stepPosition - step) / 0.25,
      );
      panel.style.setProperty("--process-stage-reveal", (1 - (1 - reveal) ** 2).toFixed(4));
      setActive(step);

      if (Math.abs(target - current) > 0.001) schedule();
      else time = 0;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    schedule();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={trackRef}
      className="h-[500svh] bg-ink text-paper"
      aria-labelledby="process-title"
    >
      <div ref={panelRef} className="sticky top-0 h-svh min-h-[600px] overflow-hidden">
        <div className="content-container relative z-10 pt-[min(90px,6svh)] max-md:pt-16 max-md:[@media(max-height:680px)]:pt-10">
          <h2 className="display-heading leading-[1.16]!" id="process-title">
            The process
            <br />
            From Idea to Reality
          </h2>
          <ol className="mt-[9svh] max-w-[470px] max-md:[@media(max-height:680px)]:mt-8">
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                className="process-stage"
                hidden={index !== active}
                aria-current={index === active ? "step" : undefined}
              >
                <p className="font-sora text-[length:clamp(64px,min(6.7vw,12svh),128px)] leading-[1.15] font-bold text-brand max-md:text-[64px]">
                  0{index + 1}
                </p>
                <h3 className="font-cormorant text-[length:clamp(60px,min(6.7vw,12svh),128px)] leading-[1.1] font-bold max-md:text-[64px]">
                  {step.title}
                </h3>
                <p className="mt-3 text-xl leading-[1.4] max-md:text-base">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
        <div
          ref={wheelRef}
          className="absolute right-0 bottom-[-13svh] [--radius:min(99svh,48vw)] [--size:calc(var(--radius)*0.27)] max-md:bottom-[-4svh] max-md:[--radius:min(78vw,40svh)] max-md:[--size:calc(var(--radius)*0.35)] max-md:[@media(max-height:680px)]:bottom-[-16svh]"
          aria-hidden="true"
        >
          {Array.from({ length: SLOTS }, (_, index) => (
            <div
              key={index}
              className="absolute top-[calc(var(--size)/-2)] left-[calc(var(--size)/-2)] size-(--size) overflow-hidden bg-[#d9d9d9] [transform:rotate(calc(var(--angle)+var(--turn,0deg)))_translateX(var(--radius))_rotate(90deg)_scale(calc(1+var(--near,0)*0.18))]"
              style={{ "--angle": `${ACTIVE_ANGLE - index * GAP}deg` } as CSSProperties}
            >
              <Image
                src={photos[index % photos.length]}
                alt=""
                fill
                sizes="(max-width: 767px) min(36vw, 19svh), min(17vw, 35svh)"
                className="object-cover [filter:grayscale(calc(1-var(--near,0)))_brightness(calc(0.55+var(--near,0)*0.45))] [scale:calc(1.25-var(--near,0)*0.15)]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PhilosophySection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  usePinnedParallax(trackRef, panelRef, { copyEnd: 0.64 });

  return (
    <section className="philosophy-section bg-ink text-paper" aria-label="Our approach to design">
      <div className="philosophy-grid grid grid-cols-3 content-container relative">
        {philosophy.map((item, index) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            {index < 2 && (
              <Image
                src={assets.rules.philosophy}
                width={115}
                height={1}
                alt=""
                className="philosophy-divider"
              />
            )}
          </article>
        ))}
      </div>
      <div ref={trackRef} className="philosophy-quote-track parallax-track">
        <div ref={panelRef} className="philosophy-quote-panel parallax-panel overflow-hidden">
          <div className="philosophy-background parallax-background">
            <Image
              src={assets.philosophy}
              fill
              sizes="100vw"
              alt="Contemporary resort architecture illuminated at dusk"
              className="object-cover"
            />
          </div>
          <div className="philosophy-shade" />
          <div className="parallax-copy-frame">
            <div className="philosophy-quote-content parallax-copy">
              <blockquote className="philosophy-quote relative">
                <span className="quote-mark font-cormorant" aria-hidden="true">
                  “
                </span>
                <p className="font-sora">
                  Every considered home begins with a considered approach to design.
                </p>
                <footer>
                  <strong>Architecture Team</strong>
                  <br />
                  Decofice
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
