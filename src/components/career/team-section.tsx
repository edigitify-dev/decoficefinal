"use client";

import { Fragment, useRef } from "react";
import { useScrollSequence } from "@/hooks/use-scroll-sequence";
import styles from "./career-page.module.css";

const statement =
  "Everyone here knows the projects, the clients and each other. That closeness keeps the standard high, and lets a good idea travel from one desk to the next in an afternoon.";
const words = statement.split(" ");

export function CareerTeamSection() {
  const trackRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const highlightedWords = useScrollSequence({
    trackRef,
    panelRef,
    steps: words.length + 1,
  });

  return (
    <section
      id="career-team"
      ref={trackRef}
      className={styles.teamTrack}
      aria-labelledby="career-team-title"
    >
      <div ref={panelRef} className={styles.teamPanel}>
        <h2 id="career-team-title">A Small Team, On Purpose</h2>
        <p className={styles.teamStatement}>
          <span className="sr-only">{statement}</span>
          <span aria-hidden="true">
            {words.map((word, index) => (
              <Fragment key={`${index}-${word}`}>
                {index > 0 && " "}
                <span
                  className={styles.teamWord}
                  data-highlighted={index < highlightedWords ? "true" : "false"}
                >
                  {word}
                </span>
              </Fragment>
            ))}
          </span>
        </p>
      </div>
    </section>
  );
}
