import { servicesData } from "@/config/services";

export interface ServicePageContent {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  audience: string[];
  proof: string;
  problems: string[];
  benefits: string[];
  process: Array<{ title: string; description: string }>;
  pricing: Array<{ name: string; price: string; description: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

export const servicePages: ServicePageContent[] = [
  {
    slug: "website-development",
    title: "Website Development in Purvanchal",
    description:
      "Website development for Purvanchal businesses, with mobile-friendly design, clear enquiries, search-ready structure, and a documented handover.",
    h1: "Website Development for Purvanchal Businesses",
    intro:
      "We create responsive business websites that explain your offer, build trust, and make it easy to call or enquire. From Varanasi hospitality and textile businesses to schools and retailers in Ballia, each project is planned around its customers and day-to-day needs.",
    audience: [
      "Local service providers that need clear service, location, hours, and enquiry information.",
      "Retailers and suppliers that want a browsable catalogue and a direct product or quote enquiry path.",
      "Hospitality, education, and tourism businesses that need mobile-friendly information and booking or admissions enquiries."
    ],
    proof:
      "Selected builds include G India Mart's B2B catalogue, Rudransh Tours & Travel's package browsing, and Pandey Auto Centre's parts catalogue. These describe delivered website features, not independently measured commercial results.",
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
    title: "SEO Services in Purvanchal",
    description:
      "Technical and local SEO for businesses across Purvanchal, with prioritized improvements, useful location content, and search performance reporting.",
    h1: "Local SEO for Businesses Across Purvanchal",
    intro:
      "Our SEO work helps local customers understand what you offer and where you serve. We review crawlability, page quality, and local discovery signals, then prioritize practical improvements without promising fixed rankings.",
    audience: [
      "Businesses with useful services but unclear, duplicated, or incomplete website content.",
      "Local teams that need technical indexing fixes and a prioritized on-page improvement plan.",
      "Eligible local businesses that want accurate profile information and clearer service-area content."
    ],
    proof:
      "We do not publish ranking or lead claims without client-authorized Search Console or analytics evidence. SEO engagements can include a baseline review and agreed reporting so progress is measured against first-party data.",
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
      { question: "Do you work on Google Business Profiles?", answer: "Yes. We provide setup and optimization for businesses that meet Google's eligibility rules. An online-only business that is not eligible should not create a profile." },
      { question: "What is included in monthly SEO?", answer: "Scope can include technical checks, page optimization, local content planning, Search Console review, and a monthly progress summary." }
    ],
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    description:
      "Social media planning, branded content, publishing coordination, and reporting for businesses across Purvanchal.",
    h1: "Social Media Management for Local Businesses",
    intro:
      "We help local businesses maintain a clear and consistent presence on the social platforms their customers use. Content plans can spotlight seasonal offers, products, services, and useful updates without relying on generic posting templates.",
    audience: [
      "Small teams that need a realistic publishing calendar and a consistent review process.",
      "Businesses that want branded product, service, and seasonal content for selected social channels.",
      "Owners who need regular reporting tied to agreed audience and enquiry indicators."
    ],
    proof:
      "The current portfolio does not include a client-approved social campaign case study or verified campaign metrics. We agree on channels, content scope, approvals, and reporting before work begins.",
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
    title: "Business Software Solutions",
    description:
      "Custom billing, inventory, CRM, and reporting tools scoped around the workflows of businesses across Purvanchal.",
    h1: "Business Software Built Around Your Workflows",
    intro:
      "We design lightweight business applications around the way your team actually works. For traders and retailers, that can mean clearer stock and billing workflows; for service teams, it may mean a simple lead tracker or operational dashboard.",
    audience: [
      "Retailers and traders who need a clearer stock, sales, or billing workflow.",
      "Service teams that want to organize enquiries, follow-ups, and customer records.",
      "Owners who need an operational dashboard built around agreed data and business rules."
    ],
    proof:
      "Moneta and Daylight are ZORVANI in-house demo applications, not client deployments. They illustrate dashboard and workflow patterns; they are not evidence of client business results.",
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
