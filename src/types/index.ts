export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  deliverables: string[];
  technologies: string[];
  ctaText: string;
  iconName: "Globe" | "TrendingUp" | "Share2" | "Cpu";
}

export type ProjectFilterCategory =
  | "All"
  | "Business Websites"
  | "E-commerce"
  | "SaaS Applications";

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  filterTags: Array<Exclude<ProjectFilterCategory, "All">>;
  description: string;
  clientMarket: string;
  coreProblem: string;
  keyOutcome: string;
  liveUrl: string;
  displayUrl: string;
  architectureSummary: string;
  deliverables: string[];
  technologies: string[];
  recommendedService: string;
  thumbnail: string;
  thumbnailAlt: string;
  accentGradient: string;
  mobileSubtitle: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface EnquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  market: string;
  service: string;
  budget: string;
  projectDescription: string;
  preferredContact: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}
