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
      "A professional business website developed to establish a strong digital presence for a sand supply business. It showcases available products and services, communicates business information, builds customer trust, and provides convenient ways for potential customers to make inquiries.",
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
    thumbnail: "/projects/g-india-mart.svg",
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
      "A modern travel agency website designed to showcase domestic and international travel packages, customized vacation experiences, and transportation services. It provides visitors with essential travel information, an engaging browsing experience, and convenient options for booking inquiries.",
    liveUrl: "https://tarvel-agency.vercel.app/",
    displayUrl: "tarvel-agency.vercel.app",
    architectureSummary:
      "Structured around destination discovery, clear tour package presentation, and frictionless booking inquiry touchpoints across all devices.",
    deliverables: [
      "Domestic & international tour package showcase",
      "Customized vacation & transport service sections",
      "Destination highlights & travel information layout",
      "Streamlined booking inquiry flow"
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Responsive UI"],
    recommendedService: "Website Development",
    thumbnail: "/projects/rudransh-tours.svg",
    thumbnailAlt: "Rudransh Tours & Travel agency website preview showing travel packages",
    accentGradient: "from-sky-700 via-blue-800 to-slate-950",
    mobileSubtitle: "Packages & Booking Inquiries"
  },
  {
    id: "moneta-expense-tracker",
    name: "Moneta – Expense Tracker",
    category: "SaaS / Personal Finance Management",
    filterTags: ["SaaS Applications"],
    description:
      "A personal finance management application designed to simplify everyday financial tracking. It enables users to record transactions, categorize expenses, monitor spending patterns, review financial activity, and gain better control over their budgets through an organized dashboard.",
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
    thumbnail: "/projects/moneta-expense.svg",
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
      "A dedicated automotive business website developed to showcase a wide range of automobile spare parts and accessories. It strengthens the business's online presence, presents product offerings, communicates essential business information, and helps customers discover and connect with the retailer.",
    liveUrl: "https://pandey-auto-centre.vercel.app/",
    displayUrl: "pandey-auto-centre.vercel.app",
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
    thumbnail: "/projects/pandey-auto.svg",
    thumbnailAlt: "Pandey Auto Centre automotive spare parts and accessories website preview",
    accentGradient: "from-blue-700 via-indigo-800 to-slate-950",
    mobileSubtitle: "Auto Parts & Accessories"
  },
  {
    id: "daylight-daily-planner",
    name: "Daylight – Daily Planner & To-Do",
    category: "SaaS / Productivity & Task Management",
    filterTags: ["SaaS Applications"],
    description:
      "A modern productivity and task management application designed to help users organize their daily routines efficiently. It provides tools for managing tasks, scheduling activities, tracking completion, prioritizing responsibilities, and maintaining a structured approach to everyday productivity.",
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
    thumbnail: "/projects/daylight-planner.svg",
    thumbnailAlt: "Daylight Daily Planner and To-Do productivity web app preview",
    accentGradient: "from-violet-700 via-indigo-800 to-slate-950",
    mobileSubtitle: "Daily Tasks & Schedule"
  }
];
