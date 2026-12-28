"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./international.module.css";

const studioModes = {
  homes: {
    label: "Homes",
    title: "Luxury villas and private residences",
    description:
      "Villa interior design and architecture for homeowners around the world, from villas in Dubai, Riyadh and Doha to family homes in London and Singapore: new builds, penthouses, renovations and complete interiors.",
    image: "/international/pexels-elis-s-1156307-40955830%201.png",
    features: [
      {
        title: "Family And Privacy Planning",
        description: "Layouts shaped around how your family lives, entertains and retreats.",
      },
      {
        title: "Vastu On Request",
        description: "Integrated into the plan from the first concept.",
      },
      {
        title: "Custom Furniture And Craft",
        description: "Joinery and furniture drawn for fabrication.",
      },
      {
        title: "Hot-Climate Design",
        description: "Materials, glazing and shading chosen for heat, sun and sand.",
      },
    ],
  },
  hospitality: {
    label: "Hotels & Resorts",
    title: "Boutique hotels, resorts and serviced apartments",
    description:
      "We design experience-led hotels and resorts: places that stay with guests long after they leave. Hotel interior design for owners in Dubai and Riyadh, and resort design across the Maldives and Bali.",
    image: "/international/pexels-pixabay-258154%201.png",
    features: [
      {
        title: "Rooms And Suites",
        description: "Planning that supports room rates and occupancy.",
      },
      {
        title: "Public Areas And F&B",
        description: "Lobbies, lounges, restaurants and bars.",
      },
      {
        title: "Back-Of-House Flow",
        description: "Service routes that keep operations efficient.",
      },
      {
        title: "FF&E And Procurement",
        description: "Durable, maintainable specifications, ready to buy.",
      },
      {
        title: "Operator And Brand Ready",
        description:
          "Designed to a hotel brand’s standards when an operator is involved, with collaborations that help owners lease to hotel chains.",
        wide: true,
      },
    ],
  },
} as const;

type StudioMode = keyof typeof studioModes;
const modes = Object.keys(studioModes) as StudioMode[];

export function InternationalStudioSection() {
  const [activeMode, setActiveMode] = useState<StudioMode>("homes");

  return (
    <section className={styles.studio} data-mode={activeMode} aria-labelledby="studio-title">
      <div className={styles.studioBackground} aria-hidden="true">
        {modes.map((mode) => (
          <Image
            key={mode}
            data-mode={mode}
            src={studioModes[mode].image}
            alt=""
            fill
            sizes="100vw"
          />
        ))}
      </div>
      <h2 id="studio-title" className={styles.studioTitle}>
        Two Worlds, One
        <br />
        Studio
      </h2>
      <div className={styles.studioTabs} role="tablist" aria-label="Choose a project type">
        {modes.map((mode) => (
          <button
            key={mode}
            id={`studio-tab-${mode}`}
            type="button"
            role="tab"
            aria-selected={activeMode === mode}
            aria-controls={`studio-panel-${mode}`}
            tabIndex={activeMode === mode ? 0 : -1}
            className={styles.studioTab}
            onClick={() => setActiveMode(mode)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                event.preventDefault();
                const nextMode = mode === "homes" ? "hospitality" : "homes";
                setActiveMode(nextMode);
                document.getElementById(`studio-tab-${nextMode}`)?.focus();
              }
            }}
          >
            {studioModes[mode].label}
          </button>
        ))}
      </div>
      <div className={styles.studioPanels}>
        {modes.map((mode) => {
          const studio = studioModes[mode];
          const isActive = mode === activeMode;

          return (
            <div
              key={mode}
              id={`studio-panel-${mode}`}
              role="tabpanel"
              aria-labelledby={`studio-tab-${mode}`}
              tabIndex={isActive ? 0 : -1}
              inert={!isActive}
              className={styles.studioPanel}
            >
              <div className={styles.studioDetails}>
                <h3>{studio.title}</h3>
                <p>{studio.description}</p>
              </div>
              <div className={styles.studioFeatures}>
                {studio.features.map((feature) => (
                  <article
                    key={feature.title}
                    className={styles.studioFeature}
                    data-wide={("wide" in feature && feature.wide) || undefined}
                  >
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
