import Image from "next/image";
import { assets } from "@/config/assets";
import { partners, projectQualities } from "@/data/home";
import { ButtonLink } from "@/components/ui/button-link";

export function ProjectsSection() {
  return (
    <section
      className="projects-section section-space"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="section-heading content-container grid">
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

const styleRows = [
  ["Modern", "Contemporary", "Minimalist", "Japanese Inspired", "Tropical"],
  ["Vernacular", "Traditional Indian", "Classic", "Rustic"],
];

export function DesignStylesSection() {
  return (
    <section
      className="design-styles-section section-space relative overflow-hidden text-paper"
      aria-labelledby="styles-title"
    >
      <Image
        src={assets.stylesUnderlay}
        alt=""
        width={1476}
        height={984}
        className="styles-underlay"
        sizes="100vw"
      />
      <Image
        src={assets.styles}
        alt="A traditional Indian courtyard with carved stone columns and a garden"
        width={1440}
        height={1080}
        className="styles-background"
        sizes="100vw"
      />
      <div className="styles-shade" />
      <div className="styles-content relative text-center">
        <h2 id="styles-title" className="display-heading">
          Every style, designed with intent.
        </h2>
        <p>
          Decofice is a design-focused brand: every project starts with design, and every decision
          serves it.
        </p>
        <div className="style-rows">
          {styleRows.map((row, index) => (
            <ul key={index} className="flex flex-wrap items-center justify-center">
              {row.map((style, i) => (
                <li key={style} className="flex items-center">
                  <span className={style === "Traditional Indian" ? "featured-style" : ""}>
                    {style}
                  </span>
                  {i < row.length - 1 && (
                    <Image
                      src={assets.rules.style}
                      alt=""
                      width={22}
                      height={1}
                      className="style-divider"
                    />
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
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
