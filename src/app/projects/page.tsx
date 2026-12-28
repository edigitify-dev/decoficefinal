import type { Metadata } from "next";
import { ProjectsPage } from "@/components/projects/projects-page";
import { projectCategories } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects | Decofice",
  description:
    "Spaces that inspire. Explore Decofice's residential, interior, hospitality and commercial project library.",
};

export default async function Page({ searchParams }: PageProps<"/projects">) {
  const { category } = await searchParams;
  const initialCategory = projectCategories.find(({ name }) => name === category)?.name ?? "All";
  return <ProjectsPage key={initialCategory} initialCategory={initialCategory} />;
}
