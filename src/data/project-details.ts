import { featuredProjects, type Project } from "./projects";

export type ProjectPhoto = {
  src?: string;
  alt: string;
  fit?: "cover" | "contain";
};

export type ProjectDetail = Omit<Project, "id"> & {
  size?: string;
  scope?: string;
  architect?: string;
  paragraphs: readonly string[];
  photos: readonly ProjectPhoto[];
};

function gallery(
  slug: string,
  captions: readonly string[],
  drawings: readonly number[] = [],
): ProjectPhoto[] {
  return captions.map((alt, index) => ({
    src: `/projects/${slug}/${String(index + 1).padStart(2, "0")}.webp`,
    alt,
    ...(drawings.includes(index + 1) ? { fit: "contain" as const } : {}),
  }));
}

type ImportedDetails = Pick<
  ProjectDetail,
  "size" | "scope" | "architect" | "paragraphs" | "photos"
>;

// Verified against the first four entries at decofice.com/featuredproject.
// Descriptions summarize the published project narratives; photos follow source gallery order.
const importedDetails: Record<string, ImportedDetails> = {
  "orchard-house": {
    size: "10,000 sq.ft.",
    scope: "Design + Execution",
    architect: "DADA Partners",
    paragraphs: [
      "Orchard House occupies the southwest corner of an acre of mature mango trees. Its Vastu-led plan preserves the orchard and arranges the home around three northern courts: an entrance court, a tree court and a pool court. Rough grey sandstone walls establish boundaries while allowing the landscape to remain the focus.",
      "An enclosed approach opens into a gallery connecting the drawing and family rooms. Bedrooms sit in the western wing, while a double-height staircase leads to an upper lounge overlooking the trees. Terraces and pivoting timber screens extend the north-facing bedrooms outdoors. Steel, timber, glass and stone connect the interiors to the orchard without overwhelming it.",
    ],
    photos: gallery("orchard-house", [
      "Orchard House pool courtyard with a mature tree and stone boundary walls",
      "The entrance gate framed by sandstone walls and trees",
      "A broad lawn and mature mango trees in front of the residence",
      "The courtyard pool beside the glazed ground-floor rooms",
      "Illuminated entrance walls and the house under a night sky",
      "A tall tree beside the illuminated courtyard windows at night",
      "The lit entrance and approach beneath the moon",
      "The entrance pavilion and landscaped approach at dusk",
      "The courtyard tree and timber-screened upper floor at night",
      "A timber-ceilinged room looking out into the tree canopy",
      "The glazed upper lounge and courtyard tree at dusk",
      "A stone-lined bathroom with a bath beneath the window",
      "An upper terrace with pivoting timber screens and garden views",
      "A long glazed corridor with views into the garden",
      "A bedroom opening onto a shaded terrace among the trees",
      "An open staircase beside the double-height living area",
      "A narrow stone passage through the landscaped entrance walls",
      "The paved courtyard and glass doors of the family spaces",
      "Timber screens and the stone-lined approach beside the house",
      "The garden courtyard with mature trees and outdoor seating",
      "A mature mango tree in front of the upper-floor timber screens",
      "The lawn and glazed ground floor beneath the orchard canopy",
      "The planted entrance court beside the timber-screened facade",
      "A narrow paved passage framed by stone walls",
      "The sheltered entry with glazed doors and surrounding planting",
    ]),
  },
  "house-on-the-hills": {
    size: "10,000 sq.ft.",
    scope: "Architecture + Construction",
    architect: "Arun Nalapat",
    paragraphs: [
      "This hilltop retreat in Kerala takes its character from the surrounding landscape. Grey and brown finishes allow the building to sit quietly among the greenery. The plan opens through its centre, bringing planted outdoor spaces into the home and connecting the different rooms to the terrain.",
      "Deep timber overhangs shelter the terraces from monsoon rain. Large windows, restrained interior finishes and generous covered outdoor areas keep attention on the hillside views. Living spaces and bedrooms share this close relationship with the outdoors, creating a calm getaway shaped around privacy, shade and the natural setting.",
    ],
    photos: gallery(
      "house-on-the-hills",
      [
        "The covered pool terrace overlooking a misty hillside in Kerala",
        "The low roof and garden-facing exterior of the hilltop residence",
        "Stone steps rising through planting beside the house",
        "The illuminated infinity pool and covered living terrace at night",
        "The garden and long roof overhang after dark",
        "Night-time view of the glazed rooms and sheltered terrace",
        "A bedroom seating area with floor-to-ceiling landscape views",
        "A bedroom opening toward the hillside through large windows",
        "The dining area with a timber ceiling and views through the home",
        "A glass-lined shower overlooking surrounding greenery",
        "A spacious bedroom with timber finishes and garden views",
        "The living room beneath a timber ceiling with garden-facing glazing",
        "A shaded passage along the pool and garden edge",
        "Outdoor seating beside the infinity pool beneath a deep overhang",
        "Architectural site plan showing the house within its hillside plot",
        "Architectural section showing the building across the sloping site",
      ],
      [15, 16],
    ),
  },
  magnolias: {
    size: "10,000 sq.ft.",
    scope: "Design + Execution",
    architect: "Rohit Kapoor",
    paragraphs: [
      "Magnolias brings together open living, dining and bar spaces with a media room, a study that also accommodates yoga, and three en-suite bedrooms. A largely monochrome palette is softened by curved forms, olive accents and gold details. A suspended fireplace creates separation while retaining the openness of the apartment.",
      "White seating and textured fabrics define the main living room, while a semicircular bar makes use of a compact corner. The main bedroom combines steel-grey finishes with a leather-panelled wall concealing the dressing room and bathroom. Carefully chosen lighting, furniture and materials give each room its own character within a consistent interior palette.",
    ],
    photos: gallery("magnolias", [
      "White curved seating, artwork and indoor plants in the main living room",
      "The bright living area with a textured coffee table and curved sofas",
      "The suspended fireplace between the living and dining spaces",
      "A planted balcony with outdoor seating and high-rise views",
      "The curved bar nook with decorative lighting and patterned finishes",
      "A media wall and bookshelves beside the passage",
      "A grey lounge chair and side table against a panelled wall",
      "The media lounge with grey seating and a detailed coffee table",
      "The compact kitchen with integrated appliances and pale cabinetry",
      "A blue sideboard beneath a panelled wall",
      "The main bedroom with a grey bed and upholstered wall panels",
      "A long interior passage framed by mirrors and doorways",
      "The living room with white sofas, indoor palms and gold lighting",
      "A bedroom dressing area with mirrors and a marble counter",
      "A closer view of the curved white living-room furniture",
      "The dining space seen past the freestanding fireplace",
      "The dining table and chairs with layered lighting and wall finishes",
    ]),
  },
  "courtyard-house": {
    size: "10,010 sq.ft.",
    scope: "Architecture + Construction",
    architect: "Rushi & Tattva",
    paragraphs: [
      "Courtyard House brings two matching family homes together on adjoining plots. A Vastu-led master plan connects them through a central garden, private planted areas and a shared driveway. Exposed concrete, brick and brown Kota stone give the buildings a material palette that complements the landscape.",
      "Each home centres on its own Brahmasthan courtyard, enclosed on three sides and screened to the north. Living, dining and kitchen spaces line up with views into these courts and gardens. The ground floor also accommodates formal sitting areas and a main bedroom suite. Brick surfaces, artwork based on the master plan and a custom rug introduce warmth and detail to the concrete interiors.",
    ],
    photos: gallery(
      "courtyard-house",
      [
        "Brick and exposed concrete exterior volumes surrounding the garden",
        "A sheltered entrance passage with timber doors and garden views",
        "The stair landing beside an exposed brick wall",
        "A sitting area with pale seating and timber-framed glazing",
        "The polished floor and courtyard-facing window of the living area",
        "The family living room with orange seating and an exposed brick wall",
        "The planted courtyard and covered walkways illuminated at night",
        "The paired homes and garden seen at dusk",
        "The entrance garden between concrete and brick building volumes",
        "A chair beside full-height glazing overlooking the courtyard",
        "The courtyard and upper-level walkway in the evening",
        "The central garden and timber entrance doors",
        "A view across the driveway toward the landscaped frontage",
        "The concrete facade above a sheltered courtyard entrance",
        "The main entrance, garden and lit rooms at dusk",
        "The two residences seen across the shared landscaped plot",
        "The brick and concrete facade with planted garden edges",
        "Architectural floor plans showing both courtyard homes",
        "An open living area looking into the garden",
        "Architectural section through the courtyard residence",
        "Architectural elevation showing the building and landscape",
      ],
      [18, 20, 21],
    ),
  },
};

export const projectDetails: readonly ProjectDetail[] = Object.values(featuredProjects).map(
  (project) => ({
    ...project,
    ...(importedDetails[project.slug] ?? {
      paragraphs: [project.alt + "."],
      photos: [{ src: project.image, alt: project.alt }],
    }),
  }),
);

export function getProjectBySlug(slug: string) {
  return projectDetails.find((project) => project.slug === slug);
}
