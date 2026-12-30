"use client";

import Image from "next/image";
import { useCallback, useRef, type CSSProperties } from "react";
import { assets } from "@/config/assets";
import { disciplines } from "@/data/home";
import { ButtonLink } from "@/components/ui/button-link";
import { useScrollSequence } from "@/hooks/use-scroll-sequence";

function blendAt(position: number, boundary: number, reducedMotion: boolean) {
  if (reducedMotion) return position >= boundary ? 1 : 0;
  const progress = Math.min(1, Math.max(0, (position - boundary + 0.24) / 0.48));
  return progress * progress * (3 - 2 * progress);
}

/** Pins the introduction and discipline panels until their scroll sequence is complete. */
export function DisciplinesSection() {
  const trackRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const steps = disciplines.length + 1;
  const updateProgress = useCallback((position: number, reducedMotion: boolean) => {
    const style = panelRef.current?.style;
    if (!style) return;
    style.setProperty("--discipline-reveal", String(blendAt(position, 1, reducedMotion)));
    disciplines.forEach((_, index) => {
      const transitionIn = index === 0 ? 0 : blendAt(position, index + 1, reducedMotion);
      const transitionOut =
        index === disciplines.length - 1 ? 0 : blendAt(position, index + 2, reducedMotion);
      const weight =
        index === 0 ? 1 - transitionOut : index === disciplines.length - 1
          ? transitionIn
          : transitionIn * (1 - transitionOut);
      style.setProperty(`--discipline-card-${index}`, String(weight));
    });
    style.setProperty(
      "--discipline-progress",
      String(Math.min(1, Math.max(0, (position - 1) / (disciplines.length - 1)))),
    );
  }, []);
  const stage = useScrollSequence({ trackRef, panelRef, steps, onProgress: updateProgress }) - 1;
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
      <div ref={panelRef} className="discipline-section overflow-hidden">
        <p className="discipline-intro-eyebrow font-sora" aria-hidden={!isIntro}>
          Architecture, interior design and construction services
        </p>
        <h2 className="discipline-intro-title font-cormorant font-bold" aria-hidden={!isIntro}>
          THE DISCIPLINES — What we do
        </h2>
        <div className="discipline-art">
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
              style={
                {
                  "--discipline-weight": `var(--discipline-card-${index}, ${index === 0 ? 1 : 0})`,
                } as CSSProperties
              }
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
              src={assets.rules.active[0]}
              width={480}
              height={6}
              alt=""
              className="active-progress"
            />
          </div>
          <div className="discipline-copy-stack">
            {disciplines.map((discipline, index) => (
              <div
                key={discipline.title}
                className="discipline-copy-grid grid"
                data-discipline={discipline.imageClass}
                style={
                  {
                    "--discipline-weight": `var(--discipline-card-${index}, ${index === 0 ? 1 : 0})`,
                  } as CSSProperties
                }
                aria-hidden={stage !== index}
                inert={stage !== index}
              >
                <div>
                  <p className="discipline-number font-sora">0{index + 1}</p>
                  <h2 className="font-cormorant font-bold">{discipline.title}</h2>
                  <p className="discipline-kicker">{discipline.keyword}</p>
                </div>
                <div>
                  <p className="discipline-description">{discipline.description}</p>
                  <ButtonLink href={discipline.href} variant="outline">
                    {discipline.cta}
                  </ButtonLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
