import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ContactSection } from "@/components/home/sections/contact-section";
import type { ProjectDetail } from "@/data/project-details";
import { ProjectGallery } from "./project-gallery";
import { ProjectMeetingCard } from "./project-meeting-card";

export function ProjectDetailPage({ project }: { project: ProjectDetail }) {
  const details = [
    ...(project.size ? [["Size", project.size]] : []),
    ["Type", project.type],
    ["Category", project.category],
    ...(project.scope ? [["Scope", project.scope]] : []),
    ...(project.architect ? [["Architect", project.architect]] : []),
  ];

  return (
    <div className="relative min-h-screen bg-paper text-ink">
      <a
        href="#main-content"
        className="fixed top-3 left-3 z-50 -translate-y-[180%] bg-ink px-5 py-3 text-paper focus:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader appearance="light" sectionBaseHref="/" activeHref="/projects" />
      <main
        id="main-content"
        className="px-(--gutter) pt-32 pb-16 sm:pt-[11.666667vw] sm:pb-[5.555556vw]"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-[2.777778vw]">
          <h1 className="font-cormorant text-[clamp(44px,10.5vw,64px)] leading-[1.1] font-bold sm:text-[6.666667vw]">
            {project.title}
          </h1>
          <ul
            aria-label="Project summary"
            className="flex flex-wrap gap-5 text-sm leading-normal text-ink/50 sm:gap-[1.388889vw] sm:text-[1.111111vw]"
          >
            <li>{project.type}</li>
            <li>{project.category}</li>
            {project.size && <li>{project.size}</li>}
          </ul>
        </div>

        <ProjectGallery title={project.title} photos={project.photos} />

        <section
          aria-label="About this project"
          className="mt-14 grid items-start gap-10 sm:mt-[12.5vw] sm:grid-cols-[664fr_480fr] sm:gap-[7.222222vw]"
        >
          <div className="space-y-6 text-base leading-normal sm:space-y-[1.666667vw] sm:text-[1.388889vw] sm:leading-[1.2]">
            {project.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <aside aria-labelledby="project-details-title">
            <h2
              id="project-details-title"
              className="text-2xl leading-[1.25] font-bold sm:text-[2.222222vw]"
            >
              Project Details
            </h2>
            <dl className="mt-6 sm:mt-[2.5vw]">
              {details.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-5 border-b border-[#969696] py-4 sm:gap-[1.666667vw] sm:py-[1.388889vw]"
                >
                  <dt className="text-xs leading-[1.3] uppercase sm:text-[0.833333vw]">{label}</dt>
                  <dd className="text-right text-sm leading-[1.3] font-semibold sm:text-[1.111111vw]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <ProjectMeetingCard />
          </aside>
        </section>
      </main>
      <ContactSection />
      <SiteFooter sectionBaseHref="/" />
    </div>
  );
}
