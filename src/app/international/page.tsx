import type { Metadata } from "next";
import { ContactSection } from "@/components/home/sections/contact-section";
import { FaqSection } from "@/components/home/sections/faq-section";
import { TestimonialsSection } from "@/components/home/sections/testimonials-section";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ButtonLink } from "@/components/ui/button-link";
import { InternationalDeliverySections } from "./international-delivery-sections";
import { InternationalOverview } from "./international-overview";
import { InternationalStudioSection } from "./international-studio-section";
import styles from "./international.module.css";

export const metadata: Metadata = {
  title: "International Architecture & Interior Design | Decofice",
  description:
    "Bespoke private residences, boutique hotels and resorts across Asia, the Middle East, Europe and the West.",
};

const navigation = [
  {
    label: "What We Do",
    href: "/#services",
    links: [
      { label: "Services", href: "/#services" },
      { label: "Disciplines", href: "/#disciplines" },
      { label: "International", href: "/international" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "About Us", href: "/about-us" },
  { label: "Career", href: "/career" },
];

const regions = [
  {
    label: "Middle East",
    name: "The Gulf",
    countries: ["UAE", "Saudi Arabia", "Qatar"],
    description:
      "Architecture designed for heat, sun and arid conditions, with considered shading, materials and privacy.",
  },
  {
    label: "Asia Pacific",
    name: "Tropical Asia",
    countries: ["Maldives", "Indonesia", "Singapore"],
    description:
      "Climate-responsive spaces using natural ventilation, deep overhangs and materials suited to humidity.",
  },
  {
    label: "International",
    name: "The West",
    countries: ["UK", "USA", "Canada", "Australia"],
    description:
      "Homes shaped around local building practices, seasonal climates and individual lifestyles.",
  },
];

export default function InternationalPage() {
  return (
    <div className={styles.page}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <SiteHeader
        navigationItems={navigation}
        appearance="international"
        sectionBaseHref="/"
        contactHref="/contact-us"
      />
      <main id="main-content">
        <section className={styles.hero} aria-labelledby="international-title">
          <h1 id="international-title">
            Bespoke Architecture &amp;
            <br /> Design Worldwide
          </h1>
          <p>
            We design private residences, boutique hotels and resorts for clients across Asia, the
            Middle East, Europe and the West.
          </p>
          <ButtonLink href="/contact-us#meeting" className={styles.action}>
            Book A Discovery Call
          </ButtonLink>
        </section>

        <InternationalOverview />


        <section className={styles.places} aria-labelledby="places-title">
          <div className={styles.heading}>
            <h2 id="places-title">
              Design Shaped By
              <br /> Place
            </h2>
            <p>
              From tropical islands to arid landscapes and temperate climates, our architecture and
              interior design respond to local conditions, culture and lifestyle.
            </p>
          </div>
          <div className={styles.regionGrid}>
            {regions.map(({ label, name, countries, description }) => (
              <article key={name} className={styles.region}>
                <p className={styles.label}>{label}</p>
                <h3>{name}</h3>
                <ul className={styles.countries} aria-label={`Countries in ${name}`}>
                  {countries.map((country) => (
                    <li key={country}>{country}</li>
                  ))}
                </ul>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
        <InternationalStudioSection />
        <InternationalDeliverySections />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter sectionBaseHref="/" contactHref="/contact-us#meeting" />
    </div>
  );
}
