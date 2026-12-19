import type { Metadata } from "next";

export interface CityFaq {
  question: string;
  answer: string;
}

export interface CityPageContent {
  city: string;
  slug: string;
  title: string;
  description: string;
  headline: string;
  intro: string;
  localContext: string;
  businessNeeds: string[];
  proofProject: string;
  proofDetail: string;
  faqs: CityFaq[];
}

export const cityPages: CityPageContent[] = [
  {
    city: "Varanasi",
    slug: "seo-website-development-varanasi",
    title: "Website Development & Local SEO in Varanasi",
    description:
      "Reach more local customers with website development and local SEO in Varanasi. ZORVANI Digital helps hotels, tour operators, clinics, and Banarasi textile businesses.",
    headline: "Websites and Local SEO for Varanasi Businesses",
    intro:
      "Visitors and residents often compare places, services, and products online before making contact. We build clear, mobile-first websites and local search foundations that help Varanasi businesses show what they offer, where they are, and how customers can enquire.",
    localContext:
      "For hotels and homestays, that can mean room details, amenities, location guidance, and a direct booking enquiry. Tour operators need well-organized itineraries and trust-building travel information, while Banarasi saree and textile wholesalers benefit from a searchable catalogue and straightforward trade enquiries.",
    businessNeeds: [
      "Hotels and homestays: present rooms, facilities, location, and booking enquiries clearly.",
      "Tour operators: organize itineraries, transport details, and custom trip requests.",
      "Clinics: make services, appointment details, and contact information easy to find.",
      "Banarasi textile wholesalers: showcase collections and support buyer enquiries."
    ],
    proofProject: "Rudransh Tours & Travel",
    proofDetail:
      "Its tour-package presentation and booking enquiry journey provide a relevant example for Varanasi operators planning a more useful travel website.",
    faqs: [
      { question: "Can you build a hotel or homestay website in Varanasi?", answer: "Yes. A hotel website can present room types, amenities, location information, photos, and direct booking enquiries. Booking engine integrations are scoped separately." },
      { question: "How can local SEO help a Varanasi tour operator?", answer: "Useful destination and tour pages, clear business details, and technically sound pages can improve local relevance. Search visibility cannot be guaranteed." },
      { question: "Can a saree wholesaler display collections without online checkout?", answer: "Yes. A catalogue website can organize collections and fabrics and route trade buyers to WhatsApp, phone, or a quote request." },
      { question: "Do you work with clinics in Varanasi?", answer: "We can build clinic websites with service information, doctor profiles, location details, and appointment enquiry options." },
      { question: "What should I prepare before starting?", answer: "Share your services, service area, brand assets, key photos, contact details, and the most important customer questions. We can then define the website and SEO scope." }
    ]
  },
  {
    city: "Gorakhpur",
    slug: "seo-website-development-gorakhpur",
    title: "Website Development & Local SEO in Gorakhpur",
    description:
      "Website development and local SEO in Gorakhpur for coaching institutes, private hospitals, auto spare parts dealers, and building material suppliers.",
    headline: "Digital Foundations for Gorakhpur's Regional Businesses",
    intro:
      "Gorakhpur businesses serve customers who need clear information before they visit, call, or request a quote. We plan websites around that decision: explain the offer, make important details easy to scan, and create practical paths to contact your team.",
    localContext:
      "Coaching institutes can organize courses, batches, faculty, and admissions information. Private hospitals need accessible department and appointment details. Auto-parts dealers and building-material suppliers benefit from structured categories that help customers and trade buyers identify the right products before enquiring.",
    businessNeeds: [
      "Coaching institutes: explain courses, batches, admissions, and enquiry steps.",
      "Private hospitals: present departments, services, visiting details, and appointments.",
      "Auto spare-parts dealers: group product categories and support part enquiries.",
      "Building-material suppliers: show materials, service coverage, and quote requests."
    ],
    proofProject: "Pandey Auto Centre",
    proofDetail:
      "Its automotive parts catalogue illustrates how product categories and direct customer enquiries can work together for a Gorakhpur dealer.",
    faqs: [
      { question: "Can you create an admissions website for a Gorakhpur coaching institute?", answer: "Yes. Course, batch, faculty, timetable, and admissions information can be organized with clear enquiry actions." },
      { question: "Can a hospital website support appointment enquiries?", answer: "A website can present departments, doctor information, visiting details, and appointment contact options. Any patient-data features require separate privacy and security scoping." },
      { question: "Can an auto-parts website include a searchable catalogue?", answer: "We can build categorized product listings and enquiry flows. Live stock, vehicle-fitment lookup, and online payment require additional requirements." },
      { question: "How can a supplier get more useful quote requests?", answer: "Show product categories, service locations, and the details needed for a quote, then provide an easy call or WhatsApp route." },
      { question: "Do you guarantee first-page local rankings?", answer: "No. SEO outcomes depend on competition, business relevance, site history, and search engine decisions. We focus on measurable and technically sound improvements." }
    ]
  },
  {
    city: "Prayagraj",
    slug: "seo-website-development-prayagraj",
    title: "Website Development & Local SEO in Prayagraj",
    description:
      "Build a stronger digital presence in Prayagraj with website development and local SEO for law firms, coaching centers, real estate builders, and hospitality.",
    headline: "Web Development and Local Search for Prayagraj",
    intro:
      "Prayagraj's professional, education, property, and hospitality sectors depend on credibility and clear next steps. We build websites that explain expertise and services in plain language, help visitors compare relevant information, and make a consultation or enquiry straightforward.",
    localContext:
      "Law firms can organize practice areas and consultation details without implying guaranteed case outcomes. Coaching centers can explain programs and admissions. Builders need project information, location context, and qualified enquiries; hospitality businesses need useful accommodation and visit-planning details.",
    businessNeeds: [
      "Law firms: clarify practice areas, attorney profiles, and consultation routes.",
      "Coaching centers: present programs, faculty, batch details, and admissions.",
      "Real estate builders: organize project information, amenities, and site-visit requests.",
      "Hospitality providers: share accommodation details and direct booking enquiries."
    ],
    proofProject: "G India Mart",
    proofDetail:
      "Its product-led business site demonstrates clear catalogue structure and quote-oriented calls to action, useful patterns for property and supplier enquiries.",
    faqs: [
      { question: "Can a law firm website be designed for professional credibility?", answer: "Yes. We can structure practice areas, lawyer biographies, office information, and consultation requests while avoiding unsupported legal claims." },
      { question: "Can SEO support a coaching center in Prayagraj?", answer: "Relevant course pages, clear admissions content, and technically sound local information can improve search relevance, but do not guarantee rankings or enrolments." },
      { question: "Can builders collect property enquiries through the website?", answer: "Yes. Project pages can include location, approved project details provided by you, amenities, and site-visit enquiry forms or WhatsApp links." },
      { question: "Can you migrate an existing business website?", answer: "We can review the existing platform, content, and URL structure, then scope a redesign or migration with redirects where appropriate." },
      { question: "What does local SEO typically include?", answer: "The scope may include technical fixes, page optimization, local service content, internal linking, and support for an eligible Google Business Profile." }
    ]
  },
  {
    city: "Ballia",
    slug: "seo-website-development-ballia",
    title: "Website Development & Local SEO in Ballia",
    description:
      "Website development and local SEO in Ballia for private schools, pathology labs, retail showrooms, and traders needing GST billing or inventory software.",
    headline: "Practical Websites and Software for Ballia Businesses",
    intro:
      "Local customers need dependable information they can access quickly on a phone. We help Ballia organizations publish clear services, schedules, contact details, and enquiry paths, and can scope operational software when spreadsheets or manual records are getting in the way.",
    localContext:
      "Private schools may need admissions and academic information in one place. Pathology labs benefit from clear test and sample-collection details. Showrooms can introduce product ranges and invite visits, while local traders may need a custom inventory or billing workflow designed around their daily operations.",
    businessNeeds: [
      "Private schools: organize admissions, programs, notices, and parent enquiries.",
      "Pathology labs: explain available tests, collection details, and report contact routes.",
      "Retail showrooms: present product categories, location, and visit enquiries.",
      "GST and inventory traders: reduce repeated manual tracking with a scoped business tool."
    ],
    proofProject: "Moneta – Expense Tracker",
    proofDetail:
      "This dashboard project demonstrates structured data entry and clear financial summaries, ideas that can inform a separately scoped inventory or billing workflow.",
    faqs: [
      { question: "Can you build a school website for Ballia?", answer: "Yes. A school site can organize admissions, programs, notices, facilities, contact information, and parent enquiries." },
      { question: "Can a pathology lab list tests and sample collection information?", answer: "Yes. We can structure test information, preparation notes supplied by the lab, collection options, timings, and contact details." },
      { question: "Do you provide GST billing software for Ballia traders?", answer: "We can scope custom billing and inventory workflows. Tax rules and statutory compliance must be confirmed with your accountant or tax professional." },
      { question: "Can a retailer start with a small inventory tool?", answer: "Yes. A focused first release can track selected products and stock movements, with additional features considered after requirements are validated." },
      { question: "Is there a monthly fee for website development?", answer: "Website build pricing is project-based. Hosting, domain renewal, maintenance, and any third-party subscriptions are separate unless included in a written scope." }
    ]
  },
  {
    city: "Ghazipur",
    slug: "seo-website-development-ghazipur",
    title: "Website Development & Local SEO in Ghazipur",
    description:
      "Grow local discovery in Ghazipur with website development and local SEO for agro and seed traders, construction suppliers, clinics, and auto dealerships.",
    headline: "Local Digital Solutions for Ghazipur's Trade and Service Businesses",
    intro:
      "In Ghazipur, product clarity and reliable contact information matter to customers comparing suppliers and service providers. We create practical websites that explain what is available, who it serves, and how buyers can request details or a quote.",
    localContext:
      "Agro and seed traders can organize product lines and seasonal information; construction suppliers can group materials and quote requirements. Clinics need clear service and contact information, and auto dealerships can make vehicle details and sales enquiries easier to navigate.",
    businessNeeds: [
      "Agro and seed traders: organize seed and farm-input ranges with seasonal enquiry details.",
      "Construction suppliers: group materials, service coverage, and bulk quote requests.",
      "Clinics: make services, location, hours, and appointment contact information accessible.",
      "Auto dealerships: present vehicle information, dealership details, and sales enquiries."
    ],
    proofProject: "G India Mart",
    proofDetail:
      "Its construction-material catalogue is a relevant reference for Ghazipur suppliers who want buyers to review offerings and request a quote more easily.",
    faqs: [
      { question: "Can an agro or seed trader publish a seasonal product catalogue?", answer: "Yes. Product groups, specifications supplied by you, seasonal availability notes, and dealer enquiries can be organized in a catalogue." },
      { question: "Can a construction supplier receive bulk quote requests online?", answer: "Yes. A material catalogue can guide buyers to share product, quantity, and delivery-area details through an enquiry form or WhatsApp." },
      { question: "Can a clinic website help patients find the right information?", answer: "A clinic site can provide services, clinician details, opening hours, location, and contact options. It should not replace professional medical advice." },
      { question: "Can an auto dealership show current vehicles?", answer: "Yes. Vehicle listings can include details and enquiry options. Inventory updates can be manual or integrated depending on your existing systems." },
      { question: "Do you provide SEO reports for Ghazipur businesses?", answer: "Reporting can cover technical changes, indexed pages, search queries, and agreed enquiry indicators where analytics and Search Console access are configured." }
    ]
  }
];

export function getCityPage(slug: string) {
  return cityPages.find((city) => city.slug === slug);
}

export function createCityMetadata(city: CityPageContent): Metadata {
  const canonical = `/${city.slug}`;

  return {
    title: city.title,
    description: city.description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      title: `${city.title} | ZORVANI Digital`,
      description: city.description,
      url: canonical
    },
    twitter: {
      card: "summary_large_image",
      title: city.title,
      description: city.description
    }
  };
}

