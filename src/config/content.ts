import { FAQItem, ProcessStep } from "@/types";

export const faqData: FAQItem[] = [
  {
    id: "services-provided",
    question: "What services does ZORVANI Digital provide?",
    answer:
      "ZORVANI Digital provides four core digital services: website development for businesses, ecommerce stores and applications; technical and local SEO; social media strategy and management; and custom business software solutions for automation, CRM, inventory and operational reporting."
  },
  {
    id: "india-cities",
    question: "Which cities in India do you serve?",
    answer:
      "We work with businesses across India, including Lucknow, Prayagraj, Varanasi, Kanpur, Indore, Jaipur, Patna, Agra, Meerut, Gorakhpur, and other Tier 1, Tier 2, and emerging markets. We also support approved international client engagements."
  },
  {
    id: "website-cost",
    question: "How much does website development cost?",
    answer:
      "Our pricing is transparent and project-based depending on your scope, requirements, and features. A standard single-page landing or professional business showcase generally starts within accessible tiers, while extensive ecommerce portals or bespoke business software are scoped individually based on complexity. Share your requirements through our enquiry form to receive a structured quote."
  },
  {
    id: "development-time",
    question: "How long does website development take?",
    answer:
      "Typical delivery timelines range from 5 to 10 working days for focused business websites and landing pages. Comprehensive multi-page ecommerce solutions and bespoke operational software normally take between 2 to 4 weeks depending on the required feature set, feedback iterations, and integrations."
  },
  {
    id: "website-maintenance",
    question: "Do you provide website maintenance?",
    answer:
      "Yes. We offer reliable ongoing maintenance packages that cover speed monitoring, security patches, regular content refreshes, framework updates, uptime assurance, and technical assistance so your digital presence remains flawless."
  },
  {
    id: "international-clients",
    question: "Can you work with international clients?",
    answer:
      "Absolutely. We collaborate seamlessly with businesses worldwide, including clients in the United States, United Kingdom, Canada, Australia, and the Middle East. We accommodate multiple time zones, offer structured milestone schedules, and provide asynchronous communication via WhatsApp and email."
  },
  {
    id: "custom-software",
    question: "Do you develop customized business software?",
    answer:
      "Yes. If off-the-shelf software doesn't fit your daily operations, we engineer bespoke web-based business applications, including inventory control boards, GST billing tools, CRM lead trackers, and custom administrative dashboards designed precisely around your workflows."
  },
  {
    id: "payment-process",
    question: "How does your project payment process work?",
    answer:
      "We follow a milestone-based structure designed to protect both parties: an initial upfront commitment deposit to initiate discovery and architecture, intermediate milestone verification upon UI/demo completion, and the final payment upon successful delivery, testing, and deployment."
  },
  {
    id: "monthly-seo",
    question: "Do you offer monthly SEO services?",
    answer:
      "Yes, we provide recurring monthly SEO management that covers continuous technical health checks, search query tracking, competitor benchmarking, on-page content optimization, local citation management, and monthly performance reporting."
  },
  {
    id: "ownership-source-code",
    question: "Will I own my website and source code?",
    answer:
      "Yes, 100%. Upon project completion and final milestone clearance, complete ownership of the source code, design assets, and digital credentials is fully handed over to you. We believe in complete transparency and zero vendor lock-in."
  },
  {
    id: "start-project",
    question: "How can I start a project?",
    answer:
      "Getting started is simple: choose your required service on this page or fill out the enquiry form with your project details and budget. Clicking 'Send Enquiry on WhatsApp' will connect you directly with our team with your project brief prefilled for an immediate, personalized consultation."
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
