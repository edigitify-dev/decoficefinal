"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import styles from "./contact-page.module.css";

const calLink = "decofice-consult/30min";
const namespace = "decofice-consultation";

export function MeetingScheduler() {
  useEffect(() => {
    void getCalApi({ namespace }).then((cal) => {
      cal("ui", {
        theme: "dark",
        layout: "month_view",
        cssVarsPerTheme: { dark: { "cal-brand": "#23995a" }, light: {} },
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
        config={{ layout: "month_view", theme: "dark", useSlotsViewOnSmallScreen: "true" }}
      />
      <a className={styles.bookingLink} href={`https://cal.com/${calLink}`}>
        Open booking calendar on Cal.com
      </a>
    </div>
  );
}
