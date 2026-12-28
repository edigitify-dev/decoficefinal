"use client";

import { useId, useState } from "react";
import styles from "./international-delivery.module.css";

const locations = [
  {
    name: "Dubai",
    approves:
      "Master developer NOC (e.g. Emaar, Nakheel), then Dubai Municipality. Some plots fall under DDA or Trakhees.",
    submits: "A Dubai Municipality-registered engineering consultant.",
  },
  {
    name: "Maldives",
    approves:
      "Your local consultant confirms the approvals needed for the island and project type.",
    submits: "Your local consultant coordinates the submission and any required sign-offs.",
  },
  {
    name: "Indonesia",
    approves:
      "Your local consultant confirms the authorities and approvals for your site and scope.",
    submits: "Your local design team prepares the documents and coordinates the local submission.",
  },
  {
    name: "Singapore",
    approves:
      "Your local consultant identifies the planning and building approvals your project needs.",
    submits: "Your local consultant coordinates who signs and submits each application.",
  },
] as const;

export function InternationalApprovals() {
  const id = useId();
  const [active, setActive] = useState(0);
  const location = locations[active];

  return (
    <div className={styles.approvals}>
      <h3 id={`${id}-heading`}>Fluent in local approvals</h3>
      <div className={styles.approvalTabs} role="tablist" aria-labelledby={`${id}-heading`}>
        {locations.map(({ name }, index) => (
          <button
            key={name}
            type="button"
            id={`${id}-tab-${index}`}
            role="tab"
            aria-selected={index === active}
            aria-controls={`${id}-panel`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              const offset = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
              if (!offset) return;

              event.preventDefault();
              const next = (index + offset + locations.length) % locations.length;
              setActive(next);
              document.getElementById(`${id}-tab-${next}`)?.focus();
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div
        id={`${id}-panel`}
        className={styles.approvalDetails}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        tabIndex={0}
      >
        <dl>
          <div>
            <dt>Who Approves</dt>
            <dd>{location.approves}</dd>
          </div>
          <div>
            <dt>Who Stamps And Submits</dt>
            <dd>{location.submits}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
