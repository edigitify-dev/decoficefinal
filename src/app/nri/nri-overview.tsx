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
const metrics = [
  statistics[0],
  statistics[1],
  { value: statistics[2].value, label: "Cities of Operation" },
];

export function NriOverview() {
  const trackRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const highlightedWords = useScrollSequence({ trackRef, panelRef, steps: words.length + 1 });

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
                <span className={styles.overviewWord} data-highlighted={index < highlightedWords}>
                  {word}
                </span>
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
