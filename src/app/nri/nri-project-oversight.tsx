import Image from "next/image";
import { ArrowUp } from "@/components/ui/button-link";
import { nriImages } from "./nri-images";
import styles from "./nri.module.css";

const surveillanceBenefits = [
  {
    title: "Your time, not ours",
    description: "Look in at any hour, without waiting for an update or a call.",
  },
  { title: "On your phone or laptop", description: "Wherever you are in the world." },
  {
    title: "Alongside your weekly report",
    description: "See the work as it happens, then read what was completed.",
  },
] as const;

const managementServices = [
  {
    title: "Approvals, city by city",
    description:
      "Sanction drawings, submissions and follow-up through to the completion certificate, with the authorities across our cities of operation.",
    icon: "M4.7 8a8.4 8.4 0 0 1 14.6 0m0 8a8.4 8.4 0 0 1-14.6 0M1.5 8h21v8h-21zM8.5 12l2.4 2.4 4.6-4.6 M7 6a7 7 0 0 1 10 0M7 18a7 7 0 0 0 10 0",
  },
  {
    title: "Milestone payments",
    description:
      "Each payment is released only after the stage it covers is verified and documented.",
    icon: "M5 20h5a4 4 0 0 0 0-8H7a3 3 0 0 1 0-6h10m1-4v6m0-6h4l-1.5 1.5L22 5h-4M4 20a1.5 1.5 0 1 0-3 0 1.5 1.5 0 1 0 3 0Zm11 0h2a3 3 0 0 0 0-6h-2",
  },
  {
    title: "Written change approval",
    description:
      "Every change to the design or materials is priced and needs your written approval before work goes ahead.",
    icon: "M7 2h8l4 4v2M7 2v17h6m2-17v4h4M5 5H3v17h13v-2M9.5 7h3M9.5 10h3M9.5 13h2m4 1.5 1.5 1.5 3-3m2.5 1.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 1 1 11 0Z",
  },
] as const;

const authorities = [
  { name: "MCD and DDA", region: "Delhi" },
  { name: "Noida Authority", region: "Noida" },
  { name: "DTCP Haryana", region: "Gurgaon and Sonipat" },
  { name: "MDDA", region: "Mussoorie Dehradun Development Authority, Dehradun" },
  {
    name: "District Development Authorities",
    region: "Nainital, Haldwani and Jim Corbett, Uttarakhand",
  },
  { name: "GMADA", region: "Mohali, Punjab" },
  { name: "Local bodies under KMBR", region: "Kerala corporations, municipalities and panchayats" },
  { name: "JDA", region: "Jaipur" },
  { name: "HMDA", region: "Hyderabad" },
] as const;

export function NriSiteSurveillance() {
  return (
    <section className={styles.surveillance} aria-labelledby="nri-surveillance-title">
      {nriImages.surveillance && (
        <Image
          src={nriImages.surveillance}
          alt=""
          fill
          sizes="100vw"
          className={styles.frameImage}
        />
      )}
      <div className="content-container">
        <h2 id="nri-surveillance-title" className={styles.heading}>
          Watch your home take
          <br className={styles.desktopBreak} /> shape, whenever you like
        </h2>
        <p className={styles.surveillanceDescription}>
          Your site is under complete surveillance, so you can look in on your home at the hour that
          suits you: morning coffee in Dubai, lunch in London or late evening in Toronto.
        </p>
        <ul className={styles.surveillanceBenefits} role="list">
          {surveillanceBenefits.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function NriProjectManagement() {
  return (
    <section className={styles.management} aria-labelledby="nri-management-title">
      <div className="content-container">
        <h2 id="nri-management-title" className={styles.heading}>
          Your Project.
          <br className={styles.desktopBreak} /> Managed with Clarity.
        </h2>
        <p className={styles.managementDescription}>
          From local approvals to payments and project changes, every important detail is documented
          and managed through a transparent process.
        </p>
        <ul className={styles.managementServices} role="list">
          {managementServices.map(({ title, description, icon }) => (
            <li key={title}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={icon} />
              </svg>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
        <details className={styles.authorities}>
          <summary>
            <span>View authorities across our operating regions</span>
            <span className={styles.authoritiesAction} aria-hidden="true">
              <span>View authorities</span>
              <ArrowUp />
            </span>
          </summary>
          <dl className={styles.authoritiesList}>
            {authorities.map(({ name, region }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{region}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </section>
  );
}
