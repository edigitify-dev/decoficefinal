"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { useScrollSequence } from "@/hooks/use-scroll-sequence";
import styles from "./work-timeline.module.css";

const ticksPerStep = 6;
type TimelineStep = { title: string; description: string };

type WorkTimelineProps = {
  id: string;
  heading: ReactNode;
  description: string;
  steps: readonly [TimelineStep, TimelineStep, ...TimelineStep[]];
  className?: string;
};

export function WorkTimeline({
  id,
  heading,
  description,
  steps,
  className = "",
}: WorkTimelineProps) {
  const tickCount = (steps.length - 1) * ticksPerStep + 1;
  const trackRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const activeStep = useScrollSequence({ trackRef, panelRef, steps: steps.length });
  const step = steps[activeStep];

  function goToStep(index: number) {
    const track = trackRef.current;
    const panel = panelRef.current;
    if (!track || !panel) return;

    const start = track.getBoundingClientRect().top + window.scrollY;
    const distance = track.offsetHeight - panel.offsetHeight;
    window.scrollTo({
      top: start + ((index + 0.5) / steps.length) * distance,
      behavior: "instant",
    });
  }

  return (
    <section
      ref={trackRef}
      className={`${styles.workTrack} ${className}`}
      style={{ "--steps": steps.length } as CSSProperties}
      aria-labelledby={`${id}-title`}
    >
      <div ref={panelRef} className={styles.workPanel}>
        <div className={styles.workHeading}>
          <h2 id={`${id}-title`}>{heading}</h2>
          <p>{description}</p>
        </div>
        <div className={styles.workTimeline}>
          <ol className={styles.workSteps} aria-label="Project steps">
            {steps.map(({ title }, index) => (
              <li key={title}>
                <button
                  type="button"
                  aria-current={index === activeStep ? "step" : undefined}
                  aria-controls={`${id}-step-details`}
                  onClick={() => goToStep(index)}
                >
                  Step - {index + 1}
                </button>
              </li>
            ))}
          </ol>
          <div className={styles.workRuler} aria-hidden="true">
            {Array.from({ length: tickCount }, (_, index) => (
              <span
                key={index}
                data-major={index % ticksPerStep === 0 || undefined}
                data-active={index === activeStep * ticksPerStep || undefined}
                data-complete={index <= activeStep * ticksPerStep || undefined}
              />
            ))}
          </div>
          <div
            id={`${id}-step-details`}
            key={activeStep}
            className={styles.workCopy}
            style={{ "--active-step": activeStep } as CSSProperties}
            aria-live="polite"
          >
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
