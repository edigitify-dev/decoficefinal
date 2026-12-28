"use client";

import { useEffect, useRef, useState } from "react";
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

export function InternationalOverview() {
  const sectionRef = useRef<HTMLElement>(null);
  const [highlightedWords, setHighlightedWords] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let frame = 0;
    const updateHighlight = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const travel = section.offsetHeight - window.innerHeight;
        const progress = travel > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / travel)) : 1;
        setHighlightedWords(Math.ceil(progress * words.length));
      });
    };

    updateHighlight();
    window.addEventListener("scroll", updateHighlight, { passive: true });
    window.addEventListener("resize", updateHighlight);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateHighlight);
      window.removeEventListener("resize", updateHighlight);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.overview}
      aria-label="International design services and experience"
    >
      <div className={styles.overviewPin}>
        <ul className={styles.services}>
          {services.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
        <p className={styles.statement} aria-label={statement}>
          {words.map((word, index) => (
            <span
              key={`${word}-${index}`}
              aria-hidden="true"
              className={index < highlightedWords ? styles.highlightedWord : styles.word}
            >
              {word}{index < words.length - 1 ? " " : ""}
            </span>
          ))}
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
