"use client";

import { useRef, type CSSProperties } from "react";
import { useScrollSequence } from "@/hooks/use-scroll-sequence";
import styles from "./international-delivery.module.css";

const steps = [
  {
    title: "Discovery call",
    description:
      "Your location, project type, size, scope and timeline, at a time that suits your time zone.",
  },
  {
    title: "Site and brief",
    description: "We review your site, existing plans and brief with you and your local team.",
  },
  {
    title: "Proposal",
    description: "We agree on the scope, deliverables and key dates before design begins.",
  },
  {
    title: "Concept design",
    description: "We share layouts, mood boards and early 3D views for your feedback.",
  },
  {
    title: "Detailed design",
    description:
      "We develop the approved concept into coordinated working drawings and specifications.",
  },
  {
    title: "Local approvals",
    description:
      "We work with your local consultant to prepare the design information for approvals.",
  },
  {
    title: "Build support",
    description:
      "We answer design questions from your contractor online and visit the site when needed.",
  },
  {
    title: "Handover",
    description:
      "We review the finishing details with your team and hand over the project documents.",
  },
] as const;

const ticksPerStep = 6;
const tickCount = (steps.length - 1) * ticksPerStep + 1;

export function InternationalWorkTimeline() {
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
      className={styles.workTrack}
      style={{ "--steps": steps.length } as CSSProperties}
      aria-labelledby="international-work-title"
    >
      <div ref={panelRef} className={styles.workPanel}>
        <div className={styles.workHeading}>
          <h2 id="international-work-title">
            How We Work With
            <br /> International Clients
          </h2>
          <p>Mostly online, with our team on site when it matters.</p>
        </div>
        <div className={styles.workTimeline}>
          <ol className={styles.workSteps} aria-label="Project steps">
            {steps.map(({ title }, index) => (
              <li key={title}>
                <button
                  type="button"
                  aria-current={index === activeStep ? "step" : undefined}
                  aria-controls="international-step-details"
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
              />
            ))}
          </div>
          <div
            id="international-step-details"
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
