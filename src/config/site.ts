export const siteConfig = {
  name: "ZORVANI Digital",
  shortName: "ZORVANI",
  tagline: "Build. Elevate. Evolve.",
  description:
    "ZORVANI Digital builds websites, improves local search visibility, manages social media, and develops practical business software for businesses in Varanasi, Gorakhpur, Prayagraj, Ballia, Ghazipur, and across India.",
  url: "https://zorvanidigital.info",
  whatsappNumber: "919621082164",
  displayPhone: "+91 96210 82164",
  telHref: "tel:+919621082164",
  email: "pandeyaadi3112@gmail.com",
  // TODO: Verify street-level address details before publishing more specific directions.
  location: "Bansdih, Ballia, Uttar Pradesh 277202, India",
  address: {
    locality: "Bansdih, Ballia",
    region: "Uttar Pradesh",
    postalCode: "277202",
    country: "IN"
  },
  serviceCities: [
    "Varanasi",
    "Gorakhpur",
    "Prayagraj",
    "Ballia",
    "Ghazipur"
  ],
  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || ""
  },
  socialLinks: {
    instagram: "https://www.instagram.com/zorvaniofficial_",
    linkedin: "https://www.linkedin.com/in/roshan-pandey-7a6254259/",
    github: ""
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
    ]
  },
  preferredContactMethods: ["WhatsApp", "Phone Call", "Email"]
};
