"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ContactSection } from "@/components/home/sections/contact-section";
import {
  projectCategories,
  projectPreviews,
  projectTypes,
  type ProjectCategory,
} from "@/data/projects";

export function ProjectsPage({ initialCategory = "All" }: { initialCategory?: ProjectCategory }) {
  const [category, setCategory] = useState<ProjectCategory>(initialCategory);
  const [projectType, setProjectType] = useState("All Types");

  const categoryProjects = projectPreviews.filter(
    (project) => category === "All" || project.category === category,
  );
  const projects = categoryProjects.filter(
    (project) => projectType === "All Types" || project.type === projectType,
  );
  const total =
    projectType === "All Types"
      ? (projectCategories.find((item) => item.name === category)?.total ?? projects.length)
      : projects.length;

  function selectCategory(nextCategory: ProjectCategory) {
    setCategory(nextCategory);
    setProjectType("All Types");
  }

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
        <p className="text-xs leading-normal font-semibold tracking-[0.15em] text-brand uppercase sm:text-[0.833333vw]">
          Library
        </p>
        <div className="mt-2 grid items-start gap-6 sm:mt-[0.555556vw] sm:grid-cols-[1.55fr_1fr] sm:gap-[8.333333vw]">
          <h1 className="font-sora text-[clamp(30px,8.2vw,44px)] leading-[1.2] font-bold sm:text-[4.444444vw]">
            Spaces That Inspire
          </h1>
          <p className="max-w-md text-base leading-[1.2] sm:text-[1.388889vw]">
            Homes, workplaces and hospitality spaces that reflect the ideas behind the projects we
            deliver.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-b border-ink/15 px-2 pb-5 sm:mt-[4.444444vw] sm:flex-row sm:items-center sm:justify-between sm:gap-[2.777778vw] sm:px-[0.694444vw] sm:pb-[1.666667vw]">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-x-5 gap-y-3 sm:gap-x-[1.388889vw] sm:gap-y-0"
          >
            {projectCategories.map(({ name, total }) => (
              <button
                key={name}
                type="button"
                aria-pressed={category === name}
                onClick={() => selectCategory(name)}
                className={`inline-flex items-baseline gap-2 text-sm leading-normal whitespace-nowrap transition-colors hover:text-ink sm:gap-[0.694444vw] sm:text-[1.111111vw] ${category === name ? "font-semibold text-ink" : "text-[#858585]"}`}
              >
                {name}
                <span className="text-xs font-normal text-[#b2b2b2] sm:text-[0.972222vw]">
                  {total}
                </span>
              </button>
            ))}
          </div>

          <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-start sm:gap-[1.388889vw]">
            <div className="relative">
              <label className="sr-only" htmlFor="project-type">
                Filter by project type
              </label>
              <select
                id="project-type"
                value={projectType}
                onChange={(event) => setProjectType(event.target.value)}
                className="h-10 appearance-none rounded-full border border-ink/20 bg-transparent py-1 pr-9 pl-3 text-sm leading-normal text-[#858585] sm:h-[2.222222vw] sm:py-0 sm:pr-[2.777778vw] sm:pl-[0.833333vw] sm:text-[1.111111vw]"
              >
                <option>All Types</option>
                {projectTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-3 size-3 -translate-y-1/2 text-brand sm:right-[1.111111vw] sm:size-[1.111111vw]"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="m4 6 4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <p
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="text-xs leading-normal whitespace-nowrap text-[#b2b2b2] sm:text-[0.972222vw]"
            >
              Showing {projects.length} of {total}
            </p>
          </div>
        </div>

        <section aria-label="Project library" className="mt-10 sm:mt-[5.833333vw]">
          {projects.length ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-4 sm:gap-x-[1.666667vw] sm:gap-y-[2.222222vw]">
              {projects.map((project, index) => (
                <article key={project.id}>
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`View ${project.title} project`}
                    className="block"
                  >
                    <div className="relative aspect-[296/374] overflow-hidden rounded-xl bg-[#d8dad6] sm:rounded-[0.833333vw]">
                      {project.image && (
                        <Image
                          src={project.image}
                          alt={project.alt}
                          fill
                          preload={index < 4}
                          className="object-cover object-center"
                          sizes="(max-width: 639px) 44vw, 20.555556vw"
                        />
                      )}
                    </div>
                    <h2 className="mt-2 text-sm leading-[1.3] font-semibold sm:mt-[0.555556vw] sm:text-[1.388889vw]">
                      {project.title}
                    </h2>
                    <p className="text-xs leading-[1.4] sm:text-[1.111111vw]">{project.type}</p>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex min-h-64 flex-col items-center justify-center gap-4 px-6 text-center">
              <h2 className="font-sora text-2xl font-semibold">No projects match these filters</h2>
              <p className="max-w-md text-base text-ink/60">
                Choose another category or project type to explore more spaces.
              </p>
              <button
                type="button"
                onClick={() => selectCategory("All")}
                className="rounded-full bg-ink px-6 py-3 text-sm text-paper transition-colors hover:bg-brand"
              >
                View all projects
              </button>
            </div>
          )}
        </section>
      </main>
      <ContactSection />
      <SiteFooter sectionBaseHref="/" />
    </div>
  );
}
