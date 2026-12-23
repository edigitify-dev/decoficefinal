import type { Metadata } from "next";
import { ProjectsPage } from "@/components/projects/projects-page";

export const metadata: Metadata = {
  title: "Projects | Decofice",
  description:
    "Spaces that inspire. Explore Decofice's residential, interior, hospitality and commercial project library.",
};

export default function Page() {
  return <ProjectsPage />;
}
