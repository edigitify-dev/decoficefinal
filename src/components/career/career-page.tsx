import Image from "next/image";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CareerTeamSection } from "./team-section";
import { CareerValuesSection } from "./values-section";
import { CareerApplicationSection } from "./application-section";
import styles from "./career-page.module.css";

const departments = [
  "Architecture",
  "Interior Design",
  "Site Management",
  "Sales",
  "Marketing",
  "Finance",
  "Tech",
  "Management",
  "Operations",
] as const;

const benefits = [
  {
    title: "Learn From Industry Experts",
    description:
      "Work alongside architects, interior designers & engineers with real-world project experience.",
    image: {
      src: "/career/pexels-karola-g-4977345 1.png",
      alt: "Designers reviewing architectural plans and material samples together",
    },
    placement: styles.experts,
  },
  {
    title: "Design Beyond The Screen",
    description:
      "See your architectural and interior design ideas come to life through on-site execution.",
    image: null,
    placement: styles.design,
  },
  {
    title: "Trust Before Titles",
    description: "Take ownership, make decisions and grow through meaningful responsibilities.",
    image: {
      src: "/career/pexels-thirdman-7653999 1.png",
      alt: "A team member presenting ideas to colleagues in a meeting",
    },
    placement: styles.trust,
  },
  {
    title: "Range You Rarely Get Early",
    description: "Gain experience across luxury homes, resorts, hotels and commercial spaces.",
    image: null,
    placement: styles.range,
  },
  {
    title: "Experience Beyond The Desk",
    description: "Understand construction, materials and execution through hands-on site exposure.",
    image: {
      src: "/career/pexels-akoonie-38706750 1.png",
      alt: "A construction professional wearing a hard hat and safety vest on site",
    },
    placement: styles.experience,
  },
  {
    title: "Work Meant To Last",
    description:
      "Create timeless spaces through thoughtful architecture, quality materials & lasting design.",
    image: null,
    placement: styles.lasting,
  },
] as const;

export function CareerPage() {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main-content">
        Skip to content
      </a>
      <main id="main-content">
        <section className={styles.hero} aria-labelledby="career-title">
          <div className={styles.heroImageFrame} aria-hidden="true">
            <Image
              src="/career/Screenshot 2026-08-02 at 2.31.55 PM 1.png"
              alt=""
              fill
              preload
              sizes="100vw"
              className={styles.photograph}
            />
          </div>
          <SiteHeader sectionBaseHref="/" appearance="about" />

          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>Now Inviting Applications</p>
            <h1 id="career-title" className={styles.title}>
              <span>Your Best Work Should Be</span> <span>Something You Can Walk Into</span>
            </h1>
            <p className={styles.introduction}>
              <span>
                Decofice is an architecture and interior design firm behind 228+ projects across 18
                Indian cities.
              </span>{" "}
              <span>We’re a growing team seeking curious minds who care about the details.</span>
            </p>

            <div className={styles.departments}>
              <h2 className={styles.departmentsTitle}>Where You Could Fit</h2>
              <ul className={styles.departmentList}>
                {departments.map((department) => (
                  <li key={department}>{department}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.benefits} aria-labelledby="career-benefits-title">
          <div className={styles.benefitsHeading}>
            <h2 id="career-benefits-title">
              <span>Work That Changes</span> <span>How You See Spaces</span>
            </h2>
            <p>
              Join a growing architecture and interior design team where creative thinking,
              technical expertise and attention to detail come together to create exceptional
              spaces.
            </p>
          </div>

          <div className={styles.benefitGrid}>
            {benefits.map(({ title, description, image, placement }) => (
              <article
                key={title}
                className={`${styles.card} ${placement} ${image ? styles.imageCard : styles.textCard}`}
              >
                {image && (
                  <div className={styles.cardImageFrame}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 599px) calc(100vw - 94px), (max-width: 767px) calc(50vw - 81px), 24.45vw"
                      className={styles.photograph}
                    />
                  </div>
                )}
                <div className={styles.cardContent}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <CareerTeamSection />
        <CareerValuesSection />
        <CareerApplicationSection />
      </main>
      <SiteFooter sectionBaseHref="/" />
    </div>
  );
}
