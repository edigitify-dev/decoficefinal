"use client";

import Image from "next/image";
import { useRef } from "react";
import { assets } from "@/config/assets";
import { disciplines } from "@/data/home";
import { ButtonLink } from "@/components/ui/button-link";
import { useScrollSequence } from "@/hooks/use-scroll-sequence";

/** Pins the introduction and three cards until their scroll sequence is complete. */
export function DisciplinesSection() {
  const trackRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const steps = disciplines.length + 1;
  const stage = useScrollSequence({ trackRef, panelRef, steps }) - 1;
  const isIntro = stage === -1;
  const current = disciplines[Math.max(0, stage)];

  return (
    <section
      ref={trackRef}
      id="disciplines"
      className="disciplines-scroll-track text-paper"
      style={{ height: `${(steps + 1) * 100}svh` }}
      aria-label={isIntro ? "The disciplines — What we do" : current.title}
    >
      <div
        ref={panelRef}
        className={`discipline-section overflow-hidden ${isIntro ? "is-intro" : ""}`}
      >
        <h2 className="discipline-intro-title font-cormorant font-bold" aria-hidden={!isIntro}>
          THE DISCIPLINES — What we do
        </h2>
        <div
          className="discipline-art"
          style={{ maskImage: `url(${isIntro ? assets.disciplinesMask : assets.fullFrameMask})` }}
        >
          {disciplines.map((discipline, index) => (
            <Image
              key={discipline.title}
              src={discipline.image}
              width={index === 0 ? 1200 : index === 1 ? 736 : 1200}
              height={index === 0 ? 750 : index === 1 ? 414 : 675}
              alt={
                discipline.title === current.title
                  ? `${discipline.title} architecture and interior design by Decofice`
                  : ""
              }
              className={`discipline-image discipline-image--${discipline.imageClass} ${Math.max(0, stage) === index ? "is-active" : ""}`}
              sizes="100vw"
              loading="eager"
            />
          ))}
        </div>
        <div className="discipline-gradient" />
        <div className="discipline-content" aria-hidden={isIntro} inert={isIntro}>
          <div className="discipline-progress" aria-hidden="true">
            <Image src={assets.rules.panel} width={1440} height={1} alt="" />
            <Image
              src={assets.rules.active[Math.max(stage, 0)]}
              width={480}
              height={6}
              alt=""
              className="active-progress"
              style={{ left: `${(Math.max(stage, 0) * 100) / 3}%` }}
            />
          </div>
          <div key={stage} className="discipline-copy-grid grid">
            <div>
              <p className="discipline-number font-sora">0{Math.max(0, stage) + 1}</p>
              <h2 className="font-cormorant font-bold">{current.title}</h2>
            </div>
            <div>
              <p className="discipline-description">{current.description}</p>
              <ButtonLink href="#contact" variant="outline">
                {current.cta}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
