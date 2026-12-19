import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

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
  workflowTitle: string;
  workflowSteps: string[];
  proofProject: string;
  proofDetail: string;
  faqs: CityFaq[];
}

export const cityPages: CityPageContent[] = [
  {
    city: "Varanasi",
    slug: "seo-website-development-varanasi",
    title: "Website Development in Varanasi",
    description:
      "Websites and local SEO for Varanasi clinics, hotels, sari retailers, and tourism businesses, with clear service details and enquiry paths for local customers.",
    headline: "Websites and Local SEO for Varanasi Businesses",
    intro:
      "Visitors, pilgrims, and residents compare places online before making contact. We build mobile-first websites and local SEO foundations for Varanasi businesses, with useful information for customers around Lanka, Sigra, Bhelupur, and Cantonment rather than one-size-fits-all city copy.",
    localContext:
      "Clinics and hospitals can make departments, doctor details, and appointment contacts easier to find. Hotels near visitor hubs need room information and travel directions, while sari retailers can organize collections for local shoppers and trade buyers. Tourism operators can present itineraries and pickup details for trips starting in Varanasi.",
    businessNeeds: [
      "Lanka and Bhelupur clinics: explain specialties, visiting details, and appointment contact options.",
      "Sigra and Cantonment hotels: show room options, facilities, directions, and direct booking enquiries.",
      "Sari and textile retailers: organize Banarasi collections, fabrics, and wholesale buyer enquiries.",
      "Tourism businesses: present local experiences, domestic itineraries, transport, and WhatsApp trip requests."
    ],
    workflowTitle: "Illustrative local workflow: a Varanasi hotel",
    workflowSteps: [
      "Confirm the questions guests need answered before contacting the hotel, such as room options, amenities, location, and arrival details.",
      "Gather hotel-approved room information, current photographs, directions, and the preferred enquiry contact.",
      "Organize a mobile-first page with clear room details, local directions, and a direct booking-enquiry action.",
      "Test contact links and page details on mobile, then review the content with the hotel before launch."
    ],
    proofProject: "Rudransh Tours & Travel",
    proofDetail:
      "Its package-browsing and enquiry flow illustrates how trip options can be organized for mobile visitors. It is a portfolio example, not evidence of Varanasi bookings or search results.",
    faqs: [
      { question: "Can you build a Varanasi hotel website with direct booking enquiries?", answer: "Yes. We can present rooms, amenities, directions, and WhatsApp or phone enquiries for hotels in areas such as Sigra and Cantonment. A third-party booking engine is separately scoped." },
      { question: "Can local SEO help a clinic in Lanka or Bhelupur?", answer: "Clear specialty pages, practitioner details, location information, and technically sound pages can improve local search relevance. Rankings and patient volume are not guaranteed." },
      { question: "Can Banarasi sari retailers use a catalogue without online checkout?", answer: "Yes. A product catalogue can organize sari collections and fabrics, with direct contact options for local shoppers and wholesale buyers." },
      { question: "Can a tourism website show itineraries and trip options?", answer: "Yes. We can structure experience and package pages with itinerary highlights, transport details, and a clear enquiry route for domestic and Varanasi visitors." }
    ]
  },
  {
    city: "Gorakhpur",
    slug: "seo-website-development-gorakhpur",
    title: "Website Development in Gorakhpur",
    description:
      "Website development and local SEO for Gorakhpur healthcare providers, institutes, property developers, and retailers, with clear enquiry paths.",
    headline: "Digital Foundations for Gorakhpur's Regional Businesses",
    intro:
      "Patients, students, property buyers, and shoppers need different details before choosing a local provider. We plan Gorakhpur websites to make those details easy to compare, whether a customer is looking around Golghar, Civil Lines, or Rustampur.",
    localContext:
      "Healthcare centers need clear department and appointment information without exposing sensitive patient data. Educational institutes can explain programs and admissions, while real estate developers should organize project information and site-visit requests. Retail traders can publish product categories and store contact details for nearby customers.",
    businessNeeds: [
      "Golghar healthcare centers: help visitors locate departments, services, timings, and appointment contacts.",
      "Civil Lines educational institutes: organize courses, faculty, admissions, and student enquiries.",
      "Rustampur real estate developers: present project details, locality context, and site-visit requests.",
      "Retail traders: create concise product-category pages and easy store contact paths."
    ],
    workflowTitle: "Illustrative local workflow: a Gorakhpur institute",
    workflowSteps: [
      "Map the institute's courses, batches, faculty information, admission dates, and the questions prospective students ask.",
      "Group courses and admissions information into sections that families can compare on a phone.",
      "Add a clear enquiry route that asks only for the details needed to respond to a prospective student.",
      "Review all dates and claims with the institute, test the enquiry route, and publish after approval."
    ],
    proofProject: "Pandey Auto Centre",
    proofDetail:
      "Its parts catalogue illustrates category browsing and direct availability enquiries. This portfolio example is based in Ballia, so it is not presented as a Gorakhpur client result.",
    faqs: [
      { question: "Can you build a Gorakhpur institute website for admissions?", answer: "Yes. Course pages can organize batches, faculty, schedules, and admission enquiry details for students comparing institutes in areas such as Civil Lines." },
      { question: "What can a healthcare center publish without collecting patient data?", answer: "It can publish departments, service descriptions, clinician profiles, opening hours, and appointment contacts. Patient records or health forms need separate privacy and security planning." },
      { question: "Can a real estate developer promote projects in Gorakhpur?", answer: "Yes. A project page can present verified project information, location context, amenities, and site-visit requests for interested buyers." },
      { question: "Can local SEO target customers in Golghar and Rustampur?", answer: "Useful service and location details can help search engines understand where a business serves. We avoid duplicate area pages and cannot guarantee a particular ranking." }
    ]
  },
  {
    city: "Prayagraj",
    slug: "seo-website-development-prayagraj",
    title: "Website Development in Prayagraj",
    description:
      "Website development and local SEO for Prayagraj institutes, professional firms, hospitality providers, and retailers, with clear service details.",
    headline: "Web Development and Local Search for Prayagraj",
    intro:
      "Students, clients, visitors, and shoppers arrive with different questions. Our Prayagraj web and SEO projects prioritize clear service information and credible next steps for businesses serving Civil Lines, Katra, Naini, and the wider city.",
    localContext:
      "Coaching institutes can make course and admission details easy to compare. Legal and professional firms need practice-area pages and consultation contacts without promises about outcomes. Hospitality providers can present stay and visit information; retailers can highlight product ranges, store location, and enquiry options.",
    businessNeeds: [
      "Katra coaching institutes: organize course choices, faculty, batch details, and admissions questions.",
      "Civil Lines legal and professional firms: explain practice areas and offer a clear consultation route.",
      "Naini retailers: publish product categories, store details, and customer enquiry options.",
      "Prayagraj hospitality providers: share accommodation details and useful visit-planning information."
    ],
    workflowTitle: "Illustrative local workflow: a Prayagraj coaching institute",
    workflowSteps: [
      "Confirm the courses, batch schedules, faculty credentials, admissions steps, and dates the institute can verify.",
      "Create a simple course structure so students can compare options without searching through long blocks of text.",
      "Add an admissions enquiry action and explain what information the institute needs to follow up.",
      "Check schedules and contact details with the institute, test the site on mobile, and launch after approval."
    ],
    proofProject: "G India Mart",
    proofDetail:
      "Its construction-material catalogue illustrates product grouping and quote enquiries for B2B buyers. It is a portfolio example, not a Prayagraj client result.",
    faqs: [
      { question: "Can a Prayagraj law firm website describe legal services responsibly?", answer: "Yes. We can organize practice areas, professional biographies, office details, and consultation contacts while avoiding promises of case outcomes." },
      { question: "What should a Katra coaching institute put on its website?", answer: "Course descriptions, batch schedules, faculty information, admission steps, and answers to common student questions help visitors assess fit." },
      { question: "Can Naini retailers use local SEO to attract nearby shoppers?", answer: "Clear product categories, accurate business information, and useful location details support local discovery. Results depend on competition and are not guaranteed." },
      { question: "Can hospitality businesses collect direct enquiries?", answer: "Yes. A mobile-friendly page can present accommodation, amenities, location, and direct call or WhatsApp enquiry options." }
    ]
  },
  {
    city: "Ballia",
    slug: "seo-website-development-ballia",
    title: "Website Development in Ballia",
    description:
      "Website development and local SEO for Ballia traders, auto dealers, clinics, schools, and suppliers, with clear product details and contact paths.",
    headline: "Practical Websites and Software for Ballia Businesses",
    intro:
      "Ballia businesses often serve customers across the city and nearby towns. We build practical web experiences for Ballia city, Bansdih, and Rasra that clarify stock or services, visiting details, and how to ask a question before travelling.",
    localContext:
      "Local traders and automobile dealers need searchable product information and part or vehicle enquiries. Hardware and building suppliers can make materials and delivery coverage clearer. Clinics and schools need accessible service, schedule, and admissions details, especially for families and customers travelling from surrounding areas.",
    businessNeeds: [
      "Ballia city auto dealers: present vehicle information, dealership details, and sales enquiries.",
      "Bansdih traders and hardware suppliers: organize products, material categories, and quote requests.",
      "Rasra clinics and schools: publish services, schedules, admissions, and contact information.",
      "Local inventory businesses: scope practical billing or stock workflows around daily counter operations."
    ],
    workflowTitle: "Illustrative local workflow: a Ballia building-supply trader",
    workflowSteps: [
      "Confirm product categories, units, current availability details, delivery coverage, and the information needed for a quote.",
      "Organize materials into a catalogue that helps customers identify the right category before travelling or calling.",
      "Add a quote enquiry that captures the requested material, quantity, and delivery area.",
      "Verify product and delivery details with the trader, test enquiries on mobile, and publish only approved information."
    ],
    proofProject: "Moneta – Expense Tracker (in-house demo)",
    proofDetail:
      "Moneta is a ZORVANI in-house demo, not a Ballia client project. It illustrates expense-entry and summary-dashboard patterns only; it is not evidence of trading, billing, or inventory results.",
    faqs: [
      { question: "Can a Ballia automobile dealer show vehicles and handle buyer enquiries?", answer: "Yes. Vehicle detail pages can include specifications provided by the dealer, location information, and direct call or WhatsApp enquiries." },
      { question: "Can a hardware supplier serve customers in Bansdih and Rasra online?", answer: "A catalogue can group building materials, explain delivery coverage, and collect quote details from customers across Ballia district." },
      { question: "Can you build an inventory tool for a Ballia trader?", answer: "We can scope stock and billing workflows around counter operations. Tax calculations and statutory compliance must be validated with your accountant." },
      { question: "What can a Ballia school or clinic publish?", answer: "Schools can share admissions, programs, and schedules; clinics can publish services, timings, location, and appointment contacts without exposing private records." }
    ]
  },
  {
    city: "Ghazipur",
    slug: "seo-website-development-ghazipur",
    title: "Website Development in Ghazipur",
    description:
      "Websites and local SEO for Ghazipur agricultural traders, retailers, clinics, and service businesses, with useful product details and quote enquiries.",
    headline: "Local Digital Solutions for Ghazipur's Trade and Service Businesses",
    intro:
      "Customers and trade buyers across Ghazipur city, Zamania, and Saidpur need dependable product and service information before they travel or request a quote. We build websites around clear categories, service areas, and useful contact paths.",
    localContext:
      "Agricultural traders can organize seasonal seed and farm-input ranges for nearby buyers. Local retailers and service businesses benefit from current opening and contact details. Clinics can clarify services and appointment contacts, while suppliers need practical ways to collect material and delivery requirements.",
    businessNeeds: [
      "Ghazipur city agricultural traders: group seasonal products and seed enquiries for local buyers.",
      "Zamania retailers: make product ranges, shop hours, and contact details easy to find.",
      "Saidpur clinics: publish services, clinician information, location, and appointment contacts.",
      "District service businesses: explain coverage and collect relevant details before a site visit."
    ],
    workflowTitle: "Illustrative local workflow: a Ghazipur agricultural trader",
    workflowSteps: [
      "Agree which seasonal products, availability notes, and service areas the trader can keep current.",
      "Group the supplied product information by category and make important limitations or seasonal dates clear.",
      "Provide a phone or WhatsApp enquiry route that lets buyers ask about a product and their delivery area.",
      "Review product claims and contact details with the trader, then test the mobile experience before publishing."
    ],
    proofProject: "G India Mart",
    proofDetail:
      "Its construction-material catalogue illustrates product categories and quote enquiries for B2B buyers. It is a portfolio example, not a Ghazipur client result.",
    faqs: [
      { question: "Can an agricultural trader in Ghazipur publish seasonal stock information?", answer: "Yes. A catalogue can group farm inputs and seed varieties, show seasonal notes supplied by the trader, and route dealer enquiries through phone or WhatsApp." },
      { question: "Can a retailer in Zamania improve local search visibility?", answer: "Accurate business details, useful product or service pages, and a Business Profile for businesses that meet Google's eligibility rules can support local discovery. Search positions are not guaranteed." },
      { question: "What information should a Saidpur clinic website include?", answer: "Clear service descriptions, clinician details, opening hours, location, and appointment contacts help visitors find basic information. A public site should not expose patient records." },
      { question: "Can a Ghazipur supplier collect delivery-specific quote requests?", answer: "Yes. Enquiry prompts can ask buyers for material, quantity, and delivery area so the supplier receives useful context before responding." }
    ]
  }
];

export function getCityPage(slug: string) {
  return cityPages.find((city) => city.slug === slug);
}

export function createCityMetadata(city: CityPageContent): Metadata {
  const canonical = `${siteConfig.url}/${city.slug}`;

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

