import Image from "next/image";
import { nriImages } from "./nri-images";
import styles from "./nri.module.css";

const updates = [
  {
    title: "Dated site photos and video",
    description: "Every week, so you can see the change from one week to the next.",
    icon: "M3 7h4l2-3h6l2 3h4v13H3z M16 13.5a4 4 0 1 0-8 0 4 4 0 1 0 8 0Z",
  },
  {
    title: "A stage checklist",
    description: "What was completed, what is next, and what needs your decision.",
    icon: "M8 5H5v16h14V5h-3 M8 3h8v4H8z M8 12l1.5 1.5L12 11m2 2h2 M8 17l1.5 1.5L12 16m2 2h2",
  },
  {
    title: "Scheduled video walkthroughs",
    description: "Walk the site with your manager at a time that suits your time zone.",
    icon: "M5 6h9a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm11 4 5-3v10l-5-3",
  },
  {
    title: "One WhatsApp group with your manager",
    description: "Questions answered in one place, with your family included if you like.",
    icon: "M21 11.5a9 9 0 0 1-13 8l-5 1.5 1.5-4.5A9 9 0 1 1 21 11.5ZM8 12h.01M12 12h.01M16 12h.01",
  },
] as const;

const reportDates = ["26 Nov", "27 Nov", "28 Nov"] as const;
const reportChecklist = [
  { status: "complete", text: "Internal plaster completed, ground floor" },
  { status: "complete", text: "Electrical conduits and boxes fixed" },
  { status: "upcoming", text: "Next week · Flooring layout and marking" },
  { status: "decision", text: "Your decision · Approve bathroom tiles within 10 days" },
] as const;

export function NriWeeklyUpdates() {
  return (
    <section className={`content-container ${styles.weekly}`} aria-labelledby="nri-weekly-title">
      <div className={styles.weeklyCopy}>
        <h2 id="nri-weekly-title" className={styles.heading}>
          Weekly Updates You Can Rely On
        </h2>
        <p>You always know what happened on site this week, without having to ask.</p>
        <ul className={styles.weeklyFeatures} role="list">
          {updates.map(({ title, description, icon }) => (
            <li key={title}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={icon} />
              </svg>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <article className={styles.report} aria-labelledby="nri-report-title">
        <div className={styles.reportHeader}>
          <span>Weekly Update</span>
          <h3 id="nri-report-title">Weekly site report</h3>
          <p>Week 14 · 22–28 November</p>
        </div>
        <p className={styles.reportStage}>
          <span>Stage 5 of 7 · Ground-floor finishes</span>
          <strong>62%</strong>
        </p>
        <progress
          className={styles.reportProgress}
          max={100}
          value={62}
          aria-label="Sample build progress"
        />
        <div className={styles.reportPhotos}>
          {reportDates.map((date, index) => {
            const src = nriImages.weeklyReport[index];

            return (
              <figure key={date}>
                <div className={styles.reportPhoto}>
                  {src && <Image src={src} alt="" fill sizes="(max-width: 899px) 27vw, 14vw" />}
                </div>
                <figcaption>{date}</figcaption>
              </figure>
            );
          })}
        </div>
        <ul className={styles.reportChecklist} role="list">
          {reportChecklist.map(({ status, text }) => (
            <li key={text} data-status={status}>
              <span aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}
