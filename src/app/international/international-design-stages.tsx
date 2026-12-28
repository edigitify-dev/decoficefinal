"use client";

import { useId, useState } from "react";
import styles from "./international-delivery.module.css";

const designStages = [
  {
    title: "Design",
    tasks: ["Concept and mood boards", "Space planning", "3D renders and walkthroughs"],
  },
  {
    title: "Architecture",
    tasks: ["Site and building plans", "Elevations and sections", "Working drawings"],
  },
  {
    title: "Services",
    tasks: ["Lighting and electrical layouts", "Plumbing layouts", "Mechanical coordination"],
  },
  {
    title: "Interiors",
    tasks: [
      "Interior layouts and finishes",
      "Furniture and joinery details",
      "Lighting and fixture selections",
    ],
  },
  {
    title: "Specialist Design",
    tasks: [
      "Coordination with specialist consultants",
      "Custom features and details",
      "Specialist drawings",
    ],
  },
  {
    title: "Quantities, Procurement & Handover",
    tasks: ["Bill of quantities", "Procurement schedules", "Handover documentation"],
  },
] as const;

export function InternationalDesignStages() {
  const id = useId();
  const [activeStage, setActiveStage] = useState<number | null>(0);

  return (
    <ol className={styles.scopeStages}>
      {designStages.map(({ title, tasks }, index) => {
        const expanded = activeStage === index;
        const panelId = `${id}-stage-${index}`;

        return (
          <li key={title}>
            <button
              type="button"
              className={styles.stageToggle}
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => setActiveStage((current) => (current === index ? null : index))}
            >
              <span className={styles.stageNumber} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {title}
            </button>
            <div
              id={panelId}
              className={styles.stagePanel}
              data-expanded={expanded}
              inert={!expanded}
            >
              <div className={styles.stagePanelBody}>
                <ul>
                  {tasks.map((task, taskIndex) => (
                    <li key={task}>
                      <strong aria-hidden="true">
                        {String.fromCharCode(65 + index)}-0{taskIndex + 1}
                      </strong>{" "}
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
