"use client";

import { Fragment, useRef } from "react";
import { useScrollSequence } from "@/hooks/use-scroll-sequence";
import { statistics } from "@/data/home";
import styles from "./international.module.css";

const services = [
  "Architecture & Interior Design",
  "Full Working Drawings & BOQ",
  "3D Walkthroughs",
  "Site Visits on Request",
];

const statement =
  "As an international architecture and interior design firm, Decofice creates bespoke luxury residences, hotels and hospitality destinations worldwide, combining thoughtful design, refined aesthetics and contextual architecture to shape distinctive spaces.";

const words = statement.split(" ");
const letterCount = Array.from(statement).filter((character) => character !== " ").length;

export function InternationalOverview() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const highlightedLetters = useScrollSequence({
    trackRef: sectionRef,
    panelRef,
    steps: letterCount + 1,
  });
  let letterIndex = 0;

  return (
    <section
      ref={sectionRef}
      className={styles.overview}
      aria-label="International design services and experience"
    >
      <div ref={panelRef} className={styles.overviewPin}>
        <ul className={styles.services}>
          {services.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
        <p className={styles.statement} aria-label={statement}>
          <span aria-hidden="true">
            {words.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                {index > 0 && " "}
                {Array.from(word).map((letter, characterIndex) => {
                  const currentLetterIndex = letterIndex++;
                  return (
                    <span
                      key={`${characterIndex}-${letter}`}
                      className={styles.letter}
                      data-highlighted={currentLetterIndex < highlightedLetters}
                    >
                      {letter}
                    </span>
                  );
                })}
              </Fragment>
            ))}
          </span>
        </p>
        <dl className={styles.metrics}>
          {statistics
            .filter(({ label }) => label !== "Cities in India")
            .map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
        </dl>
      </div>
    </section>
  );
}
