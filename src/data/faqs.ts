export type FaqContent = {
  heading: string;
  introduction?: string;
  questions: readonly { question: string; answer: string }[];
};

export const homeFaq: FaqContent = {
  heading: "Questions our clients ask",
  introduction: "Luxury architecture and interior design FAQ",
  questions: [
    {
      question: "What does Decofice do?",
      answer: "Decofice is an architecture and interior design firm creating bespoke luxury homes, workplaces, resorts and hotels. We build turnkey across 18 cities in India and offer design consultation to clients worldwide.",
    },
    {
      question: "Do you offer turnkey construction outside India?",
      answer: "Turnkey design and build is delivered across India. For projects abroad, we provide architecture and interior design consultation as a complete design package, working with your local consultant and contractor.",
    },
    {
      question: "Which cities do you work in?",
      answer: "In India we work across 18 cities, including Delhi, Noida, Gurgaon, Mumbai, Pune, Bangalore, Hyderabad, Goa, Jaipur, Chandigarh, Kerala and the hills of Dehradun and Jim Corbett. Internationally, we design for clients in the Middle East, Asia, Europe, North America and Australia.",
    },
    {
      question: "Can NRIs build a home in India with Decofice?",
      answer: "Yes. NRIs and Indians living abroad can build with us remotely, with one dedicated project manager, weekly updates, complete site surveillance and milestone payments.",
    },
    {
      question: "Do you design resorts and hotels?",
      answer: "Yes. We design and build experience-led resorts and boutique hotels, and our collaborations help owners lease their property to established hotel chains.",
    },
    {
      question: "Who handles structural design?",
      answer: "Structural design is done by licensed structural engineers, coordinated by Decofice as part of your project.",
    },
    {
      question: "What architectural styles do you design?",
      answer: "Decofice designs in modern, contemporary, minimalist, Japanese-inspired, tropical, vernacular, traditional Indian, classical and rustic styles. Each design is shaped around the site, the climate and the way the client wants to live.",
    },
    {
      question: "Do you design luxury villas and farmhouses in Delhi NCR?",
      answer: "Yes. We design and build luxury villas, kothis and farmhouses across Delhi, Gurgaon, Noida, Sonipat and Vrindavan, with architecture, interiors, landscape and turnkey construction delivered by one team.",
    },
    {
      question: "Do you build homes in Kerala and Uttarakhand?",
      answer: "Yes. We design and build homes in Kerala and in the hills of Uttarakhand, including Dehradun and Jim Corbett, as part of our work across 18 cities in India.",
    },
    {
      question: "Do you collaborate with other architects and partners?",
      answer: "Yes. Decofice collaborates with partner architects, developers, artists, master craftsmen and liaison partners across India. For resort and hotel owners, our collaborations also help lease properties to established hotel chains.",
    },
    {
      question: "How do I start a project with Decofice?",
      answer: "Submit an enquiry with your location, project type and timeline, and our team will set up a consultation with you.",
    },
  ],
};

export const farmhouseFaq: FaqContent = {
  heading: "Questions about building your farmhouse.",
  introduction: "Luxury farmhouse design & construction: frequently asked questions",
  questions: [
    {
      question: "Who are the best luxury farmhouse architects in Delhi NCR?",
      answer: "Choose a firm that designs the whole estate and builds what it draws. Decofice designs the residence, pool, landscape and interiors together and delivers them under one contract, across Delhi NCR and 18 cities in India.",
    },
    {
      question: "Which farmhouse areas in Delhi NCR do you work in?",
      answer: "Chhatarpur, Sainik Farms and Westend Greens in South Delhi; Sohna, Golf Course Extension and Manesar in Gurugram; Noida, Greater Noida and the Yamuna Expressway; and Faridabad and Sonipat.",
    },
    {
      question: "Do you build farmhouses outside Delhi NCR?",
      answer: "Yes. We work across 18 cities in India, including Chandigarh, Jaipur, Dehradun, Rudrapur, Jim Corbett, Punjab, Kerala, Bengaluru, Hyderabad, Mumbai, Alibaug, Pune, Goa and Madhya Pradesh.",
    },
    {
      question: "What does turnkey farmhouse construction include?",
      answer: "Architecture, interiors, 3D visualisation, landscape, MEP, HVAC and construction under one contract, handed over ready to live in. Structural design is by licensed structural engineers.",
    },
    {
      question: "Is 1 acre enough for a luxury farmhouse?",
      answer: "Yes. A well-planned acre holds a generous residence, a pool, lawns and a service block. We plan around the size and shape of your land.",
    },
    {
      question: "What are the rules for building a farmhouse?",
      answer: "Rules depend on the state, land use and local authority, and cover built-up area, height and setbacks. Our liaison partners check what your land allows before design begins.",
    },
    {
      question: "How much does it cost to build a luxury farmhouse in India?",
      answer: "It depends on the land, the house, the number of buildings, the landscape and the finish. We estimate every farmhouse individually, with architecture, interiors, landscape and construction in one estimate.",
    },
    {
      question: "What are architect fees for designing a farmhouse?",
      answer: "Fees depend on scope and size. On turnkey projects, design fees are offered at a preferential rate; design-only work is quoted separately.",
    },
    {
      question: "How long does it take to design and build a luxury farmhouse?",
      answer: "Usually several months to around a year, depending on the estate and scope. We agree a clear timeline with milestones at the start.",
    },
    {
      question: "Do you design modern farmhouses?",
      answer: "Yes, as well as contemporary, minimalist, classical, traditional, vernacular, rustic and Japanese-inspired farmhouses, always shaped by the land.",
    },
    {
      question: "Can you design the pool, landscape and outdoor spaces too?",
      answer: "Yes. Lawns, courts, orchards, water and the pool pavilion are designed with the house, as one idea.",
    },
    {
      question: "Will I be able to see my farmhouse before it is built?",
      answer: "Yes. You review every space in 3D before construction, then follow progress from anywhere through complete site surveillance.",
    },
    {
      question: "How do I begin?",
      answer: "Book a discovery call and tell us about your land. Our team will call to set a meeting, in person, online or on site.",
    },
  ],
};

export const internationalFaq: FaqContent = {
  heading: "Questions our clients ask",
  introduction: "Architecture and interior design for international clients: FAQ",
  questions: [
    {
      question: "Can I hire an architecture and interior design firm from India for my villa or hotel abroad?",
      answer: "Yes. Decofice designs remotely from India, with video reviews throughout and site visits at key stages when needed. A locally licensed consultant in your country stamps the permit drawings and handles approvals, and your local contractor builds to our construction-ready design package.",
    },
    {
      question: "What does the design-only service include?",
      answer: "Construction-ready design, not just renders: concept and mood boards, space planning, 3D renders and walkthroughs, working drawings including plans, sections and elevations, door and window schedules, lighting, electrical, plumbing and HVAC layouts, joinery and furniture details, material and finish schedules, a bill of quantities and an FF&E list.",
    },
    {
      question: "Who handles local bye-laws and permits?",
      answer: "A licensed local consultant, suggested by your team, checks plot rules and bye-laws, stamps and submits the permit drawings and handles approvals, while Decofice leads the design and revises it to their comments. We bring them in early, before the design is fixed.",
    },
    {
      question: "Do you design boutique hotels and resorts?",
      answer: "Yes. We design guest rooms and suites, public areas, restaurants and bars, and back-of-house flow, with FF&E schedules and procurement lists. When an operator or hotel brand is signed, we design to their brand standards.",
    },
    {
      question: "Can you work with a hotel operator or brand?",
      answer: "Yes. We design to the operator’s brand standards and coordinate directly with their technical services team, so the design is approved without costly late changes.",
    },
    {
      question: "Will you visit the site?",
      answer: "Yes, at key stages such as the start of design, before construction and during fit-out. Visits are arranged on request, with travel and stay at your cost, so they happen when they add the most value.",
    },
    {
      question: "How do you work with my contractor?",
      answer: "Through weekly calls, drawing clarifications and material approvals, with site visits at key stages. Your contractor always has one design team to answer to, and every change is documented.",
    },
    {
      question: "How are fees structured?",
      answer: "Fees are agreed upfront, either stage by stage or by area, depending on the project. Every engagement starts with a written agreement, and invoices come from the company at each stage.",
    },
    {
      question: "How do I pay from abroad?",
      answer: "By international bank transfer to Decofice’s company account, against stage-wise invoices issued by the company. Every engagement begins with a written agreement, so you always know what each payment covers.",
    },
    {
      question: "What time zones do you work in?",
      answer: "Yours. Calls, design reviews and walkthroughs are scheduled within your working hours, whether you are in Dubai, London, New York or Sydney.",
    },
    {
      question: "Can you source furniture and décor from India?",
      answer: "We design custom furniture and décor for your project and advise on sourcing, whether made in India or by makers near you, so every piece fits the design and your budget.",
    },
    {
      question: "Do you design Vastu-compliant homes?",
      answer: "Yes, for clients who want it. Vastu is integrated into the layout from the concept stage, alongside the way your family lives and the demands of the local climate.",
    },
    {
      question: "How long does design take?",
      answer: "It depends on the scale and scope of the project. Every project starts with an agreed schedule of milestones, from concept through working drawings, so you know what to expect at each stage.",
    },
    {
      question: "How do we start?",
      answer: "Book a discovery call and share your location, project type, size, scope and timeline. We schedule the call at a time that suits your time zone.",
    },
  ],
};

export const nriFaq: FaqContent = {
  heading: "NRI home construction: questions answered",
  questions: [
    {
      question: "Can an NRI own and build a house in India?",
      answer: "Yes. NRIs, Indian citizens working abroad and OCI cardholders can build a home on a residential plot they own in India. Agricultural land, plantations and farmhouses generally cannot be bought by NRIs except through inheritance. Before design begins, we check the land records and plot documents so you know exactly what can be built.",
    },
    {
      question: "Can I build a house in India without coming to India?",
      answer: "Yes, in most cases. Consultations, design reviews, 3D walkthroughs and weekly updates all happen online. A visit or a narrowly scoped Power of Attorney is needed only where an approval or registration requires your signature. Many clients still choose to visit at two moments: the start of construction and handover.",
    },
    {
      question: "Is turnkey construction better for NRIs?",
      answer: "For most NRIs, yes. With turnkey construction one firm is responsible for design, approvals, construction and interiors, so there is a single point of accountability while you are abroad. You approve decisions and release verified milestone payments; the firm manages everything on the ground.",
    },
    {
      question: "What documents does an NRI need to build a house in India?",
      answer: "Typically your passport, OCI card if you hold one, PAN card, the plot’s title and land records, an NRE or NRO account for payments, and a Power of Attorney if someone will sign locally for you. Requirements vary by state, so confirm the list with your lawyer before you begin.",
    },
    {
      question: "How is the cost of my home decided?",
      answer: "Every Decofice home is estimated individually, based on its size, site, structure and level of finish. You receive a detailed bill of quantities to approve before work begins, and any change after that is priced and approved by you in writing.",
    },
    {
      question: "How will I track progress from abroad?",
      answer: "Your site is under complete surveillance, so you can look in at any hour that suits you. Every week you also receive dated photos and video with a stage checklist, and one dedicated project manager stays in touch with you on a single WhatsApp group.",
    },
    {
      question: "How do NRIs pay for construction?",
      answer: "Payments are made in milestones, usually from an NRE or NRO account, and each stage is verified and documented before the next payment is released. Confirm the remittance route and any tax implications with your chartered accountant before you start.",
    },
    {
      question: "Who handles building approvals?",
      answer: "We do. Our team checks the plot and documents, prepares the sanction drawings, manages the submissions with the local authority and follows the project through to the completion certificate. Requirements differ by state and city, and we guide you through what your site needs.",
    },
    {
      question: "Do I need a Power of Attorney?",
      answer: "Not always. A Power of Attorney helps when a local signature is needed while you are abroad. Keep it narrowly scoped to the specific tasks, and have it drafted by a lawyer. It can be signed and attested at an Indian embassy or consulate in your country.",
    },
    {
      question: "Can my family visit the site and office?",
      answer: "Yes. Your family or a representative you nominate can visit our office and your site, meet the team and join your project WhatsApp group, so someone close to you can see the work in person whenever you want.",
    },
    {
      question: "How do you control cost changes?",
      answer: "Work begins only after you approve a detailed bill of quantities. Any change to the design or materials after that is priced and needs your written approval before it is carried out, so there are no surprises on the final account.",
    },
    {
      question: "Do you also do interiors?",
      answer: "Yes. Decofice handles architecture, interior design and construction together, so one team carries your home from the first sketch to a finished, furnished handover.",
    },
    {
      question: "Which locations do you build in?",
      answer: "We build homes for NRIs in Kerala, Uttarakhand, Delhi NCR and Punjab, and Decofice is operational across 18 cities in India. Share your plot location and we will tell you how we can help.",
    },
    {
      question: "How long does a home take to build?",
      answer: "Most homes take 12 to 24 months to design and build, depending on the size of the home, the site and the scope of work. Larger homes and estates can take longer. We agree a clear timeline with milestones at the start, and your weekly reports show progress against it.",
    },
    {
      question: "How do I start?",
      answer: "Book a discovery call and share a few details about your plot, your family’s needs and your timeline. We schedule the call by video, at a time that suits your time zone.",
    },
  ],
};
