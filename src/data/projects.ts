export const projectCategories = [
  { name: "All", total: 159 },
  { name: "Residential", total: 109 },
  { name: "Residential Interiors", total: 37 },
  { name: "Hospitality", total: 5 },
  { name: "Commercial", total: 8 },
] as const;

export type ProjectCategory = (typeof projectCategories)[number]["name"];
export type ProjectType = "Bungalow" | "Apartment" | "Villa" | "Cafe";

export type Project = {
  id: string;
  slug: string;
  title: string;
  type: ProjectType;
  category: Exclude<ProjectCategory, "All">;
  image?: string;
  alt: string;
};

export const featuredProjects: Record<string, Omit<Project, "id">> = {
  orchard: {
    slug: "orchard-house",
    title: "Orchard House",
    type: "Bungalow",
    category: "Residential",
    // Add the original interior photograph when it is supplied.
    image: undefined,
    alt: "A warm living room with a long sofa and views into a garden",
  },
  magnolias: {
    slug: "magnolias",
    title: "Magnolias",
    type: "Apartment",
    category: "Residential Interiors",
    image: undefined,
    alt: "An apartment living room with warm finishes and panoramic windows",
  },
  hills: {
    slug: "house-on-the-hills",
    title: "House on the Hills",
    type: "Villa",
    category: "Residential",
    image: undefined,
    alt: "A light-filled villa interior with curved seating and floor-to-ceiling windows",
  },
  uncafe: {
    slug: "uncafe",
    title: "Uncafe",
    type: "Cafe",
    category: "Hospitality",
    image: "/about/image 122.png",
    alt: "A planted cafe walkway between warm timber walls and garden-facing windows",
  },
};

// Preview cards and catalogue totals follow the supplied UI until the full catalogue is supplied.
const previewOrder = [
  "orchard",
  "magnolias",
  "hills",
  "uncafe",
  "hills",
  "uncafe",
  "orchard",
  "magnolias",
  "magnolias",
  "orchard",
  "hills",
  "uncafe",
];

export const projectPreviews: Project[] = previewOrder.map((key, index) => ({
  ...featuredProjects[key],
  id: `${key}-${index}`,
}));

export const projectTypes: readonly ProjectType[] = ["Bungalow", "Apartment", "Villa", "Cafe"];
