import { FAQItem, ProcessStep } from "@/types";

export const faqData: FAQItem[] = [
  {
    id: "services-provided",
    question: "What services does ZORVANI Digital provide?",
    answer:
      "ZORVANI Digital provides website development, local SEO, social media management, and custom business software. We work with businesses in Eastern Uttar Pradesh, including Varanasi, Gorakhpur, Prayagraj, Ballia, and Ghazipur, on projects planned around their services and customers."
  },
  {
    id: "india-cities",
    question: "Which cities in Uttar Pradesh do you serve?",
    answer:
      "Our local service focus includes Varanasi, Gorakhpur, Prayagraj, Ballia, and Ghazipur in Eastern Uttar Pradesh. We can discuss suitable website, SEO, social media, and software projects with businesses in other parts of India as well."
  },
  {
    id: "website-cost",
    question: "What is the cost of a Next.js business website?",
    answer:
      "A focused Next.js business website starts around ₹8,000, with multi-page sites commonly scoped from ₹15,000 depending on content, design, and features. Ecommerce and custom software need a tailored estimate. We provide a written scope and quote for businesses in Varanasi, Gorakhpur, Prayagraj, Ballia, and Ghazipur before work begins."
  },
  {
    id: "development-time",
    question: "How long does a website project take?",
    answer:
      "A focused landing page or small business website usually takes 5–10 working days after the scope and content are ready. Larger ecommerce sites and custom software often take 2–4 weeks or longer, depending on features, integrations, and review time. We agree on milestones with each Eastern Uttar Pradesh client."
  },
  {
    id: "website-maintenance",
    question: "Do you provide website maintenance?",
    answer:
      "Yes. Maintenance can include dependency and security updates, backups where configured, uptime checks, content changes, and technical troubleshooting. The exact support schedule is agreed in advance; hosting and third-party fees are separate unless included in the written plan."
  },
  {
    id: "custom-software",
    question: "Can you build custom billing, inventory, or CRM software?",
    answer:
      "Yes. We can scope inventory tools, GST billing workflows, CRM lead tracking, and operational dashboards around your team's process. For Ballia and Ghazipur traders or businesses elsewhere in Eastern Uttar Pradesh, statutory tax rules should be confirmed with your accountant before a billing system goes live."
  },
  {
    id: "payment-process",
    question: "How does your project payment process work?",
    answer:
      "Payment terms are set in the written proposal and are typically divided into agreed project milestones, such as project start, design or working demo, and final delivery. Scope, payment amounts, and acceptance steps are confirmed with you before development begins."
  },
  {
    id: "monthly-seo",
    question: "Do you offer local SEO in Varanasi and other Eastern UP cities?",
    answer:
      "Yes. Monthly local SEO can cover technical checks, service-page improvements, locally relevant content, Google Business Profile setup and optimization for businesses that meet Google's eligibility rules, and search performance reporting. We serve businesses in Varanasi, Gorakhpur, Prayagraj, Ballia, and Ghazipur; rankings and timing are never guaranteed."
  },
  {
    id: "ownership-source-code",
    question: "Will I own my website and source code?",
    answer:
      "Yes. After the agreed project payments are complete, you receive 100% ownership of the custom source code and project-specific deliverables covered by the agreement. Third-party fonts, libraries, hosting, and subscriptions remain subject to their own licences and terms."
  },
  {
    id: "start-project",
    question: "How can I start a website or SEO project?",
    answer:
      "Share your business, city, goals, approximate budget, and desired launch date through the enquiry form or WhatsApp. We will clarify the requirements and prepare a proposed scope for your website, SEO, social media, or software project in Varanasi, Gorakhpur, Prayagraj, Ballia, Ghazipur, or elsewhere in India."
  }
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    subtitle: "Understanding your goals",
    description:
      "We conduct an in-depth review of your business model, target audience, competitive landscape, and digital objectives to define the project scope.",
    deliverables: ["Requirement analysis", "Target audience mapping", "Scope definition"]
  },
  {
    number: "02",
    title: "Strategy",
    subtitle: "Architecture & planning",
    description:
      "We formulate the technical architecture, user journey maps, wireframes, and milestones to ensure efficient execution and clear milestones.",
    deliverables: ["Technical blueprint", "Information architecture", "Milestone timeline"]
  },
  {
    number: "03",
    title: "Development",
    subtitle: "Design & engineering",
    description:
      "We craft responsive, aesthetic UI layouts and write clean, modular code following modern standards, performance best practices, and responsive design.",
    deliverables: ["Modern responsive UI", "Clean modular code", "Component architecture"]
  },
  {
    number: "04",
    title: "Testing & Delivery",
    subtitle: "Verification & launch",
    description:
      "Every page, component, and user flow is rigorously tested across screen sizes, browsers, and network speeds before seamless deployment to production.",
    deliverables: ["Core Web Vitals check", "Cross-browser testing", "Production deployment"]
  },
  {
    number: "05",
    title: "Support & Growth",
    subtitle: "Continuous evolution",
    description:
      "Post-launch, we provide handoff support, maintenance assurance, and strategic guidance to help scale your digital presence as your business expands.",
    deliverables: ["Handoff walkthrough", "Technical maintenance", "Scale recommendations"]
  }
];
