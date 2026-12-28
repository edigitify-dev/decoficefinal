import type { Metadata } from "next";
import Image from "next/image";
import { ContactSection } from "@/components/home/sections/contact-section";
import { FaqSection } from "@/components/home/sections/faq-section";
import { PartnersSection } from "@/components/home/sections/project-sections";
import { TestimonialsSection } from "@/components/home/sections/testimonials-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ButtonLink } from "@/components/ui/button-link";
import { assets } from "@/config/assets";
import { statistics } from "@/data/home";
import { farmhouseImages } from "./farmhouse-images";
import { FarmhouseLocations } from "./farmhouse-locations";
import { FarmhouseServices } from "./farmhouse-services";
import styles from "./farmhouse.module.css";

export const metadata: Metadata = {
  title: "Luxury Farmhouse Architects in Delhi NCR & India | Decofice",
  description:
    "Luxury farmhouse architecture, interiors, landscape design and turnkey construction across Delhi NCR and India.",
};

const contactHref = "/contact-us#meeting";
const navigation = [
  {
    label: "What We Do",
    href: "/#services",
    links: [
      { label: "Services", href: "/#services" },
      { label: "Disciplines", href: "/#disciplines" },
      { label: "Farmhouses", href: "/farmhouse" },
      { label: "International", href: "/international" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "About Us", href: "/about-us" },
  { label: "Career", href: "/career" },
] as const;

const farmhouseStats = [
  statistics[0],
  statistics[1],
  { value: statistics[2].value, label: "Cities of Operation" },
  { value: "02+", label: "Office Locations" },
];

const estateFeatures = [
  {
    title: "The main residence",
    description:
      "The heart of the estate, with living rooms that open to the lawns and suites that stay quiet.",
    src: farmhouseImages.residence,
    alt: "A planted garden between glass and timber walls",
  },
  {
    title: "Pool & outdoor living",
    description:
      "Pool pavilions, decks and event lawns, shaped around water, shade and evening light.",
    src: farmhouseImages.pool,
    alt: "The farmhouse pool and outdoor living area",
  },
  {
    title: "Landscape & orchards",
    description: "Lawns, orchards and native planting designed alongside the architecture.",
    src: farmhouseImages.landscape,
    alt: "Farmhouse landscaping and orchards",
  },
  {
    title: "Farmhouse interiors",
    description: "Joinery, lighting, materials and furnishing, resolved across every building.",
    src: farmhouseImages.interiors,
    alt: "The farmhouse interior",
  },
] as const;

const benefits = [
  {
    question: "A farmhouse means many buildings and many people to manage.",
    title: "One firm. One responsibility.",
    description:
      "Architecture, interiors, landscape and construction with one team, and one point of contact for the whole estate.",
    icon: assets.partnerIcons[0],
  },
  {
    question: "I want the house to belong to the land, not sit on it.",
    title: "Designed around your land.",
    description:
      "Every plan begins with your acreage, its trees, views and light. Nothing comes from a template.",
    icon: assets.partnerIcons[1],
  },
  {
    question: "What if the finished house drifts from the design?",
    title: "What you approve is what gets built.",
    description:
      "The team that draws your farmhouse builds it, so every approved detail arrives on site intact.",
    icon: assets.partnerIcons[4],
  },
  {
    question: "I live in the city. How will I keep track of the site?",
    title: "Complete site surveillance.",
    description: "Watch your farmhouse take shape from anywhere, with clear milestones.",
    icon: assets.partnerIcons[3],
  },
] as const;

export default function FarmhousePage() {
  return (
    <div className={styles.page}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <main id="main-content">
        <section className={styles.hero} aria-labelledby="farmhouse-title">
          {farmhouseImages.hero && (
            <Image
              src={farmhouseImages.hero}
              alt=""
              fill
              preload
              sizes="100vw"
              className={styles.heroImage}
            />
          )}
          <SiteHeader
            appearance="about"
            navigationItems={navigation}
            sectionBaseHref="/"
            contactHref="/contact-us"
          />
          <div className={styles.heroCopy}>
            <p className={styles.heroLabel}>
              Luxury farmhouse architects in Delhi NCR &amp; across India
            </p>
            <h1 id="farmhouse-title">
              Farmhouses That Belong To
              <br className={styles.desktopBreak} /> The Land They Stand On
            </h1>
            <p className={styles.heroDescription}>
              Decofice designs and builds luxury farmhouses across Delhi NCR, Chandigarh, Jaipur,
              Dehradun, Kerala and beyond, offering turnkey architecture, interiors, landscaping and
              construction under one roof.
            </p>
            <ButtonLink href={contactHref} className={styles.heroAction}>
              Book A Discovery Call
            </ButtonLink>
          </div>
        </section>

        <section className={styles.stats} aria-label="Decofice in numbers">
          <dl className="content-container">
            {farmhouseStats.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="farmhouse-estate-title">
          <div className={`content-container ${styles.estateHeading}`}>
            <h2 id="farmhouse-estate-title">
              Every Acre,
              <br className={styles.desktopBreak} /> Considered
            </h2>
            <p>
              A farmhouse is an estate, not a single building. We design every part of it as one
              composed whole.
            </p>
          </div>
          <ProjectGallery title="Farmhouse estate" layout="feature" photos={estateFeatures} />
        </section>

        <PartnersSection
          className={styles.partners}
          description="We collaborate with architects, developers, local artists, master craftsmen and liaison partners across India, bringing regional knowledge and honest craft to every project."
        />

        <FarmhouseLocations image={farmhouseImages.locations} />

        <section className={styles.benefits} aria-labelledby="farmhouse-benefits-title">
          <h2 id="farmhouse-benefits-title">
            Why farmhouse owners choose
            <br className={styles.desktopBreak} /> a turnkey design-build firm
          </h2>
          <p>Answered before the first brick is laid.</p>
          <div className={styles.benefitGrid}>
            {benefits.map(({ question, title, description, icon }) => (
              <article key={title}>
                <span
                  className={styles.benefitIcon}
                  style={{ maskImage: `url(${icon})` }}
                  aria-hidden="true"
                />
                <p className={styles.benefitQuestion}>“{question}”</p>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <FarmhouseServices />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter sectionBaseHref="/" contactHref="/contact-us" />
    </div>
  );
}
