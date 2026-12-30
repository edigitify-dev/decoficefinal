import { assets } from "@/config/assets";

export const statistics = [
  { value: "228+", label: "Projects Delivered" },
  { value: "180+", label: "Clients Served" },
  { value: "18+", label: "Cities in India" },
  { value: "32+", label: "International Projects" },
] as const;

export const disciplines = [
  {
    title: "Residential",
    image: assets.residential,
    keyword: "Luxury villa, kothi and farmhouse architects",
    description:
      "Luxury homes, villas, kothis and farmhouses, designed and built as one. Architecture, interiors and turnkey construction for families across 18 cities in India.",
    cta: "Explore residential",
    href: "https://www.decofice.com/residential",
    imageClass: "residential",
  },
  {
    title: "Commercial",
    image: assets.commercial,
    keyword: "Office and retail interior design and build",
    description:
      "Offices and retail spaces planned around how your team works and how your brand is experienced, delivered design and build.",
    cta: "Explore commercial",
    href: "https://commercial.decofice.com",
    imageClass: "commercial",
  },
  {
    title: "Resorts & Hotels",
    image: assets.hospitality,
    keyword: "Resort architects and hotel interior designers",
    description:
      "Experience-led resorts and boutique hotels, designed and built turnkey, with collaborations that help owners lease to established hotel chains.",
    cta: "Explore resorts and hotels",
    href: "https://resort.decofice.com",
    imageClass: "hospitality",
  },
  {
    title: "Weekend Homes",
    image: assets.disciplineWeekend,
    keyword: "Farmhouse, hill and weekend home design",
    description:
      "Second homes in the hills, the countryside and by the coast, designed for slow weekends, and for rental income when you are away.",
    cta: "Explore weekend homes",
    href: "https://www.decofice.com/second-home",
    imageClass: "weekend",
  },
  {
    title: "For NRIs & Indians Abroad",
    image: assets.disciplineNri,
    keyword: "NRI home construction in India",
    description:
      "Build your home in India while you live abroad, with one dedicated project manager, weekly updates, site surveillance and milestone payments.",
    cta: "Building from abroad",
    href: "https://www.decofice.com/nri",
    imageClass: "nri",
  },
  {
    title: "Global Design Consultation",
    image: assets.disciplineInternational,
    keyword: "International architecture and interior design",
    description:
      "Bespoke architecture and interior design for private residences, boutique hotels and resorts worldwide, delivered as a complete design package.",
    cta: "Explore international",
    href: "https://www.decofice.com/international",
    imageClass: "international",
  },
] as const;

export const projectQualities = [
  {
    title: "Light, Planned In",
    titleLines: ["Light, Planned", "In"],
    description: "Daylight and views considered from the first sketch.",
  },
  {
    title: "Calm, Generous Rooms",
    titleLines: ["Calm, Generous", "Rooms"],
    description: "Proportion and flow that make a space feel effortless.",
  },
  {
    title: "Indoors Meets Outdoors",
    titleLines: ["Indoors Meets", "Outdoors"],
    description: "Courtyards, gardens and terraces designed with the building.",
  },
  {
    title: "Materials That Age Well",
    titleLines: ["Materials That Age", "Well"],
    description: "Honest finishes chosen to last, not just to impress.",
  },
  {
    title: "Built As Designed",
    titleLines: ["Built As", "Designed"],
    description: "Drawings carried through to site, detail by detail.",
  },
] as const;

export const partners = [
  { title: "Architects", description: "COA-registered architects." },
  {
    title: "Developers",
    description: "Shared ambition and scale, from land to finished community.",
  },
  {
    title: "Local Artists",
    description: "Murals, sculpture and handmade pieces that give each home its soul.",
  },
  {
    title: "Master Craftsmen",
    description: "Stone, wood, metal and lime, worked with traditional skill and care.",
  },
  {
    title: "Liaison Partners",
    description:
      "Approvals and permissions handled locally, so your project moves without friction.",
  },
] as const;

export const processSteps = [
  {
    title: "Discover",
    description:
      "We listen to how you want to live, work or host, and study your site, brief and budget.",
  },
  {
    title: "Design",
    description:
      "Architecture and interiors developed together, and reviewed in 3D before anything is built.",
  },
  {
    title: "Approvals",
    description: "Drawings prepared and approvals coordinated with the local authorities.",
  },
  {
    title: "Build",
    description: "Turnkey construction across India, or design support for your local team abroad.",
  },
  {
    title: "Handover",
    description: "Snags closed, documents handed over, and your space ready to use.",
  },
] as const;

export const philosophy = [
  {
    title: "Design-led thinking",
    description: "Every project begins with thoughtful planning and a clear vision.",
  },
  {
    title: "Integrated execution",
    description:
      "From architectural planning and design to construction and interiors under one roof.",
  },
  {
    title: "Purposeful outcomes",
    description:
      "We focus on creating spaces that balance aesthetics, functionality and long-term value.",
  },
] as const;

export const indianCities = [
  ["Delhi", "Noida", "Gurugram", "Vrindavan", "Sonipat", "Punjab"],
  ["Hyderabad", "Kerala", "Dehradun", "Jim Corbett", "Mumbai", "Alibaug"],
  ["Madhya Pradesh", "Chandigarh", "Bangalore", "Jaipur", "Pune", "Goa"],
] as const;

export const countries = [
  ["United Arab Emirates", "United Kingdom", "Unites States", "Saudi Arabia", "Canada", "Qatar"],
  ["Australia", "Maldives", "Indonesia", "Singapore"],
] as const;

export const faqs = [
  {
    question: "How long does an office or retail fit-out take?",
    answer:
      "Interior fit-outs are handed over in 15 to 90 days, depending on the size and scale of the project.",
  },
  {
    question: "What happens after I submit the enquiry?",
    answer:
      "Share your project details so the team can discuss your space, requirements and next steps with you.",
  },
  {
    question: "What do you need from me to get started?",
    answer:
      "Tell us about your location, space, project requirements, budget and preferred timeline. Existing plans and site photographs can help with the initial discussion.",
  },
  {
    question: "How soon will I receive a proposal?",
    answer:
      "The proposal timeline depends on your project and the information available. Discuss your requirements with the team to agree on the next steps.",
  },
  {
    question: "How much does a fit-out cost?",
    answer:
      "Costs depend on the area, design, materials and scope of work. Share your brief for a project-specific discussion.",
  },
  {
    question: "Can we mix packages?",
    answer:
      "Discuss the combination of services you need with the team so your proposal can reflect your project scope.",
  },
  {
    question: "How are payments structured?",
    answer: "Pay in phases tied to project milestones, not large lump sums upfront.",
  },
  {
    question: "Are rates based on carpet area or built-up area?",
    answer:
      "The area and measurement basis should be confirmed in your project proposal before work begins.",
  },
  {
    question: "What if the scope changes during the project?",
    answer:
      "Discuss any changes with your project team so the revised scope, cost and timeline can be agreed before the additional work starts.",
  },
] as const;

export const footerGroups = [
  {
    title: "What we do",
    links: [
      "Residential",
      "Commercial",
      "Resorts & Hotels",
      "Weekend Homes",
      "For NRIs",
      "International",
    ],
  },
  { title: "Discover", links: ["About Us", "Contact Us", "Career"] },
  {
    title: "Policies",
    links: [
      "Privacy Policy",
      "Onboarding Policy",
      "Shipping & Delivery Policy",
      "Pricing Policy",
      "Copyright & Trademark Policy",
    ],
  },
  {
    title: "Legal",
    links: [
      "Terms & Conditions",
      "Terms of Use Agreement",
      "Professional Payment",
      "Refund / Return Policy",
    ],
  },
  { title: "Explore", links: ["Projects", "Blogs"] },
] as const;

export const testimonials = [
  {
    name: "Ananya M.",
    location: "Operations Director",
    text: "The team turned our brief into a refined office with thoughtful details, premium finishes, and a smooth handover.",
    image:
      "https://images.unsplash.com/photo-1773254214740-9fbc8d92688a?auto=format&fit=crop&crop=faces&w=96&h=96&q=80",
  },
  {
    name: "Rohan K.",
    location: "Founder · Technology company",
    text: "From the reception to the meeting rooms, every space feels considered. The lighting and finish quality are excellent.",
    image:
      "https://images.unsplash.com/photo-1649433658557-54cf58577c68?auto=format&fit=crop&crop=faces&w=96&h=96&q=80",
  },
  {
    name: "Nisha K.",
    location: "Managing Partner · Consulting",
    text: "Design and execution felt seamless. Our new office looks elevated and works beautifully for the entire team.",
    image:
      "https://images.unsplash.com/photo-1768803968211-a7f04e1effd2?auto=format&fit=crop&crop=faces&w=96&h=96&q=80",
  },
  {
    name: "Arjun R.",
    location: "Regional Director · Finance",
    text: "We had clear updates throughout, and the final workspace reflects our brand with a genuinely premium finish.",
    image:
      "https://images.unsplash.com/photo-1590473159791-1d514fd3656e?auto=format&fit=crop&crop=faces&w=96&h=96&q=80",
  },
  {
    name: "Kavita S.",
    location: "People Lead · Enterprise",
    text: "Our office feels brighter, calmer, and more functional. The team paid attention to the details we use every day.",
    image:
      "https://images.unsplash.com/photo-1603370928866-e15805756740?auto=format&fit=crop&crop=faces&w=96&h=96&q=80",
  },
] as const;
