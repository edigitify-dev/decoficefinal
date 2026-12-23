export const projectCategories = [
  { name: "All", total: 159 },
  { name: "Residential", total: 109 },
  { name: "Residential Interiors", total: 37 },
  { name: "Hospitality", total: 5 },
  { name: "Commercial", total: 8 },
] as const;

export type ProjectCategory = (typeof projectCategories)[number]["name"];
export type ProjectType = "Bungalow" | "Apartment" | "Villa" | "Farmhouse" | "Cafe";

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
    image: "/projects/orchard-house/01.webp",
    alt: "A tree growing beside the pool courtyard and stone walls at Orchard House",
  },
  magnolias: {
    slug: "magnolias",
    title: "Magnolias",
    type: "Apartment",
    category: "Residential Interiors",
    image: "/projects/magnolias/01.webp",
    alt: "White curved sofas, artwork and indoor plants in the Magnolias living room",
  },
  hills: {
    slug: "house-on-the-hills",
    title: "House on the Hills",
    type: "Villa",
    category: "Residential",
    image: "/projects/house-on-the-hills/01.webp",
    alt: "A covered terrace and infinity pool overlooking a misty hillside",
  },
  courtyard: {
    slug: "courtyard-house",
    title: "Courtyard House",
    type: "Farmhouse",
    category: "Residential",
    image: "/projects/courtyard-house/01.webp",
    alt: "Brick and exposed concrete volumes set among landscaped gardens at Courtyard House",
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

// The first row follows the source featured-project order. Remaining preview entries are retained.
const previewOrder = [
  "orchard",
  "hills",
  "magnolias",
  "courtyard",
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

export const projectTypes: readonly ProjectType[] = [
  "Bungalow",
  "Apartment",
  "Villa",
  "Farmhouse",
  "Cafe",
];
