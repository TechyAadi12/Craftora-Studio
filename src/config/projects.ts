import { ProjectItem, ProjectFilterCategory } from "@/types";

export const projectCategories: ProjectFilterCategory[] = [
  "All",
  "Business Websites",
  "E-commerce",
  "SaaS Applications"
];

export const projectsData: ProjectItem[] = [
  {
    id: "g-india-mart",
    name: "G India Mart",
    category: "E-commerce / Business Website",
    filterTags: ["Business Websites", "E-commerce"],
    description:
      "A B2B construction and sand supply catalogue built to help regional buyers review available materials, understand the supplier, and request bulk quotes directly through WhatsApp.",
    clientMarket: "Construction and sand supply | Regional B2B buyers",
    coreProblem: "Bulk buyers needed a clear way to discover materials and verify supplier information before enquiring.",
    keyOutcome: "A structured product catalogue with direct WhatsApp bulk-quote enquiries and clearer supplier information.",
    liveUrl: "https://www.gindiamart.store/",
    displayUrl: "gindiamart.store",
    architectureSummary:
      "Built to present bulk construction material offerings clearly, establish commercial credibility, and route buyer inquiries directly to the sales team.",
    deliverables: [
      "Product & material showcase catalog",
      "Company profile & trust sections",
      "Direct inquiry & quote request channels",
      "Responsive desktop & mobile browsing experience"
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Responsive UI"],
    recommendedService: "Website Development",
    thumbnail: "/projects/GIndia%20Mart.png",
    thumbnailAlt: "G India Mart sand supply business website mockup on desktop and mobile",
    accentGradient: "from-amber-700 via-slate-800 to-slate-950",
    mobileSubtitle: "Material Catalog & Inquiries"
  },
  {
    id: "rudransh-tours-travel",
    name: "Rudransh Tours & Travel",
    category: "Travel & Tourism / Business Website",
    filterTags: ["Business Websites"],
    description:
      "A domestic tour discovery site for travelers in Uttar Pradesh, with mobile-friendly package and itinerary browsing and a direct path to WhatsApp booking enquiries.",
    clientMarket: "Domestic tourism | Uttar Pradesh travelers",
    coreProblem: "Travelers needed to compare tour options and itinerary details easily on mobile before contacting the operator.",
    keyOutcome: "Tour packages and trip information organized for mobile browsing, with direct WhatsApp booking leads.",
    liveUrl: "https://tarvel-agency.vercel.app/",
    displayUrl: "tarvel-agency.vercel.app",
    architectureSummary:
      "Structured around destination discovery, clear tour package presentation, and frictionless booking inquiry touchpoints across all devices.",
    deliverables: [
      "Domestic tour package showcase",
      "Customized vacation & transport service sections",
      "Destination highlights & travel information layout",
      "Streamlined booking inquiry flow"
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Responsive UI"],
    recommendedService: "Website Development",
    thumbnail: "/projects/Rudransh%20Tour%26Travel.png",
    thumbnailAlt: "Rudransh Tours & Travel agency website preview showing travel packages",
    accentGradient: "from-sky-700 via-blue-800 to-slate-950",
    mobileSubtitle: "Packages & Booking Inquiries"
  },
  {
    id: "moneta-expense-tracker",
    name: "Moneta – Expense Tracker",
    isInHouseDemo: true,
    category: "SaaS / Personal Finance Management",
    filterTags: ["SaaS Applications"],
    description:
      "A proprietary SaaS and custom web application build demonstrating ZORVANI Digital's dashboard engineering, TypeScript architecture, and workflow automation through transaction entry, expense categories, and personal finance summaries.",
    clientMarket: "ZORVANI in-house demo | Personal finance application",
    coreProblem: "People needed a straightforward workflow for recording transactions and reviewing spending in one dashboard.",
    keyOutcome: "A TypeScript-enabled dashboard experience connecting transaction workflows with readable expense summaries.",
    liveUrl: "https://moneta-expense-tracker-chi.vercel.app/",
    displayUrl: "moneta-expense-tracker-chi.vercel.app",
    architectureSummary:
      "Engineered around clean transactional workflows, category-level expense visibility, and an intuitive budget monitoring dashboard.",
    deliverables: [
      "Transaction recording & categorization",
      "Spending pattern & budget overview dashboard",
      "Activity history & financial summary views",
      "Responsive web application interface"
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Dashboard UI"],
    recommendedService: "Business Software Solutions",
    thumbnail: "/projects/Moneta.png",
    thumbnailAlt: "Moneta Expense Tracker SaaS dashboard interface for personal finance management",
    accentGradient: "from-emerald-700 via-teal-800 to-slate-950",
    mobileSubtitle: "Expense & Budget Dashboard"
  },
  {
    id: "pandey-auto-centre",
    name: "Pandey Auto Centre",
    category: "Automotive / E-commerce & Business Website",
    filterTags: ["Business Websites", "E-commerce"],
    description:
      "A Bansdih, Ballia automotive catalogue for two-wheeler spare parts and accessories, helping local riders and mechanics browse product categories and ask about availability directly.",
    clientMarket: "Bansdih, Ballia | Two-wheeler parts and automotive retail",
    coreProblem: "Local riders and mechanics needed a clearer way to find parts categories and quickly check availability with the retailer.",
    keyOutcome: "Organized parts discovery with an immediate customer enquiry path for product availability.",
    liveUrl: "https://pandey-auto-centre-ten.vercel.app/",
    displayUrl: "pandey-auto-centre-ten.vercel.app",
    architectureSummary:
      "Designed to organize automotive spare parts and accessories clearly while making store contact and product discovery effortless for vehicle owners and mechanics.",
    deliverables: [
      "Spare parts & accessories product showcase",
      "Clear automotive category organization",
      "Business details & store discovery sections",
      "Direct customer inquiry & connection flow"
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Responsive UI"],
    recommendedService: "Website Development",
    thumbnail: "/projects/Pandey%20Auto%20Centre.png",
    thumbnailAlt: "Pandey Auto Centre automotive spare parts and accessories website preview",
    accentGradient: "from-blue-700 via-indigo-800 to-slate-950",
    mobileSubtitle: "Auto Parts & Accessories"
  },
  {
    id: "daylight-daily-planner",
    name: "Daylight – Daily Planner & To-Do",
    isInHouseDemo: true,
    category: "SaaS / Productivity & Task Management",
    filterTags: ["SaaS Applications"],
    description:
      "A proprietary SaaS and custom web application build demonstrating ZORVANI Digital's dashboard engineering, TypeScript architecture, and workflow automation through task planning, scheduling, and completion tracking.",
    clientMarket: "ZORVANI in-house demo | Productivity and task planning",
    coreProblem: "A daily planning workflow needed a clear place to prioritize tasks, schedule activities, and track completion.",
    keyOutcome: "A structured task dashboard that connects planning, prioritization, and completion workflows across devices.",
    liveUrl: "https://daylight-to-do.vercel.app/",
    displayUrl: "daylight-to-do.vercel.app",
    architectureSummary:
      "Focused on distraction-free daily planning, clear task prioritization, and smooth completion tracking across desktop and mobile screens.",
    deliverables: [
      "Task creation, prioritization & completion tracking",
      "Daily activity scheduling workspace",
      "Clean, distraction-free productivity interface",
      "Cross-device responsive task layout"
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "SaaS UI"],
    recommendedService: "Business Software Solutions",
    thumbnail: "/projects/Daylight.png",
    thumbnailAlt: "Daylight Daily Planner and To-Do productivity web app preview",
    accentGradient: "from-violet-700 via-indigo-800 to-slate-950",
    mobileSubtitle: "Daily Tasks & Schedule"
  }
];
