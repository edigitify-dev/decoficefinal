import { SiteFooter } from "@/components/layout/site-footer";
import { HeroSection } from "./sections/hero-section";
import { AboutSection } from "./sections/about-section";
import { DisciplinesSection } from "./sections/disciplines-section";
import { PartnersSection, ProjectsSection } from "./sections/project-sections";
import { DesignStylesSection } from "./sections/design-styles-section";
import { ConsultationSection, ServicesSection } from "./sections/services-section";
import { PhilosophySection, ProcessSection } from "./sections/process-section";
import { LocationsSection } from "./sections/locations-section";
import { TestimonialsSection } from "./sections/testimonials-section";
import { FaqSection } from "./sections/faq-section";
import { ContactSection } from "./sections/contact-section";

export function HomePage() {
  return (
    <>
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <DisciplinesSection />
        <ProjectsSection />
        <DesignStylesSection />
        <PartnersSection />
        <ServicesSection
          className="home-services"
          background="light"
          architectureRises={false}
          constructionLabel="CONSTRUCTION"
          finalHoldFraction={0.24}
        />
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
