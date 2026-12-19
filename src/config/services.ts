import { ServiceItem } from "@/types";

export const servicesData: ServiceItem[] = [
  {
    id: "website-development",
    slug: "website-development",
    number: "01",
    title: "Website Development",
    shortDescription:
      "Modern, responsive, and search-ready website development for businesses, ecommerce stores, landing pages, portfolios, and custom web applications.",
    deliverables: [
      "Business & Corporate Websites",
      "Ecommerce Stores & Checkout Portals",
      "High-Converting Landing Pages",
      "Custom Web Applications",
      "Portfolio & Showcase Websites",
      "Full Website Redesign & Modernization",
      "Proactive Website Maintenance & Hosting"
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "JavaScript", "HTML5/CSS3"],
    ctaText: "Discuss Your Website",
    iconName: "Globe"
  },
  {
    id: "seo-optimization",
    slug: "seo-optimization",
    number: "02",
    title: "SEO Optimization",
    shortDescription:
      "Improve search visibility, attract relevant organic traffic, and strengthen your digital presence through strategic search engine optimization.",
    deliverables: [
      "Technical SEO & Core Web Vitals Audits",
      "On-Page Optimization & Semantic Meta Data",
      "Off-Page Link Building & Citation Management",
      "Local SEO & Geo-Targeted Visibility",
      "Comprehensive Keyword Research & Intent Mapping",
      "Competitor Benchmarking & Gap Analysis",
      "Google Business Profile setup and optimization for businesses that meet Google's eligibility rules",
      "Structured Schema Markup Implementation"
    ],
    technologies: ["Google Search Console", "Schema.org", "Lighthouse", "Core Web Vitals", "Semantic SEO"],
    ctaText: "Improve My Rankings",
    iconName: "TrendingUp"
  },
  {
    id: "social-media-management",
    slug: "social-media-management",
    number: "03",
    title: "Social Media Management",
    shortDescription:
      "Build a stronger digital presence with consistent content, effective social media strategies, and meaningful audience engagement.",
    deliverables: [
      "Brand Positioning & Social Media Strategy",
      "Monthly Content Planning & Calendar",
      "Custom Graphic & High-Engagement Post Design",
      "Instagram & Facebook Account Management",
      "Profile & Bio Architecture Optimization",
      "Targeted Campaign Conception & Execution",
      "Audience Engagement & Community Nurturing",
      "Monthly Growth & Performance Reporting"
    ],
    technologies: ["Meta Business Suite", "Content Calendaring", "Brand Identity", "Visual Storytelling"],
    ctaText: "Grow My Social Presence",
    iconName: "Share2"
  },
  {
    id: "business-software-solutions",
    slug: "business-software-solutions",
    number: "04",
    title: "Business Software Solutions",
    shortDescription:
      "Custom-built software that simplifies business operations, automates repetitive processes, and improves operational efficiency.",
    deliverables: [
      "Tailored Inventory Management Systems",
      "Billing, GST & Automated Invoicing Software",
      "Lightweight Custom CRM Systems",
      "Modular ERP & Resource Planning Solutions",
      "Interactive Real-Time Business Dashboards",
      "Secure Database Architecture & Management",
      "Operational Workflow & Process Automation",
      "Bespoke Internal Business Tools"
    ],
    technologies: ["React", "TypeScript", "Node.js", "SQL & NoSQL", "Automated Workflows", "REST APIs"],
    ctaText: "Build My Software",
    iconName: "Cpu"
  }
];
