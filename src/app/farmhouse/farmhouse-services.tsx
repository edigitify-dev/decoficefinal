"use client";

import { useId, useState } from "react";
import { ServicesSection } from "@/components/home/sections/services-section";
import { farmhouseImages } from "./farmhouse-images";
import styles from "./farmhouse.module.css";

const services = [
  {
    title: "Architecture Design",
    description: "Concept, planning, elevations and working drawings.",
  },
  {
    title: "Interior Design",
    description: "Planning, joinery, lighting, materials and furnishing.",
  },
  { title: "3D Visualisation", description: "See the farmhouse in full before it is built." },
  {
    title: "Farmhouse Construction",
    description: "Turnkey execution and site supervision to the approved design.",
  },
  {
    title: "MEP & HVAC Consultancy",
    description: "Services planned into the design from the start.",
  },
  { title: "Vastu Consultancy", description: "Integrated into the plan wherever you want it." },
  {
    title: "Landscape Consultancy",
    description: "Lawns, orchards, courts and water designed with the house.",
  },
] as const;

export function FarmhouseServices({ holdFinalFrame = false }: { holdFinalFrame?: boolean }) {
  const id = useId();
  const [selected, setSelected] = useState<number | null>(1);
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? selected;

  return (
    <>
      <ServicesSection
        background="light"
        architectureRises={false}
        constructionLabel="CONSTRUCTION"
        holdFinalFrame={holdFinalFrame}
        heading={
          <>
            <span>Every Discipline Under</span>
            One Roof
          </>
        }
        label="Farmhouse services"
        image={farmhouseImages.services ? { src: farmhouseImages.services, alt: "" } : null}
        description="Farmhouse architecture, interior design and turnkey construction."
        className={styles.servicesIntro}
      />
      <ul
        className={styles.serviceList}
        aria-label="Farmhouse design and construction services"
        onPointerLeave={() => setHovered(null)}
      >
        {services.map(({ title, description }, index) => {
          const expanded = index === active;
          const titleId = `${id}-title-${index}`;
          const descriptionId = `${id}-description-${index}`;

          return (
            <li
              key={title}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setHovered(index);
              }}
            >
              <button
                type="button"
                className={`consultation-row ${styles.serviceRow}`}
                data-active={expanded}
                aria-expanded={expanded}
                aria-labelledby={titleId}
                aria-controls={descriptionId}
                aria-describedby={expanded ? descriptionId : undefined}
                onClick={() => {
                  setHovered(null);
                  setSelected((current) => (current === index ? null : index));
                }}
              >
                <span id={titleId}>{title}</span>
                <span
                  id={descriptionId}
                  className={styles.serviceDescription}
                  aria-hidden={!expanded}
                >
                  {description}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
