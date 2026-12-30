import Image from "next/image";
import { assets } from "@/config/assets";
import { partners, projectQualities } from "@/data/home";
import { ButtonLink } from "@/components/ui/button-link";

export function ProjectsSection() {
  return (
    <section
      className="projects-section content-container section-space"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="section-heading grid">
        <h2 id="projects-title" className="display-heading">
          Spaces That Speak For Themselves
        </h2>
        <p>
          What every project we take up sets out to achieve, whether it is a home, a workplace, a
          resort or a hotel.
        </p>
      </div>
      <div className="project-grid grid grid-cols-5">
        {projectQualities.map((project, index) => (
          <article key={project.title}>
            <div
              className={`project-picture project-picture--${index}`}
              style={{ maskImage: `url(${assets.projectMask})` }}
            >
              <Image
                src={assets.projectImages[index]}
                width={280}
                height={395}
                sizes="(max-width: 767px) 75vw, 20vw"
                alt={project.title}
              />
            </div>
            <Image
              src={assets.rules.project}
              alt=""
              width={248}
              height={1}
              className="project-rule"
            />
            <h3>
              {project.titleLines.map((line) => (
                <span className="block" key={line}>
                  {line}
                </span>
              ))}
            </h3>
            <p>{project.description}</p>
          </article>
        ))}
      </div>
      <div className="projects-action flex justify-center">
        <ButtonLink href="/projects">Explore Projects</ButtonLink>
      </div>
    </section>
  );
}

export function PartnersSection({
  className = "",
  description = "Every Decofice home draws on a wider circle. We collaborate with architects, developers, local artists, master craftsmen and liaison partners across India, so each project carries regional knowledge, honest craft and the right local hands.",
}: { className?: string; description?: string } = {}) {
  return (
    <section
      className={`partners-section content-container section-space ${className}`}
      aria-labelledby="partners-title"
    >
      <div className="section-heading grid">
        <h2 id="partners-title" className="display-heading">
          Stronger together,
          <br />
          across states.
        </h2>
        <p>{description}</p>
      </div>
      <div className="partner-grid grid grid-cols-5">
        {partners.map((partner, index) => (
          <article key={partner.title}>
            <div
              className="partner-icon"
              style={{ maskImage: `url(${assets.partnerIcons[index]})` }}
            />
            <h3>{partner.title}</h3>
            <p>{partner.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
