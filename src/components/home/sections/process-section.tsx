"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { assets } from "@/config/assets";
import { philosophy, processSteps } from "@/data/home";

const photos = [...assets.projectImages, assets.residential, assets.hospitality, assets.commercial];
const SLOTS = 16;
const GAP = 360 / SLOTS; // degrees between two photos
const ACTIVE_ANGLE = 225; // upper left of the wheel
const PHOTOS_PER_STEP = 3; // higher = more spin for the same scroll
const SMOOTHING = 180; // ms, higher = softer, longer glide
const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function ProcessSection() {
  const trackRef = useRef<HTMLElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const wheel = wheelRef.current;
    if (!track || !wheel) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tiles = Array.from(wheel.children) as HTMLElement[];
    const items = Array.from(track.querySelectorAll<HTMLElement>("li"));
    const last = processSteps.length - 1;
    let frame = 0;
    let time = 0;
    let current: number | null = null;

    function render(now: number) {
      frame = 0;
      const box = track!.getBoundingClientRect();
      const view = window.innerHeight;
      const distance = box.height - view;
      // The wheel also turns while the section scrolls in and out of view.
      const entering = clamp(box.top / view);
      const leaving = clamp((view - box.bottom) / view);
      const step = distance > 0 ? clamp(-box.top / distance) * last : 0;
      const target = reduced.matches ? Math.round(step) : step - entering + leaving;

      const delta = time ? Math.min(now - time, 50) : 16;
      time = now;
      current =
        current === null || reduced.matches
          ? target
          : current + (target - current) * (1 - Math.exp(-delta / SMOOTHING));

      const turn = current * PHOTOS_PER_STEP;
      wheel!.style.setProperty("--turn", `${turn * GAP}deg`);
      tiles.forEach((tile, index) => {
        const offset = (((index - turn) % SLOTS) + SLOTS) % SLOTS;
        const near = clamp(1 - Math.min(offset, SLOTS - offset) / 1.5);
        tile.style.setProperty("--near", near.toFixed(3));
      });

      const position = Math.min(last, Math.max(0, current));
      track!.style.setProperty("--position", `${position}`);
      items.forEach((item, index) => {
        item.style.opacity = `${1 - clamp(Math.abs(index - position)) * 0.82}`;
      });
      setActive(Math.round(position));

      if (Math.abs(target - current) > 0.001) schedule();
      else time = 0;
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={trackRef}
      className="h-[500svh] bg-ink text-paper"
      aria-labelledby="process-title"
    >
      <div className="sticky top-0 h-svh min-h-[600px] overflow-hidden">
        <div className="content-container relative z-10 flex h-full flex-col pt-[min(90px,6svh)] max-md:pt-16">
          <h2 className="display-heading leading-[1.16]!" id="process-title">
            The process
            <br />
            From Idea to Reality
          </h2>
          <div className="relative mt-[5svh] min-h-0 flex-1 overflow-hidden max-md:mb-[36svh] [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_75%,transparent)]">
            <ol className="max-w-[470px] pt-[4svh] [--step:clamp(260px,42svh,400px)] [transform:translate3d(0,calc(var(--position,0)*var(--step)*-1),0)]">
              {processSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="h-(--step)"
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
        </div>
        <div
          ref={wheelRef}
          className="absolute right-0 bottom-[-13svh] [--radius:min(99svh,48vw)] [--size:calc(var(--radius)*0.21)] max-md:bottom-[-4svh] max-md:[--radius:min(78vw,40svh)] max-md:[--size:calc(var(--radius)*0.3)]"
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
                sizes="240px"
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
  return (
    <section
      className="philosophy-section relative overflow-hidden bg-ink text-paper"
      aria-label="Our approach to design"
    >
      <Image
        src={assets.philosophy}
        width={1440}
        height={920}
        sizes="100vw"
        alt="Contemporary resort architecture illuminated at dusk"
        className="philosophy-background"
      />
      <div className="philosophy-shade" />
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
    </section>
  );
}
