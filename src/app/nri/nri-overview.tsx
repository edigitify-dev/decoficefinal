"use client";

import { useRef } from "react";
import { statistics } from "@/data/home";
import { useScrollSequence } from "@/hooks/use-scroll-sequence";
import styles from "./nri.module.css";

const services = [
  "One Dedicated Project Manager",
  "Site Surveillance",
  "Milestone Payments",
  "Approvals Handled",
] as const;

const introduction =
  "Decofice designs and builds bespoke luxury homes across 18 Indian cities for NRIs and Indians abroad, offering dedicated project management,";
const details =
  "regular progress updates, verified milestone payments and local approvals for a seamless turnkey experience.";
const detailsWords = details.split(" ");
const metrics = [
  statistics[0],
  statistics[1],
  { value: statistics[2].value, label: "Cities of Operation" },
];

export function NriOverview() {
  const trackRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollSequence({ trackRef, panelRef, steps: detailsWords.length + 1 });

  return (
    <section ref={trackRef} className={styles.overview} aria-label="Building in India from abroad">
      <div ref={panelRef} className={styles.overviewPanel}>
        <ul className={styles.overviewServices}>
          {services.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
        <p className={styles.overviewStatement} aria-label={`${introduction} ${details}`}>
          <span aria-hidden="true">{introduction} </span>
          {detailsWords.map((word, index) => (
            <span
              key={index}
              aria-hidden="true"
              className={index >= revealed ? styles.unrevealedWord : undefined}
            >
              {word}
              {index < detailsWords.length - 1 ? " " : ""}
            </span>
          ))}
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
