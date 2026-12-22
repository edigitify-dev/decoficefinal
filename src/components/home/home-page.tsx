import { SiteFooter } from "@/components/layout/site-footer";
import { HeroSection } from "./sections/hero-section";
import { AboutSection } from "./sections/about-section";
import { DisciplinesSection } from "./sections/disciplines-section";
import { DesignStylesSection, PartnersSection, ProjectsSection } from "./sections/project-sections";
import { ConsultationSection, ServicesSection } from "./sections/services-section";
import { PhilosophySection, ProcessSection } from "./sections/process-section";
import { LocationsSection } from "./sections/locations-section";
import { TestimonialsSection } from "./sections/testimonials-section";
import { FaqSection } from "./sections/faq-section";
import { ContactSection } from "./sections/contact-section";

export function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <AboutSection initialExpanded />
        <DisciplinesSection />
        <ProjectsSection />
        <DesignStylesSection />
        <PartnersSection />
        <ServicesSection />
        <ConsultationSection />
        <ProcessSection />
        <PhilosophySection />
        <LocationsSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
