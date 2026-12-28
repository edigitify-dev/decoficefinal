"use client";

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

export function InternationalStudioSection() {
  const [activeMode, setActiveMode] = useState<StudioMode>("homes");
  const activeStudio = studioModes[activeMode];

  return (
    <section className={styles.studio} aria-labelledby="studio-title">
      <div
        key={activeMode}
        className={styles.studioBackground}
        style={{ backgroundImage: `url("${activeStudio.image}")` }}
        aria-hidden="true"
      />
      <div className={styles.studioShade} aria-hidden="true" />
      <div className={styles.studioCopy} key={`${activeMode}-copy`}>
        <h2 id="studio-title">Two Worlds, One Studio</h2>
        <div className={styles.studioTabs} role="tablist" aria-label="Choose a project type">
          {(Object.keys(studioModes) as StudioMode[]).map((mode) => (
            <button
              key={mode}
              id={`studio-tab-${mode}`}
              type="button"
              role="tab"
              aria-selected={activeMode === mode}
              aria-controls="studio-panel"
              tabIndex={activeMode === mode ? 0 : -1}
              className={activeMode === mode ? styles.studioTabActive : styles.studioTab}
              onClick={() => setActiveMode(mode)}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                  const nextMode = activeMode === "homes" ? "hospitality" : "homes";
                  setActiveMode(nextMode);
                  document.getElementById(`studio-tab-${nextMode}`)?.focus();
                }
              }}
            >
              {studioModes[mode].label}
            </button>
          ))}
        </div>
        <div
          id="studio-panel"
          role="tabpanel"
          aria-labelledby={`studio-tab-${activeMode}`}
          className={styles.studioDetails}
        >
          <h3>{activeStudio.title}</h3>
          <p>{activeStudio.description}</p>
        </div>
      </div>
      <div className={styles.studioFeatures}>
        {activeStudio.features.map((feature) => (
          <article
            key={feature.title}
            className={`${styles.studioFeature} ${"wide" in feature && feature.wide ? styles.studioFeatureWide : ""}`}
          >
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
