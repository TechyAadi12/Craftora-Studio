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
  pricing: Array<{ name: string; price: string; description: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

export const servicePages: ServicePageContent[] = [
  {
    slug: "website-development",
    title: "Website Development in Eastern Uttar Pradesh",
    description:
      "Get a fast, mobile-friendly business website from ZORVANI Digital. Website design and development for Varanasi, Gorakhpur, Prayagraj, Ballia, and Ghazipur.",
    h1: "Website Development for Purvanchal Businesses",
    intro:
      "We create responsive business websites that explain your offer, build trust, and make it easy to call or enquire. From Varanasi hospitality and textile businesses to schools and retailers in Ballia, each project is planned around its customers and day-to-day needs.",
    problems: [
      "Customers cannot quickly find your services, location, hours, or contact details.",
      "Your current website is difficult to use on mobile or has become outdated.",
      "Products, rooms, tour packages, or professional services are hard to compare online.",
      "The site does not provide a clear call, enquiry, or WhatsApp path."
    ],
    benefits: [
      "Responsive pages with clear navigation and direct enquiry options.",
      "Search-friendly page structure, metadata, and internal links.",
      "Content and calls to action aligned with your products and local audience.",
      "A maintainable implementation with a documented handover."
    ],
    process: [
      { title: "Discovery", description: "Agree audiences, goals, site structure, content, and integrations." },
      { title: "Design", description: "Plan a mobile-first experience that presents your offer clearly." },
      { title: "Development", description: "Build and test the site, contact flows, and responsive layouts." },
      { title: "Launch", description: "Review content, indexing signals, analytics setup, and handover." }
    ],
    pricing: [
      { name: "Starter", price: "₹8,000–₹15,000", description: "Focused landing page or compact business website." },
      { name: "Business", price: "₹15,000–₹35,000", description: "Multi-page service or catalogue website with enquiry flows." },
      { name: "Custom", price: "From ₹35,000", description: "Ecommerce, integrations, or bespoke web application scope." }
    ],
    faqs: [
      { question: "What kinds of business websites do you build?", answer: "We build service websites, business catalogues, landing pages, ecommerce experiences, portfolios, and custom web applications." },
      { question: "Will the website work well on phones?", answer: "Yes. Responsive layouts and mobile enquiry paths are part of the design and development scope." },
      { question: "Can you help with website content and local SEO?", answer: "We can structure service and location content, page metadata, internal links, and technical SEO foundations as part of the project." },
      { question: "How much does a business website cost?", answer: "Indicative packages start at ₹8,000. Final pricing depends on page count, content, design, integrations, and ecommerce requirements." }
    ],
  },
  {
    slug: "seo-optimization",
    title: "Local SEO Optimization in Purvanchal",
    description:
      "Improve local search visibility with technical SEO, useful city-focused content, and Google Business Profile support for Varanasi, Gorakhpur, Prayagraj, Ballia, and Ghazipur.",
    h1: "Local SEO for Businesses Across Purvanchal",
    intro:
      "Our SEO work helps local customers understand what you offer and where you serve. We review crawlability, page quality, and local discovery signals, then prioritize practical improvements without promising fixed rankings.",
    problems: [
      "Local customers do not find the right service page in search.",
      "Your website has thin, duplicated, or unclear service information.",
      "Technical indexing, mobile performance, or internal linking needs attention.",
      "Your team cannot tell which search visits lead to calls and enquiries."
    ],
    benefits: [
      "An actionable technical and on-page audit with prioritized fixes.",
      "Keyword and content planning grounded in local search intent.",
      "Local landing pages and internal links that reflect distinct customer needs.",
      "Search Console and analytics guidance where access is available."
    ],
    process: [
      { title: "Audit", description: "Review indexing, page content, performance, metadata, and local signals." },
      { title: "Prioritize", description: "Map opportunities to the services, customers, and locations that matter." },
      { title: "Optimize", description: "Improve technical foundations and useful, differentiated page content." },
      { title: "Measure", description: "Review search queries, index coverage, calls, and enquiry activity." }
    ],
    pricing: [
      { name: "SEO Audit", price: "₹5,000–₹10,000", description: "One-time technical, on-page, and local visibility review." },
      { name: "Local Growth", price: "₹8,000–₹15,000 / month", description: "Monthly optimization for a focused set of services and locations." },
      { name: "Multi-location", price: "From ₹15,000 / month", description: "Broader content and measurement scope for multiple locations." }
    ],
    faqs: [
      { question: "Can SEO bring customers from my city?", answer: "Local SEO can improve relevance and discovery for city-based searches, but rankings and enquiries depend on competition, business details, and ongoing work." },
      { question: "How soon should I expect SEO results?", answer: "There is no guaranteed timeline. Changes may take weeks or months to be reflected, depending on competition, site history, and search engine crawling." },
      { question: "Do you work on Google Business Profiles?", answer: "Yes, we can help eligible businesses review and improve their Google Business Profile information and local content." },
      { question: "What is included in monthly SEO?", answer: "Scope can include technical checks, page optimization, local content planning, Search Console review, and a monthly progress summary." }
    ],
  },
  {
    slug: "social-media-management",
    title: "Social Media Management in Eastern Uttar Pradesh",
    description:
      "Plan consistent, locally relevant social media content with ZORVANI Digital. Strategy, creative production, publishing, and reporting for Purvanchal businesses.",
    h1: "Social Media Management for Local Businesses",
    intro:
      "We help local businesses maintain a clear and consistent presence on the social platforms their customers use. Content plans can spotlight seasonal offers, products, services, and useful updates without relying on generic posting templates.",
    problems: [
      "Social updates are irregular and do not support a clear business goal.",
      "Product or service posts lack a consistent visual identity.",
      "The team needs a practical calendar and a reliable review process.",
      "Engagement numbers are reported without useful business context."
    ],
    benefits: [
      "A monthly content plan linked to your audience and campaign priorities.",
      "Branded graphics and captions prepared for selected channels.",
      "A repeatable approval and publishing workflow.",
      "Clear monthly reporting on content activity and audience response."
    ],
    process: [
      { title: "Position", description: "Set the audience, brand voice, selected platforms, and goals." },
      { title: "Plan", description: "Prepare monthly themes, formats, and a review calendar." },
      { title: "Create", description: "Produce channel-ready creative and copy for approval." },
      { title: "Review", description: "Summarize activity and use audience response to refine future content." }
    ],
    pricing: [
      { name: "Content Starter", price: "₹6,000–₹10,000 / month", description: "A compact monthly calendar and a set of branded posts." },
      { name: "Managed Presence", price: "₹10,000–₹18,000 / month", description: "Planning, creative, publishing coordination, and reporting." },
      { name: "Campaign Support", price: "From ₹18,000 / month", description: "Expanded campaign creative and channel coordination; ad spend separate." }
    ],
    faqs: [
      { question: "Which platforms can you support?", answer: "The plan can focus on Instagram, Facebook, or LinkedIn depending on your audience and business objectives." },
      { question: "Do you create the graphics and captions?", answer: "Yes. Packages can include branded post graphics and captions prepared for your approval." },
      { question: "Is paid advertising included in the monthly price?", answer: "Advertising budgets are separate. Campaign setup and management can be scoped alongside the content plan." },
      { question: "How do you measure social media work?", answer: "Reporting can include publishing consistency, reach, engagement, audience response, and agreed enquiry indicators where tracking is available." }
    ],
  },
  {
    slug: "business-software-solutions",
    title: "Business Software Solutions in Purvanchal",
    description:
      "Custom business software for billing, inventory, CRM, and reporting. ZORVANI Digital helps Purvanchal businesses replace repetitive manual workflows with practical tools.",
    h1: "Business Software Built Around Your Workflows",
    intro:
      "We design lightweight business applications around the way your team actually works. For traders and retailers, that can mean clearer stock and billing workflows; for service teams, it may mean a simple lead tracker or operational dashboard.",
    problems: [
      "Stock, billing, and customer information is spread across disconnected tools.",
      "Manual entry creates duplicate work and avoidable mistakes.",
      "Generic software does not match your existing process or reporting needs.",
      "Owners cannot quickly see sales, lead, or inventory status."
    ],
    benefits: [
      "A workflow mapped to your users, data, and business rules.",
      "Practical inventory, billing, CRM, and reporting features.",
      "Role-aware screens and clear data handoff requirements.",
      "A staged delivery with testing, documentation, and source handover."
    ],
    process: [
      { title: "Map", description: "Document current tasks, users, data, exceptions, and priorities." },
      { title: "Scope", description: "Agree on a focused first release and measurable acceptance criteria." },
      { title: "Build", description: "Develop and test workflows in reviewable milestones." },
      { title: "Handover", description: "Prepare deployment, team walkthrough, and improvement plan." }
    ],
    pricing: [
      { name: "Workflow Prototype", price: "₹15,000–₹30,000", description: "A focused clickable or functional prototype for one workflow." },
      { name: "Business Tool", price: "₹35,000–₹80,000", description: "A small custom application such as a CRM or inventory tool." },
      { name: "Integrated System", price: "From ₹80,000", description: "Multi-role software, reporting, or integrations scoped to requirements." }
    ],
    faqs: [
      { question: "Can you build GST billing or inventory software?", answer: "We can scope custom billing and inventory workflows. Tax calculations and statutory requirements need to be reviewed with your accountant before launch." },
      { question: "Can custom software connect with my existing tools?", answer: "Integrations may be possible through documented APIs or data exports, subject to access and compatibility." },
      { question: "How is a software project priced?", answer: "Pricing depends on workflows, user roles, data migration, integrations, and security requirements. We start with discovery and a written scope." },
      { question: "Can I start with only one business process?", answer: "Yes. A focused first release is often a practical way to validate requirements before adding more modules." }
    ],
  }
];

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug);
}

export function getServiceItem(slug: string) {
  return servicesData.find((service) => service.slug === slug);
}
