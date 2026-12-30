"use client";

import { Fragment, useRef } from "react";
import { statistics } from "@/data/home";
import { useScrollSequence } from "@/hooks/use-scroll-sequence";
import styles from "./nri.module.css";

const services = [
  "One Dedicated Project Manager",
  "Site Surveillance",
  "Milestone Payments",
  "Approvals Handled",
] as const;

const statement =
  "Decofice designs and builds bespoke luxury homes across 18 Indian cities for NRIs and Indians abroad, offering dedicated project management, " +
  "regular progress updates, verified milestone payments and local approvals for a seamless turnkey experience.";
const words = statement.split(" ");
const letterCount = Array.from(statement).filter((character) => character !== " ").length;
const metrics = [
  statistics[0],
  statistics[1],
  { value: statistics[2].value, label: "Cities of Operation" },
];

export function NriOverview() {
  const trackRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const highlightedLetters = useScrollSequence({
    trackRef,
    panelRef,
    steps: letterCount + 1,
  });
  let letterIndex = 0;

  return (
    <section ref={trackRef} className={styles.overview} aria-label="Building in India from abroad">
      <div ref={panelRef} className={styles.overviewPanel}>
        <ul className={styles.overviewServices}>
          {services.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
        <p className={styles.overviewStatement}>
          <span className="sr-only">{statement}</span>
          <span aria-hidden="true">
            {words.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                {index > 0 && " "}
                {Array.from(word).map((letter, characterIndex) => {
                  const currentLetterIndex = letterIndex++;
                  return (
                    <span
                      key={`${characterIndex}-${letter}`}
                      className={styles.overviewLetter}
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
          {metrics.map(({ label, value }) => (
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
