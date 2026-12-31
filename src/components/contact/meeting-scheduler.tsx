"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import styles from "./contact-page.module.css";

const calLink = "decofice-consult/30min";
const namespace = "decofice-consultation";
const theme = "light";

export function MeetingScheduler() {
  useEffect(() => {
    void getCalApi({ namespace }).then((cal) => {
      cal("ui", {
        theme,
        layout: "month_view",
        cssVarsPerTheme: {
          dark: {},
          light: {
            "cal-bg": "#ffffff",
            "cal-brand": "#23995a",
            "cal-brand-text": "#08170e",
            spacing: "clamp(4.5px, 1.3vw, 5px)",
          },
        },
      });
    });
  }, []);

  return (
    <div
      className={styles.scheduler}
      role="group"
      aria-label="Book a 30-minute meeting with Decofice"
    >
      <Cal
        namespace={namespace}
        calLink={calLink}
        config={{ layout: "month_view", theme, useSlotsViewOnSmallScreen: "true" }}
      />
      <a className={styles.bookingLink} href={`https://cal.com/${calLink}`}>
        Open booking calendar on Cal.com
      </a>
    </div>
  );
}
