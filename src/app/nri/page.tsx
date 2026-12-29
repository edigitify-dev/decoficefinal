import type { Metadata } from "next";
import Image from "next/image";
import { ContactSection } from "@/components/home/sections/contact-section";
import { FaqSection } from "@/components/home/sections/faq-section";
import { PartnersSection } from "@/components/home/sections/project-sections";
import { TestimonialsSection } from "@/components/home/sections/testimonials-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button-link";
import { WorkTimeline } from "@/components/ui/work-timeline";
import { statistics } from "@/data/home";
import { farmhouseImages } from "../farmhouse/farmhouse-images";
import { FarmhouseLocations } from "../farmhouse/farmhouse-locations";
import { FarmhouseServices } from "../farmhouse/farmhouse-services";
import farmhouseStyles from "../farmhouse/farmhouse.module.css";
import { nriImages } from "./nri-images";
import { NriOverview } from "./nri-overview";
import { NriProjectManagement, NriSiteSurveillance } from "./nri-project-oversight";
import { NriWeeklyUpdates } from "./nri-weekly-updates";
import styles from "./nri.module.css";

export const metadata: Metadata = {
  title: "Build Your Home in India, While You Live Abroad | Decofice",
  description:
    "Architecture, interiors and turnkey home construction in India for NRIs, with a dedicated project manager and weekly site updates.",
};

const navigation = [
  {
    label: "What We Do",
    href: "/#services",
    links: [
      { label: "Services", href: "/#services" },
      { label: "Disciplines", href: "/#disciplines" },
      { label: "Farmhouses", href: "/farmhouse" },
      { label: "For NRIs", href: "/nri" },
      { label: "International", href: "/international" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "About Us", href: "/about-us" },
  { label: "Career", href: "/career" },
] as const;

const steps = [
  {
    title: "Discovery call",
    description:
      "Your location, project type, size, scope and timeline, at a time that suits your time zone.",
  },
  {
    title: "Plot and document check",
    description: "We review the land records and confirm what can be built with the local team.",
  },
  {
    title: "Design in 3D",
    description: "See every room in a 3D walkthrough and approve the design online.",
  },
  {
    title: "Approvals",
    description: "We prepare the drawings for approval and coordinate with the local authority.",
  },
  {
    title: "Construction in stages",
    description: "Each stage is checked and documented before you release the next payment.",
  },
  {
    title: "Weekly reports",
    description: "Dated photos, video and a stage checklist arrive every week.",
  },
  {
    title: "Handover",
    description: "We close the snags, hand over the documents and give you the keys.",
  },
] as const;

const regions = [
  {
    title: "Luxury house construction in Kerala for NRIs",
    description:
      "Homes that open to light and breeze and stand up to the monsoon, with interiors made for family time.",
    image: nriImages.kerala,
    wide: true,
  },
  {
    title: "Luxury villa construction in Uttarakhand",
    description:
      "Hill homes and retreats around Dehradun, Nainital and Mukteshwar, built for slopes, cold winters and long views.",
    image: nriImages.uttarakhand,
    wide: false,
  },
  {
    title: "Luxury home builders in Delhi NCR",
    description:
      "Luxury kothis, villas and family homes across Delhi, Noida, Gurgaon and Sonipat, planned for city plots and large families.",
    image: nriImages.delhiNcr,
    wide: false,
  },
  {
    title: "Luxury kothi construction in Punjab",
    description: "Grand family kothis made for hosting, and for generations living under one roof.",
    image: nriImages.punjab,
    wide: true,
  },
] as const;

export default function NriPage() {
  return (
    <div className={styles.page}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <main id="main-content">
        <section className={styles.hero} aria-labelledby="nri-title">
          {nriImages.hero && (
            <Image
              src={nriImages.hero}
              alt=""
              fill
              preload
              sizes="100vw"
              className={styles.frameImage}
            />
          )}
          <SiteHeader
            appearance="about"
            navigationItems={navigation}
            sectionBaseHref="/"
            contactHref="/contact-us"
          />
          <p className={styles.eyebrow}>
            Home construction in India for NRIs and Indians living abroad
          </p>
          <h1 id="nri-title">
            Build Your Home In India,
            <br className={styles.desktopBreak} /> While You Live Abroad
          </h1>
          <p className={styles.heroDescription}>
            A boutique architecture and interior design firm creating luxury homes across 18 Indian
            cities, with complete turnkey delivery from design to handover, wherever you live.
          </p>
          <ButtonLink href="/contact-us#meeting" className={styles.action}>
            Book A Discovery Call
          </ButtonLink>
        </section>

        <NriOverview />

        <WorkTimeline
          id="nri-work"
          heading={
            <>
              How Decofice Builds
              <br /> Homes For NRIs
            </>
          }
          description="Seven simple stages. You make the decisions, we do the running around."
          steps={steps}
          className={styles.timeline}
        />

        <section
          className={`content-container ${styles.regions}`}
          aria-labelledby="nri-regions-title"
        >
          <h2 id="nri-regions-title" className={styles.heading}>
            Bespoke Homes for NRIs,
            <br className={styles.desktopBreak} /> Designed Around You
          </h2>
          <div className={styles.regionGrid}>
            {regions.map(({ title, description, image, wide }) => (
              <article key={title} className={styles.regionCard} data-wide={wide || undefined}>
                {image && (
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes={wide ? "86vw" : "(max-width: 767px) 100vw, 43vw"}
                    className={styles.frameImage}
                  />
                )}
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className={`content-container ${styles.projects}`}
          aria-labelledby="nri-projects-title"
        >
          <div>
            <h2 id="nri-projects-title">Bespoke luxury homes, designed and built</h2>
            <p>
              A glimpse of homes we have delivered, shared for inspiration. Yours begins on a blank
              page, designed around your family, your site and your budget.
            </p>
          </div>
          <div className={styles.projectPreview}>
            <div className={styles.projectStack} aria-hidden="true">
              {nriImages.projects.map((image, index) => (
                <span className={styles.projectFrame} key={index}>
                  {image && <Image src={image} alt="" fill sizes="(max-width: 767px) 64px, 7vw" />}
                </span>
              ))}
              <span className={styles.projectCount}>{statistics[0].value}</span>
            </div>
            <ButtonLink href="/projects" className={styles.action}>
              Explore Projects
            </ButtonLink>
          </div>
        </section>

        <NriWeeklyUpdates />
        <NriSiteSurveillance />
        <NriProjectManagement />

        <div className={farmhouseStyles.page}>
          <FarmhouseServices />
          <FarmhouseLocations image={farmhouseImages.locations} />
          <PartnersSection
            className={farmhouseStyles.partners}
            description="We collaborate with architects, developers, local artists, master craftsmen and liaison partners across India, bringing regional knowledge and honest craft to every project."
          />
        </div>
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter sectionBaseHref="/" contactHref="/contact-us" />
    </div>
  );
}
