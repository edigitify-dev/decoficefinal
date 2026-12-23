"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./career-page.module.css";

const careerEmail = "career@decofice.com";
const emailSubject = "Job Application - [Your Role] - [Your Name]";
const emailHref = `mailto:${careerEmail}?subject=${encodeURIComponent(emailSubject)}`;

export function CareerApplicationSection() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (copyStatus !== "copied") return;
    const timeout = window.setTimeout(() => setCopyStatus("idle"), 3000);
    return () => window.clearTimeout(timeout);
  }, [copyStatus]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(careerEmail);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className={styles.applicationSection}
      aria-labelledby="career-application-title"
    >
      <div className={styles.applicationImageFrame} aria-hidden="true">
        <Image
          src="/career/image 148.png"
          alt=""
          fill
          sizes="100vw"
          className={styles.photograph}
        />
      </div>
      <div className={styles.applicationIntroduction}>
        <h2 id="career-application-title">
          Think You
          <br />
          Belong Here?
        </h2>
        <p>
          We do not hire often, and never for numbers. If this sounds like the place you have been
          looking for, send us your CV and portfolio, and tell us what you would bring.
        </p>
      </div>

      <div className={styles.applicationCard}>
        <p className={styles.applicationEyebrow}>By Email</p>
        <h3>Email Your CV &amp; Portfolio</h3>
        <div className={styles.emailRow}>
          <a href={emailHref}>{careerEmail}</a>
          <button type="button" onClick={copyEmail} aria-label="Copy email address">
            {copyStatus === "copied" ? "Copied" : "Copy"}
          </button>
        </div>
        <p role="status" className={copyStatus === "error" ? styles.copyError : "sr-only"}>
          {copyStatus === "copied"
            ? "Email address copied."
            : copyStatus === "error"
              ? "Couldn’t copy. Select the email address to copy it."
              : ""}
        </p>
        <ul className={styles.applicationChecklist}>
          <li>Your CV (PDF)</li>
          <li>Your portfolio file or link (for design and architecture roles)</li>
          <li>The role or discipline you are interested in</li>
          <li>What you would bring to Decofice</li>
        </ul>
        <p className={styles.applicationSubject}>
          Subject line: <strong>{emailSubject}</strong>
        </p>
        <a href={emailHref} className={styles.emailButton}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <rect x="2" y="4" width="16" height="12" rx="1.5" />
            <path d="m3 5 7 5 7-5" />
          </svg>
          Write An Email
        </a>
      </div>
    </section>
  );
}
