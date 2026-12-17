export const siteConfig = {
  name: "Craftora Studio",
  shortName: "Craftora",
  tagline: "Digital Solutions & Creative Technology Agency",
  description:
    "Craftora Studio is a website development agency in India helping businesses improve online visibility, acquire customers, and streamline operations through modern websites and software.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://craftorastudio.com",
  whatsappNumber: "919621082164",
  displayPhone: "+91 96210 82164",
  telHref: "tel:+919621082164",
  email: "pandeyaadi3112@gmail.com",
  location: "India (Serving Tier 1–3 Cities)",
  primaryMarkets: ["India"],
  serviceCities: [
    "Lucknow",
    "Indore",
    "Prayagraj",
    "Ujjain",
    "Ahmedabad",
    "Jaipur",
    "Varanasi",
    "Ballia",
    "Gorakhpur",
    "Jaunpur",
    "Basti",
    "Mau",
    "Ghazipur",
    "Kanpur",
    "Aligarh",
    "Ghaziabad"
  ],
  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || ""
  },
  socialLinks: {
    instagram: "https://www.instagram.com/craftoraofficial_/",
    linkedin: "https://linkedin.com",
    github: "https://github.com/TechyAadi12"
  },
  navLinks: [
    { label: "Home", href: "#hero", id: "hero" },
    { label: "Services", href: "#services", id: "services" },
    { label: "About Us", href: "#about", id: "about" },
    { label: "Portfolio", href: "#portfolio", id: "portfolio" },
    { label: "Contact", href: "#contact", id: "contact" }
  ],
  servicesList: [
    "Website Development",
    "SEO Optimization",
    "Social Media Management",
    "Business Software Solutions",
    "Multiple Services",
    "Other"
  ],
  budgetOptionsByCurrency: {
    INR: [
      "Below ₹5,000",
      "₹5,000–₹15,000",
      "₹15,000–₹30,000",
      "₹30,000–₹50,000",
      "₹50,000–₹1,00,000",
      "Above ₹1,00,000",
      "Not Decided Yet"
    ],
    USD: [
      "Below $250",
      "$250–$600",
      "$600–$1,200",
      "$1,200–$2,500",
      "$2,500–$5,000",
      "Above $5,000",
      "Not Decided Yet"
    ]
  },
  preferredContactMethods: ["WhatsApp", "Phone Call", "Email"]
};
