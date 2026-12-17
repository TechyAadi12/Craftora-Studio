import { servicesData } from "@/config/services";

export interface ServicePageContent {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  problems: string[];
  benefits: string[];
  process: Array<{ title: string; description: string }>;
  faqs: Array<{ question: string; answer: string }>;
  primaryKeyword: string;
  secondaryKeywords: string[];
}

export const servicePages: ServicePageContent[] = [
  {
    slug: "web-development",
    title: "Website Development Agency in India",
    description:
      "ZORVANI Digital is a website development agency in India building responsive business websites, ecommerce stores, and custom web applications.",
    h1: "Website Development Agency in India for Growing Businesses",
    intro:
      "ZORVANI Digital designs and develops clear, fast, and conversion-focused websites for businesses across Lucknow, Indore, Prayagraj, Ujjain, Ahmedabad, Jaipur, Varanasi, and other Indian cities. Our work combines responsive design, maintainable code, and practical search foundations.",
    problems: [
      "An outdated or difficult-to-use website is reducing enquiries.",
      "The mobile experience is slow, inconsistent, or hard to navigate.",
      "Your services and products are not presented clearly enough to build trust.",
      "The existing site is hard to maintain or integrate with business tools."
    ],
    benefits: [
      "A responsive experience across mobile, tablet, and desktop devices.",
      "Clean information architecture that helps visitors find the right solution.",
      "Performance-aware development using Next.js, React, and modern CSS.",
      "A maintainable codebase with ownership of the delivered source."
    ],
    process: [
      { title: "Discovery", description: "Clarify goals, audiences, content, and required integrations." },
      { title: "Design", description: "Create a responsive interface and a clear conversion journey." },
      { title: "Development", description: "Build reusable components, validate data, and optimize rendering." },
      { title: "Launch", description: "Test key flows, verify indexing signals, and prepare for deployment." }
    ],
    faqs: [
      { question: "What types of websites do you develop?", answer: "We develop business websites, ecommerce storefronts, landing pages, portfolio sites, and custom web applications." },
      { question: "Will my website be mobile-friendly?", answer: "Yes. Responsive layouts and mobile usability are included throughout the design and development process." },
      { question: "Do you provide website maintenance?", answer: "Ongoing maintenance can cover updates, monitoring, content changes, and technical improvements." }
    ],
    primaryKeyword: "website development services",
    secondaryKeywords: ["web development company", "responsive website development", "Next.js website development", "business website development"]
  },
  {
    slug: "seo-services",
    title: "SEO Services",
    description:
      "Technical SEO, on-page optimization, local search strategy, and analytics-ready implementation for sustainable organic growth.",
    h1: "SEO Services for Search Visibility and Qualified Traffic",
    intro:
      "Our SEO work starts with how people search, what your website communicates, and whether search engines can interpret it reliably. We improve technical health, page relevance, and internal structure without making unsupported promises.",
    problems: [
      "Important pages are difficult for search engines to crawl or understand.",
      "Existing content does not clearly match commercial search intent.",
      "Technical errors and weak internal linking limit organic discovery.",
      "Traffic data is difficult to use because analytics and goals are not configured."
    ],
    benefits: [
      "An evidence-based priority list for technical and on-page improvements.",
      "Clear content structure around relevant services and customer questions.",
      "Schema, crawl, sitemap, canonical, and indexability checks.",
      "Measurement plans using Search Console and analytics where configured."
    ],
    process: [
      { title: "Audit", description: "Review indexing, architecture, metadata, content, links, and Core Web Vitals." },
      { title: "Prioritize", description: "Map findings to search intent and commercial business value." },
      { title: "Optimize", description: "Implement technical fixes and improve priority page content." },
      { title: "Measure", description: "Track coverage, queries, engagement, and conversion outcomes." }
    ],
    faqs: [
      { question: "How long does SEO take?", answer: "Timelines vary by competition, site history, and implementation scope. SEO is a sustained process rather than a guaranteed fixed ranking outcome." },
      { question: "Do you offer local SEO?", answer: "We can improve local page structure, local relevance, citations, and Google Business Profile setup when the business is eligible." },
      { question: "Do you provide SEO reports?", answer: "Reporting can cover indexing, search queries, priority pages, technical fixes, and configured conversion activity." }
    ],
    primaryKeyword: "SEO services",
    secondaryKeywords: ["SEO agency", "technical SEO services", "on-page SEO", "local SEO optimization"]
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    description:
      "Consistent content planning, brand-focused design, and social media reporting for an engaged digital presence.",
    h1: "Social Media Management Built Around Your Brand",
    intro:
      "We help businesses plan and publish useful, consistent social content that reflects a clear brand voice. Our approach combines content strategy, visual design, profile optimization, and practical performance review.",
    problems: [
      "Posting is inconsistent or reactive rather than planned.",
      "Visual assets do not share a recognizable brand style.",
      "Campaign and profile goals are not tied to a clear content plan.",
      "Teams do not know which formats or topics create useful engagement."
    ],
    benefits: [
      "A practical monthly content calendar and repeatable workflow.",
      "Original post graphics and formats aligned with the brand.",
      "Clearer profile positioning and audience-focused calls to action.",
      "Performance summaries that help refine future content."
    ],
    process: [
      { title: "Position", description: "Define audience, brand tone, channels, and content priorities." },
      { title: "Plan", description: "Create themes and a monthly calendar with publish expectations." },
      { title: "Create", description: "Produce and review visuals, captions, and channel-specific formats." },
      { title: "Evaluate", description: "Measure response and adjust topics, formats, and publishing rhythm." }
    ],
    faqs: [
      { question: "Which social platforms do you manage?", answer: "Common options include Instagram, Facebook, and LinkedIn. The right channels depend on your audience and business goals." },
      { question: "Do you provide graphic design?", answer: "Yes. Social media graphics can be planned and created as part of a content package." },
      { question: "Can you manage advertising campaigns?", answer: "Campaign scope can include paid social planning and setup, subject to platform access and an agreed media budget." }
    ],
    primaryKeyword: "social media management services",
    secondaryKeywords: ["social media marketing agency", "Instagram management", "social media content creation", "social media strategy"]
  },
  {
    slug: "business-automation",
    title: "Business Automation & Custom Software",
    description:
      "Custom business software and workflow automation for invoicing, inventory, CRM, operations, and reporting.",
    h1: "Business Automation and Custom Software Solutions",
    intro:
      "ZORVANI Digital develops software around real operating workflows, from sales follow-ups and inventory to billing and internal reporting. We focus on useful features, clear ownership, and integrations that reduce repetitive work.",
    problems: [
      "Manual spreadsheets and disconnected tools create avoidable errors.",
      "Leads, invoices, stock, or employee activity are difficult to track consistently.",
      "Ready-made software does not match the way the team works.",
      "Managers need a clearer view of operational data and status."
    ],
    benefits: [
      "Custom workflows shaped around specific business processes.",
      "Clear dashboards for inventory, sales, billing, or operational reporting.",
      "API integrations and shared data where the project requires it.",
      "Maintainable implementation and source-code ownership after delivery."
    ],
    process: [
      { title: "Map", description: "Document current tasks, data, users, exceptions, and success measures." },
      { title: "Design", description: "Define the information model, interface, permissions, and integrations." },
      { title: "Build", description: "Develop and test practical workflows in measurable milestones." },
      { title: "Deploy", description: "Support setup, handoff, and continued refinement after launch." }
    ],
    faqs: [
      { question: "What kind of business software can you build?", answer: "Examples include inventory tools, billing software, CRM systems, dashboards, ERP modules, and internal workflow applications." },
      { question: "Can your software connect with existing tools?", answer: "Integrations are possible through APIs and documented connectors, subject to access and technical compatibility." },
      { question: "Do you build WhatsApp automation?", answer: "We can scope WhatsApp-related lead capture or notification workflows where the service and platform requirements permit it." }
    ],
    primaryKeyword: "business automation services",
    secondaryKeywords: ["custom software development", "workflow automation", "CRM software development", "inventory management software"]
  }
];

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug);
}

export function getServiceItem(slug: string) {
  return servicesData.find((service) => service.slug === slug);
}
