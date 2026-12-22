"use client";

import { useRef } from "react";
import { processSteps } from "@/data/home";
import { useScrollSequence } from "@/hooks/use-scroll-sequence";

export function ProcessTimeline() {
  const trackRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const activeStep = useScrollSequence({ trackRef, panelRef, steps: processSteps.length });

  return (
    <section
      ref={trackRef}
      id="process"
      className="process-scroll-track section-space text-paper"
      style={{ height: `${(processSteps.length + 1) * 100}svh` }}
      aria-labelledby="process-title"
    >
      <div ref={panelRef} className="process-section overflow-hidden bg-ink">
        <div className="process-glow" aria-hidden="true" />
        <h2 className="process-heading display-heading content-container" id="process-title">
          The Process
          <br />
          From Idea To Reality
        </h2>
        <div className="process-viewport">
          <div className="process-timeline">
            <div className="process-ruler" aria-hidden="true">
              {Array.from({ length: (processSteps.length - 1) * 6 + 1 }, (_, index) => (
                <span
                  key={index}
                  className={[
                    index % 6 === 0 ? "is-major" : "",
                    index === activeStep * 6 ? "is-active" : "",
                    index < activeStep * 6 ? "is-complete" : "",
                  ].join(" ")}
                />
              ))}
            </div>
            <ol className="process-steps">
              {processSteps.map((step, index) => (
                <li
                  key={step.title}
                  className={`process-step ${index === activeStep ? "is-active" : ""}`}
                  aria-current={index === activeStep ? "step" : undefined}
                >
                  <span className="process-step-label">Step - {index + 1}</span>
                  <div className="process-step-copy">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <p className="process-mobile-description" aria-live="polite">
            {processSteps[activeStep].description}
          </p>
        </div>
      </div>
    </section>
  );
}
