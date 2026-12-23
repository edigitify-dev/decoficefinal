import Image from "next/image";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { OfficeSection } from "./office-section";
import { MeetingScheduler } from "./meeting-scheduler";
import { ContactIcon } from "./contact-icon";
import styles from "./contact-page.module.css";

const contactTeams = [
  {
    title: "New Projects",
    description:
      "Planning a home, workplace, resort or hotel? Our project team will take it from here.",
    links: [
      { label: "project@decofice.com", href: "mailto:project@decofice.com", icon: "mail" },
      { label: "+91 94038 91066", href: "tel:+919403891066", icon: "phone" },
    ],
  },
  {
    title: "WhatsApp",
    description: "For a quick conversation about a new project, message us directly.",
    links: [{ label: "+91 81786 94942", href: "https://wa.me/918178694942", icon: "whatsapp" }],
  },
  {
    title: "General Enquiries",
    description: "Questions, press requests or feedback. We read every message.",
    links: [{ label: "admin@decofice.com", href: "mailto:admin@decofice.com", icon: "mail" }],
  },
  {
    title: "Partnerships",
    description: "Architects, designers, consultants and vendors who would like to work with us.",
    links: [{ label: "partner@decofice.com", href: "mailto:partner@decofice.com", icon: "mail" }],
  },
  {
    title: "Client Support",
    description: "Already working with us? Our support team is here to help.",
    links: [{ label: "support@decofice.com", href: "mailto:support@decofice.com", icon: "mail" }],
  },
  {
    title: "Careers",
    description: "Think you belong here? Send your CV and portfolio.",
    links: [{ label: "career@decofice.com", href: "mailto:career@decofice.com", icon: "mail" }],
  },
] as const;

export function ContactPage({
  initialDate,
  heroImage,
}: {
  initialDate: string;
  heroImage?: string;
}) {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main-content">
        Skip to content
      </a>
      <section className={styles.hero} aria-label="Contact Decofice">
        <div className={styles.heroImageFrame} aria-hidden="true">
          {heroImage && (
            <Image src={heroImage} alt="" fill preload sizes="100vw" className={styles.heroImage} />
          )}
        </div>
        <SiteHeader sectionBaseHref="/" appearance="about" contactHref="#meeting" />
      </section>

      <main id="main-content">
        <section id="meeting" className={styles.meetingSection} aria-labelledby="contact-title">
          <h1 id="contact-title" className={styles.title}>
            <span>Every Great Space Begins</span> <span>With a Conversation</span>
          </h1>
          <p className={styles.introduction}>
            Whether you’re planning a home, workplace, resort or hotel, start with a 30-minute call
            with our architects. Book a convenient time below or connect directly with the right
            team.
          </p>
          <MeetingScheduler initialDate={initialDate} />
        </section>

        <section
          id="direct-contact"
          className={styles.directSection}
          aria-labelledby="direct-contact-title"
        >
          <div className={styles.directPanel}>
            <div className={styles.directHeading}>
              <h2 id="direct-contact-title">
                Write To Us
                <br />
                Directly
              </h2>
              <p>
                Prefer email or a call? Each address below reaches the team best placed to help you.
              </p>
            </div>
            <div className={styles.contactGrid}>
              {contactTeams.map(({ title, description, links }) => (
                <article key={title} className={styles.contactCard}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <ul className={styles.contactLinks}>
                    {links.map(({ label, href, icon }) => (
                      <li key={href}>
                        <a href={href}>
                          <ContactIcon name={icon} />
                          <span>{label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
        <OfficeSection />
      </main>
      <SiteFooter sectionBaseHref="/" contactHref="#meeting" />
    </div>
  );
}
