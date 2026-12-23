export const teams = [
  {
    number: "01",
    title: "Design",
    description: "Shapes every space through thoughtful planning and design.",
    disciplines: ["Architecture", "Interior Design", "Structural & MEP", "3D Visualisation"],
  },
  {
    number: "02",
    title: "Operations",
    description: "Transforms designs into built spaces through coordinated execution.",
    disciplines: [
      "Project Management",
      "Procurement",
      "Civil & Site Engineering",
      "Quality Control",
    ],
  },
  {
    number: "03",
    title: "Business & Support",
    description: "Keeps projects, client relationships and business operations aligned.",
    disciplines: [
      "Business Development",
      "Client Coordination",
      "HR & Administration",
      "Accounts & Finance",
    ],
  },
] as const;

export const principles = [
  {
    number: "01",
    title: "Start from the site, never a template",
    description: "Every project responds to its context, climate and the people who will use it.",
    image: "/about/samuel-regan-asante-g9A2llpDObU-unsplash 1.png",
    alt: "Construction cranes and buildings on a city development site at dusk",
  },
  {
    number: "02",
    title: "It must work before it impresses",
    description: "Function, practicality and thoughtful planning come before appearances.",
    image: "/about/image 144.png",
    alt: "A sculptural contemporary building with a sweeping curved facade",
  },
  {
    number: "03",
    title: "Finish it. Fix it. Own it.",
    description: "We take responsibility for the details, execution and final outcome.",
    image: "/about/image 145.png",
    alt: "An ornate interior with marble columns, gilded details and vaulted arches",
  },
] as const;

export const environmentalGoals = [
  {
    value: "40%",
    label: "Target by 2030",
    title: "Fewer site pollutants",
    description: "Through low-emission materials and careful control of dust and fumes on site.",
  },
  {
    value: "25%",
    label: "Target by 2030",
    title: "Less water used",
    description: "Through efficient site practices, water reuse and water-saving fixtures.",
  },
  {
    value: "50%",
    label: "Target by 2030",
    title: "Less material wasted",
    description: "Through precise quantity planning, reuse and recycling.",
  },
] as const;

export const peopleInitiatives = [
  {
    value: "76",
    label: "Children in school",
    title: "Education",
    description:
      "Schooling and support for the children of construction workers, so the next generation can start further ahead.",
  },
  {
    value: "310+",
    label: "People trained",
    title: "Skills and financial literacy",
    description:
      "Training that opens the door to better jobs and better wages, and the confidence to manage them well.",
  },
  {
    value: "Care",
    label: "For women on site",
    title: "Health and hygiene",
    description:
      "Hygiene essentials, medical assistance and financial aid for the women who work on our sites.",
  },
] as const;
