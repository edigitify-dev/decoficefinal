import Image from "next/image";
import { nriImages } from "./nri-images";
import styles from "./nri.module.css";

const updates = [
  {
    title: "Dated site photos and video",
    description: "See how the site has changed from one week to the next.",
  },
  {
    title: "A stage checklist",
    description: "See what’s completed, what’s next, and what needs your decision.",
  },
  {
    title: "Scheduled video walkthroughs",
    description: "Walk the site with your manager at a time that suits your time zone.",
  },
  {
    title: "One WhatsApp group with your manager",
    description: "Get your questions answered in one place, with your family included if you like.",
  },
] as const;

const reportDates = ["26 Nov", "27 Nov", "28 Nov"] as const;

export function NriWeeklyUpdates() {
  return (
    <section className={`content-container ${styles.weekly}`} aria-labelledby="nri-weekly-title">
      <div className={styles.weeklyCopy}>
        <h2 id="nri-weekly-title" className={styles.heading}>
          Weekly Updates
        </h2>
        <p>You always know what happened on site this week, without having to ask.</p>
        <ul>
          {updates.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
      <article className={styles.report} aria-labelledby="nri-report-title">
        <div className={styles.reportHeader}>
          <span>Sample</span>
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
            const photo = nriImages.weeklyReport[index];

            return (
              <figure key={date}>
                {photo && <Image src={photo} alt="" fill sizes="(max-width: 767px) 25vw, 13vw" />}
                <figcaption>{date}</figcaption>
              </figure>
            );
          })}
        </div>
        <ul className={styles.reportChecklist}>
          <li>Ground-floor internal plaster completed</li>
          <li>Electrical conduits and boxes fixed</li>
          <li>Next week · Flooring layout and marking</li>
          <li>Your decision · Approve bathroom tiles within 10 days</li>
        </ul>
      </article>
    </section>
  );
}
