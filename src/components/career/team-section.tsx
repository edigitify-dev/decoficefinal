"use client";

import { Fragment, useRef } from "react";
import { useScrollSequence } from "@/hooks/use-scroll-sequence";
import styles from "./career-page.module.css";

const statement =
  "Everyone here knows the projects, the clients and each other. That closeness keeps the standard high, and lets a good idea travel from one desk to the next in an afternoon.";
const words = statement.split(" ");
const letterCount = Array.from(statement).filter((character) => character !== " ").length;

export function CareerTeamSection() {
  const trackRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const highlightedLetters = useScrollSequence({
    trackRef,
    panelRef,
    steps: letterCount + 1,
  });
  let letterIndex = 0;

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
                {Array.from(word).map((letter, characterIndex) => {
                  const currentLetterIndex = letterIndex++;
                  return (
                    <span
                      key={`${characterIndex}-${letter}`}
                      className={styles.teamLetter}
                      data-highlighted={
                        currentLetterIndex < highlightedLetters ? "true" : "false"
                      }
                    >
                      {letter}
                    </span>
                  );
                })}
              </Fragment>
            ))}
          </span>
        </p>
      </div>
    </section>
  );
}
