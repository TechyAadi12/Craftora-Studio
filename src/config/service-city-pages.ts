export type ServiceCityServiceSlug =
  | "website-development"
  | "seo-optimization"
  | "social-media-management"
  | "business-software-solutions";

export type ServiceCityName =
  | "Varanasi"
  | "Gorakhpur"
  | "Prayagraj"
  | "Ballia"
  | "Ghazipur";

export interface ServiceCityFaq {
  question: string;
  answer: string;
}

export interface ServiceCityPageContent {
  serviceSlug: ServiceCityServiceSlug;
  serviceName: string;
  citySlug: string;
  city: ServiceCityName;
  title: string;
  description: string;
  h1: string;
  intro: string;
  localContext: string;
  deliverables: string[];
  workflow: string[];
  faqs: ServiceCityFaq[];
}

export const serviceCityServices = [
  { slug: "website-development", name: "Website Development" },
  { slug: "seo-optimization", name: "SEO Optimization" },
  { slug: "social-media-management", name: "Social Media Management" },
  { slug: "business-software-solutions", name: "Business Software Solutions" }
] as const;

export const serviceCityPages: ServiceCityPageContent[] = [
  {
    serviceSlug: "website-development",
    serviceName: "Website Development",
    citySlug: "varanasi",
    city: "Varanasi",
    title: "Website Development for Varanasi Businesses",
    description:
      "Next.js websites for Varanasi hotels, tourism operators, clinics, showrooms, and distributors, with mobile-first service information and enquiry paths.",
    h1: "Useful, Mobile-First Websites for Varanasi Businesses",
    intro:
      "Visitors often compare a stay, clinic, Banarasi showroom, or tour before calling. We build Next.js and React websites that put verified services, location details, and the next step in reach on a phone.",
    localContext:
      "For a Sigra hotel, that may mean room details, amenities, directions, and a direct enquiry route. A Varanasi tourism operator may need itinerary pages, while clinics and regional distributors benefit from clear service or product categories.",
    deliverables: [
      "Next.js and React pages organized around hotel stays, tours, clinical services, or product ranges.",
      "Mobile layouts for room, itinerary, service, and catalogue information.",
      "Contact, call, or WhatsApp enquiry paths with locally useful directions.",
      "Page metadata, internal links, responsive testing, and a documented handover."
    ],
    workflow: [
      "Choose one priority audience and collect approved service, location, and contact details.",
      "Organize room, tour, clinic, or product information into pages visitors can scan on mobile.",
      "Test enquiry links and directions with the business before publishing."
    ],
    faqs: [
      {
        question: "Can a Varanasi hotel site show rooms and take direct enquiries?",
        answer:
          "Yes. We can structure room details, amenities, directions, and phone or WhatsApp enquiries. A booking engine or payment integration is scoped separately."
      },
      {
        question: "Can a tourism website organize Varanasi itineraries?",
        answer:
          "Yes. Itinerary pages can explain trip length, inclusions, pickup arrangements, and how to ask about availability using details supplied by the operator."
      },
      {
        question: "Can you make a clinic or showroom website work well on phones?",
        answer:
          "Mobile layouts, readable service or product information, and clear contact actions are part of the planned website scope."
      }
    ]
  },
  {
    serviceSlug: "website-development",
    serviceName: "Website Development",
    citySlug: "gorakhpur",
    city: "Gorakhpur",
    title: "Website Development for Gorakhpur Businesses",
    description:
      "React and Next.js websites for Gorakhpur healthcare providers, institutes, wholesale traders, and real estate teams, shaped around their customer enquiries.",
    h1: "Websites for Gorakhpur's Healthcare, Education, and Trade",
    intro:
      "Patients, students, wholesale buyers, and property seekers need different information before they make contact. We plan each Gorakhpur website around those questions instead of sending every visitor through a generic brochure page.",
    localContext:
      "A clinic can make departments, timings, and appointment contacts easier to find without exposing patient information. An institute needs course and admissions details; wholesalers and real estate teams need catalogue or project pages with practical enquiry prompts.",
    deliverables: [
      "Next.js and React page structures for departments, courses, products, or property projects.",
      "Mobile-first information architecture for Golghar, Civil Lines, and wider service areas.",
      "Appointment, admissions, wholesale quote, or site-visit enquiry flows.",
      "Search-ready metadata, responsive checks, and handover notes."
    ],
    workflow: [
      "Map the visitor's decision: appointment, admission, wholesale purchase, or property enquiry.",
      "Gather only approved details and arrange them into useful, distinct pages.",
      "Test contact routes and page content with the business team before launch."
    ],
    faqs: [
      {
        question: "What should a Gorakhpur clinic publish on its website?",
        answer:
          "Departments, clinician-approved profiles, opening hours, location, and appointment contacts are useful. Patient records and sensitive health data should not be exposed on public pages."
      },
      {
        question: "Can an institute add course and admission information?",
        answer:
          "Yes. Course pages can organize schedules, eligibility details supplied by the institute, admissions steps, and a focused enquiry route."
      },
      {
        question: "Can a wholesale trader or real estate team collect qualified enquiries?",
        answer:
          "A catalogue or project page can ask for relevant product, quantity, or site-visit details so the team has context when replying."
      }
    ]
  },
  {
    serviceSlug: "website-development",
    serviceName: "Website Development",
    citySlug: "prayagraj",
    city: "Prayagraj",
    title: "Website Development for Prayagraj Businesses",
    description:
      "Next.js and React websites for Prayagraj coaching institutes, professional firms, retailers, and service providers, with clear information and enquiry journeys.",
    h1: "Websites That Help Prayagraj Customers Take the Next Step",
    intro:
      "A student comparing coaching, a client reviewing a professional firm, and a shopper browsing a retailer each need a different route to useful information. We build mobile-friendly websites around those distinct decisions.",
    localContext:
      "For a Katra coaching institute, the priority may be course and batch information. Civil Lines professionals need clear practice or service details, while Naini retailers and service providers may need catalogue pages, coverage information, and a direct contact path.",
    deliverables: [
      "Next.js and React page layouts for courses, practice areas, retail categories, or service coverage.",
      "Mobile-friendly schedules, product information, location details, and enquiry prompts.",
      "Internal navigation that connects related service and information pages.",
      "Technical page setup, responsive testing, and content review before launch."
    ],
    workflow: [
      "List the questions a student, prospective client, shopper, or service customer asks first.",
      "Build page sections around verified schedules, service descriptions, products, and contact details.",
      "Review the journey on mobile and confirm claims with the business before publishing."
    ],
    faqs: [
      {
        question: "Can you build a Prayagraj coaching website with course enquiries?",
        answer:
          "Yes. Course and batch pages can explain schedules and admissions steps, with a direct enquiry action for prospective students."
      },
      {
        question: "Can a professional firm present its services without promising outcomes?",
        answer:
          "Yes. We can organize practice areas, credentials supplied by the firm, office details, and consultation contacts without making guarantees about client results."
      },
      {
        question: "Can a Prayagraj retailer use a catalogue without checkout?",
        answer:
          "Yes. A catalogue can group products and route visitors to call or message the store about availability."
      }
    ]
  },
  {
    serviceSlug: "website-development",
    serviceName: "Website Development",
    citySlug: "ballia",
    city: "Ballia",
    title: "Website Development for Ballia Businesses",
    description:
      "Next.js websites for Ballia retailers, Bansdih auto workshops, spare-parts shops, construction suppliers, and traders, with practical product enquiries.",
    h1: "Practical Websites for Ballia Retailers and Suppliers",
    intro:
      "A rider looking for a two-wheeler part, a workshop checking fitment, and a customer pricing construction material should be able to identify the right category and contact the business without guesswork.",
    localContext:
      "For a Bansdih spare-parts shop, a product catalogue can group parts and accessories while making availability enquiries simple. Ballia construction and sand suppliers can explain material categories, units, and delivery coverage using details they keep current.",
    deliverables: [
      "React and Next.js catalogues for two-wheeler parts, workshop services, or building materials.",
      "Product categories with business-supplied descriptions, units, and availability notes.",
      "Call, WhatsApp, or quote forms that capture product and delivery questions.",
      "Mobile testing, local contact information, and a clear handover."
    ],
    workflow: [
      "Agree product categories, part details, material units, and the information the trader can maintain.",
      "Create catalogue pages and a short enquiry path for availability or delivery questions.",
      "Verify product descriptions and coverage with the Ballia business before launch."
    ],
    faqs: [
      {
        question: "Can a Bansdih spare-parts shop list two-wheeler parts online?",
        answer:
          "Yes. Categories can help riders and workshops browse parts and ask the shop about fitment or availability. Inventory syncing is a separate scope."
      },
      {
        question: "Can a Ballia sand or construction supplier collect quote requests?",
        answer:
          "A quote form can ask for material type, quantity, and delivery location. Prices and stock should be updated by the supplier."
      },
      {
        question: "Does a local retailer need online checkout?",
        answer:
          "No. A product catalogue with clear store details and call or WhatsApp enquiries can support discovery without taking online payments."
      }
    ]
  },
  {
    serviceSlug: "website-development",
    serviceName: "Website Development",
    citySlug: "ghazipur",
    city: "Ghazipur",
    title: "Website Development for Ghazipur Businesses",
    description:
      "Mobile-first websites for Ghazipur agro and industrial suppliers, clinics, retailers, and commercial agencies, with useful catalogues and enquiry routes.",
    h1: "Clear Product and Service Websites for Ghazipur",
    intro:
      "Buyers comparing agricultural or industrial supplies need product categories and quote details; clinic visitors need service and appointment information. A useful Ghazipur website gives each audience a clear path.",
    localContext:
      "Suppliers serving Ghazipur, Zamania, and Saidpur can explain the product range, units, delivery areas, and how to request a quote. Clinics, local shops, and commercial agencies can keep their services, hours, and contact routes easy to find.",
    deliverables: [
      "Next.js and React pages for agro or industrial catalogues, clinics, shops, and agency services.",
      "Product and service sections arranged for mobile browsing.",
      "Quote, appointment, or consultation enquiries with relevant prompts.",
      "Search metadata, internal links, responsive checks, and a content handover."
    ],
    workflow: [
      "Choose the priority audience and collect current product, service, and coverage information.",
      "Separate catalogue, clinic, retail, or agency content into pages with clear calls to action.",
      "Confirm inventory notes, service details, and contact links with the Ghazipur business."
    ],
    faqs: [
      {
        question: "Can a Ghazipur supplier show agro or industrial product categories?",
        answer:
          "Yes. A catalogue can organize products and include supplier-approved specifications, units, and a route to request a quote."
      },
      {
        question: "Can a clinic website accept appointment enquiries?",
        answer:
          "It can show services, clinician-approved details, location, and a contact route. Avoid collecting sensitive patient information unless a suitable secure process is separately designed."
      },
      {
        question: "Can a commercial agency explain its service area?",
        answer:
          "Yes. A service page can describe the work offered and the locations served, using accurate coverage details supplied by the agency."
      }
    ]
  },
  {
    serviceSlug: "seo-optimization",
    serviceName: "SEO Optimization",
    citySlug: "varanasi",
    city: "Varanasi",
    title: "Local SEO for Varanasi Businesses",
    description:
      "Technical and local SEO for Varanasi hotels, tourism operators, clinics, showrooms, and distributors, with clear pages and eligibility-aware profile support.",
    h1: "Technical and Local SEO for Varanasi Businesses",
    intro:
      "Search visitors need to understand what a Varanasi business offers and where it serves. We review crawlability, page quality, and local information before prioritizing changes for hotels, tourism, clinics, showrooms, and distributors.",
    localContext:
      "A hotel near Sigra may need consistent room and location details; a tour operator needs distinct itinerary content. Clinics and retailers benefit from accurate services, contact information, and useful pages rather than repetitive neighbourhood keywords.",
    deliverables: [
      "Technical review of indexing, page metadata, internal links, and mobile performance.",
      "Local intent and content recommendations for tourism, hospitality, clinics, and retail.",
      "Business Profile setup and optimization only for businesses meeting Google's eligibility rules.",
      "Search Console review and reporting when the business provides access."
    ],
    workflow: [
      "Check which useful pages are indexed and how visitors can reach them.",
      "Prioritize accurate service, location, and contact details for the intended audience.",
      "Measure queries and page performance through authorized Search Console access."
    ],
    faqs: [
      {
        question: "Can SEO help a Varanasi hotel or tour operator appear for relevant searches?",
        answer:
          "Useful service pages, correct technical signals, and accurate business information can support relevance. Search positions and booking volume are not guaranteed."
      },
      {
        question: "Will you create Google Business Profiles for all Varanasi businesses?",
        answer:
          "No. Setup and optimization are offered only to businesses that meet Google's eligibility rules. An online-only business that is not eligible should not create a profile."
      },
      {
        question: "Can you report search performance for a Varanasi clinic?",
        answer:
          "Yes, if the clinic grants access to Search Console or suitable analytics. Reports can cover queries, pages, impressions, clicks, and indexing status without exposing patient data."
      }
    ]
  },
  {
    serviceSlug: "seo-optimization",
    serviceName: "SEO Optimization",
    citySlug: "gorakhpur",
    city: "Gorakhpur",
    title: "Local SEO for Gorakhpur Businesses",
    description:
      "Technical and local SEO for Gorakhpur healthcare providers, institutes, wholesalers, and real estate teams, focused on useful pages and measurable search data.",
    h1: "Local Search Foundations for Gorakhpur Organizations",
    intro:
      "A patient, student, wholesale buyer, and property seeker uses different search language. Our Gorakhpur SEO work starts with those distinct needs, then checks whether the site makes relevant services and next steps easy to understand.",
    localContext:
      "Healthcare pages should explain departments without exposing patient details. Institutes need current admissions information; wholesalers and property teams need specific product or project pages instead of one broad page targeting every query.",
    deliverables: [
      "Indexing, crawl, metadata, internal-link, and mobile SEO checks.",
      "Content priorities for clinics, courses, wholesale categories, and property projects.",
      "Local Business Profile support only for organizations that meet Google's eligibility rules.",
      "Search Console measurement plans based on authorized first-party access."
    ],
    workflow: [
      "Separate priority search intents for appointments, admissions, trade enquiries, and site visits.",
      "Audit existing pages and select the highest-value technical and content fixes.",
      "Review search queries, index coverage, and clicks with the business after changes."
    ],
    faqs: [
      {
        question: "Can local SEO support a Gorakhpur clinic without publishing patient data?",
        answer:
          "Yes. Work can focus on accurate department, clinician, hours, and location pages. Patient records and sensitive health information do not belong in public SEO content."
      },
      {
        question: "Can an institute target course searches in Gorakhpur?",
        answer:
          "Course pages can explain schedules and admissions information clearly. We avoid duplicate pages and do not promise a particular ranking."
      },
      {
        question: "Does a wholesale business qualify for a Google Business Profile?",
        answer:
          "Eligibility depends on Google's current rules and the way the business serves customers. We check eligibility before offering profile setup or optimization."
      }
    ]
  },
  {
    serviceSlug: "seo-optimization",
    serviceName: "SEO Optimization",
    citySlug: "prayagraj",
    city: "Prayagraj",
    title: "Local SEO for Prayagraj Businesses",
    description:
      "Technical and local SEO for Prayagraj coaching institutes, professional firms, retailers, and service providers, with distinct content and search reporting.",
    h1: "Search Optimization for Prayagraj Services and Retail",
    intro:
      "Search visibility is more useful when the page answers the visitor's actual question. We review how Prayagraj coaching, professional, retail, and service pages explain their offer and connect visitors to a credible next step.",
    localContext:
      "A coaching institute can distinguish course and batch pages; professional firms can clarify practice areas without promising outcomes. Retail and service businesses can make their location, product categories, and coverage easier to discover.",
    deliverables: [
      "Technical checks for indexability, metadata, internal links, and page experience.",
      "Search-intent mapping for courses, practice areas, products, and local services.",
      "Google Business Profile setup or optimization only when the business is eligible.",
      "Search Console reporting on queries and pages when access is authorized."
    ],
    workflow: [
      "Identify the searches that match the business's actual services and customer area.",
      "Improve the pages that can answer those searches with accurate, distinct information.",
      "Compare indexing and query data over time; do not treat rankings as guaranteed."
    ],
    faqs: [
      {
        question: "Can SEO work help a Prayagraj coaching institute organize course pages?",
        answer:
          "Yes. We can map course and batch information to distinct pages and improve their metadata and internal links, using schedules confirmed by the institute."
      },
      {
        question: "Can professional firms use local SEO without making outcome claims?",
        answer:
          "Yes. Pages can describe verified services, credentials, office details, and consultation options without promising legal or professional outcomes."
      },
      {
        question: "Will SEO guarantee more calls from Prayagraj?",
        answer:
          "No. SEO can improve technical and content relevance, but search demand, competition, and Google's systems affect visibility and enquiries."
      }
    ]
  },
  {
    serviceSlug: "seo-optimization",
    serviceName: "SEO Optimization",
    citySlug: "ballia",
    city: "Ballia",
    title: "Local SEO for Ballia Businesses",
    description:
      "Technical and local SEO for Ballia retailers, Bansdih auto workshops, spare-parts shops, construction suppliers, and traders, with accurate local information.",
    h1: "Local SEO for Ballia Retailers, Workshops, and Suppliers",
    intro:
      "A rider searching for a part, a driver comparing workshops, and a builder sourcing sand or materials need different answers. We improve Ballia websites so their service, product, coverage, and contact information is useful and consistent.",
    localContext:
      "For a Bansdih auto business, accurate parts categories and workshop services matter more than a page repeating the town name. Construction suppliers can clarify material types and delivery areas, while traders need current business details and useful product pages.",
    deliverables: [
      "Technical review of crawlability, metadata, mobile pages, and internal links.",
      "Local search and content priorities for spare parts, workshops, materials, and retail.",
      "Eligibility checks before any Google Business Profile setup or optimization.",
      "Search Console monitoring where the business grants access."
    ],
    workflow: [
      "Check the website's current service categories, location details, and index coverage.",
      "Prioritize accurate pages for parts, repairs, materials, or local retail.",
      "Verify profile eligibility and track search activity using first-party data."
    ],
    faqs: [
      {
        question: "Can local SEO help customers find a Bansdih two-wheeler workshop?",
        answer:
          "Clear repair-service pages, accurate hours and location, and useful contact details can support discovery. Search placement is not guaranteed."
      },
      {
        question: "Should Ballia suppliers create a profile if they only sell online?",
        answer:
          "Only businesses that meet Google's eligibility rules should create or maintain a Business Profile. We check the current rules before offering setup."
      },
      {
        question: "Can SEO target construction-material enquiries across Ballia?",
        answer:
          "A supplier can publish useful material and delivery information for its real service area. We avoid claiming coverage or stock that the business cannot confirm."
      }
    ]
  },
  {
    serviceSlug: "seo-optimization",
    serviceName: "SEO Optimization",
    citySlug: "ghazipur",
    city: "Ghazipur",
    title: "Local SEO for Ghazipur Businesses",
    description:
      "Technical and local SEO for Ghazipur agro and industrial suppliers, clinics, retail shops, and agencies, with useful pages and search reporting.",
    h1: "Technical and Local SEO for Ghazipur Businesses",
    intro:
      "A buyer looking for an agricultural input, an industrial supplier, a clinic, or an agency needs specific information. We assess Ghazipur pages for technical issues and whether their content answers those service and product questions.",
    localContext:
      "Suppliers serving Zamania and Saidpur can explain product categories and genuine delivery coverage. Clinics need clear services and appointment details; retailers and commercial agencies need current hours, offerings, and contact routes.",
    deliverables: [
      "Technical audit covering indexing, metadata, page structure, and internal links.",
      "Content recommendations for agro products, industrial supply, clinics, and agency services.",
      "Google Business Profile eligibility review before setup or optimization.",
      "Search Console reporting when account access is provided."
    ],
    workflow: [
      "Review the pages and search terms that relate to actual products and service areas.",
      "Fix technical issues and improve the most useful supplier, clinic, or agency pages.",
      "Monitor index coverage and query trends without guaranteeing rankings."
    ],
    faqs: [
      {
        question: "Can SEO help a Ghazipur agro supplier explain seasonal products?",
        answer:
          "Yes. Product pages can use current specifications and seasonal details supplied by the business. We do not invent availability or agricultural claims."
      },
      {
        question: "Can a clinic in Ghazipur improve local search information?",
        answer:
          "We can help organize accurate services, clinician-approved details, location, and appointment information while keeping patient data private."
      },
      {
        question: "Will a commercial agency qualify for Google Business Profile support?",
        answer:
          "We first compare the business model with Google's current eligibility rules. Setup and optimization are only for eligible businesses."
      }
    ]
  },
  {
    serviceSlug: "social-media-management",
    serviceName: "Social Media Management",
    citySlug: "varanasi",
    city: "Varanasi",
    title: "Social Media Management in Varanasi",
    description:
      "Instagram and Facebook content for Varanasi tourism, hotels, clinics, showrooms, and distributors, planned around approved offers and customer questions.",
    h1: "Social Content for Varanasi Hospitality, Tourism, and Retail",
    intro:
      "A Varanasi hotel, tour operator, clinic, or showroom has different stories to tell. We plan Instagram and Facebook content around useful updates, approved images, seasonal themes, and the questions customers ask before visiting or enquiring.",
    localContext:
      "Tourism and hospitality posts can explain itinerary highlights or amenities; a Banarasi showroom can introduce collections and care details. Clinic content should remain factual and professionally reviewed, while distributors can spotlight product categories without unsupported stock claims.",
    deliverables: [
      "Instagram and Facebook monthly content calendars with review dates.",
      "Post copy and branded creative based on client-approved photography and offers.",
      "Campaign concepts for seasonal visits, hotel packages, retail collections, or distributor updates.",
      "Publishing coordination and a report on agreed reach, engagement, and enquiry indicators."
    ],
    workflow: [
      "Set the audience, channel roles, content boundaries, and approval contact.",
      "Prepare a Varanasi-specific calendar using verified offers and business-provided media.",
      "Publish approved content and review results against agreed measures."
    ],
    faqs: [
      {
        question: "Can you plan Instagram content for a Varanasi hotel or tour operator?",
        answer:
          "Yes. Content can feature approved room information, itinerary highlights, local travel tips, and enquiry prompts, with all offer details confirmed by the business."
      },
      {
        question: "Can a clinic publish promotional social media campaigns?",
        answer:
          "Content should be accurate, reviewed by the clinic, and consistent with applicable professional rules. We do not promise patient outcomes."
      },
      {
        question: "Do you guarantee follower growth or bookings?",
        answer:
          "No. We can plan and report content activity, but reach, audience growth, and bookings depend on factors outside a publishing plan."
      }
    ]
  },
  {
    serviceSlug: "social-media-management",
    serviceName: "Social Media Management",
    citySlug: "gorakhpur",
    city: "Gorakhpur",
    title: "Social Media Management in Gorakhpur",
    description:
      "Instagram and Facebook content for Gorakhpur healthcare providers, institutes, wholesalers, and real estate teams, with reviewed information and campaigns.",
    h1: "Consistent Social Media for Gorakhpur Organizations",
    intro:
      "Gorakhpur institutions and businesses need a workable publishing rhythm, not generic daily posts. We coordinate Instagram and Facebook content that explains an institute's admissions, a trader's categories, or a real estate team's verified project information.",
    localContext:
      "Healthcare posts require careful review and privacy boundaries. Institutes can prepare admission reminders, while wholesale traders and property teams can use product or project explainers that answer common questions without overstating availability or outcomes.",
    deliverables: [
      "Instagram and Facebook calendars aligned with admissions, product, or project schedules.",
      "Approved post copy and visual assets with a clear feedback cycle.",
      "Campaign themes for institute events, trade updates, and verified property milestones.",
      "Monthly activity summary using agreed channel metrics."
    ],
    workflow: [
      "Agree who approves posts and which healthcare, education, property, or trade claims need review.",
      "Plan a monthly mix of informative posts, timely updates, and relevant calls to action.",
      "Review performance and adjust the calendar with the Gorakhpur team."
    ],
    faqs: [
      {
        question: "Can an institute use social posts to explain admissions?",
        answer:
          "Yes. Instagram and Facebook posts can share confirmed course, schedule, and admission information with a direct enquiry route."
      },
      {
        question: "How do you handle healthcare content for Gorakhpur clinics?",
        answer:
          "The clinic reviews service information before publishing. Posts avoid patient-identifying details and unsupported medical claims."
      },
      {
        question: "Can a property team promote a project without promising returns?",
        answer:
          "Yes. Posts can use verified project details, location information, and contact options without making investment or outcome guarantees."
      }
    ]
  },
  {
    serviceSlug: "social-media-management",
    serviceName: "Social Media Management",
    citySlug: "prayagraj",
    city: "Prayagraj",
    title: "Social Media Management in Prayagraj",
    description:
      "Instagram and Facebook content for Prayagraj coaching, professional, retail, and service businesses, with approved posts and campaign reporting.",
    h1: "Thoughtful Social Media for Prayagraj Businesses",
    intro:
      "Students, clients, and shoppers respond to different information. We build a practical Instagram and Facebook calendar for Prayagraj businesses using verified schedules, service details, retail updates, and content approved by the people responsible for each claim.",
    localContext:
      "Coaching teams can share batch and admissions reminders; professional firms can explain service processes; retailers and service providers can feature products, opening information, and timely offers without using generic city-tagged posts as a substitute for useful content.",
    deliverables: [
      "Monthly Instagram and Facebook calendar for selected audiences and business goals.",
      "Branded copy and creative based on approved course, service, and product details.",
      "Campaign planning for admissions periods, retail promotions, or service announcements.",
      "Approval coordination and reporting on agreed content and enquiry metrics."
    ],
    workflow: [
      "Choose the audience and define the business information that can be shared publicly.",
      "Prepare posts that answer real questions about courses, services, or products.",
      "Collect approvals, publish to the agreed channels, and review audience response."
    ],
    faqs: [
      {
        question: "Can you plan admission posts for a Prayagraj coaching institute?",
        answer:
          "Yes. Content can cover confirmed batches, schedules, faculty introductions, and admission steps, with dates verified by the institute."
      },
      {
        question: "Can professional firms use Instagram or Facebook for service education?",
        answer:
          "Yes, when posts are factual, reviewed by the firm, and do not imply guaranteed results or confidential client details."
      },
      {
        question: "Are paid campaign budgets included in social management?",
        answer:
          "Advertising spend is separate. Campaign setup and management can be scoped alongside the content calendar."
      }
    ]
  },
  {
    serviceSlug: "social-media-management",
    serviceName: "Social Media Management",
    citySlug: "ballia",
    city: "Ballia",
    title: "Social Media Management in Ballia",
    description:
      "Instagram and Facebook content for Ballia retailers, Bansdih auto and spare-parts businesses, workshops, construction suppliers, and local traders.",
    h1: "Social Content for Ballia Retail and Trade",
    intro:
      "A Ballia retailer can use social channels to show new stock; an auto workshop can explain services; a Bansdih parts shop can help customers identify categories before they call. We plan content around approved details and realistic publishing capacity.",
    localContext:
      "Construction and sand suppliers can share material explainers or delivery information they confirm. Two-wheeler businesses can post maintenance guidance reviewed by the shop, while traders can highlight products without promising unverified stock or prices.",
    deliverables: [
      "Instagram and Facebook content calendar tailored to local retail and trade audiences.",
      "Product, parts, workshop, or construction-material post concepts using approved details.",
      "Campaign copy for seasonal offers or inventory updates with business confirmation.",
      "Publishing coordination and reporting on agreed audience and enquiry measures."
    ],
    workflow: [
      "Select a manageable posting rhythm and gather current product, price, and service facts.",
      "Prepare content that makes parts, repairs, materials, or retail offers easy to understand.",
      "Approve posts with the business and track responses without promising sales outcomes."
    ],
    faqs: [
      {
        question: "Can social media help a Bansdih spare-parts shop answer product questions?",
        answer:
          "Posts can explain categories and invite customers to ask about fitment or availability. Stock and compatibility details should be confirmed by the shop."
      },
      {
        question: "Can a Ballia workshop share maintenance tips?",
        answer:
          "Yes, if the workshop reviews the advice and it is presented as general information rather than a diagnosis for a specific vehicle."
      },
      {
        question: "Can construction suppliers post current prices?",
        answer:
          "They can, provided prices and validity are confirmed and updated by the supplier. A quote enquiry may be more suitable when rates vary."
      }
    ]
  },
  {
    serviceSlug: "social-media-management",
    serviceName: "Social Media Management",
    citySlug: "ghazipur",
    city: "Ghazipur",
    title: "Social Media Management in Ghazipur",
    description:
      "Instagram and Facebook calendars for Ghazipur agro and industrial suppliers, clinics, retail shops, and commercial agencies, built around verified updates.",
    h1: "Useful Social Updates for Ghazipur Businesses",
    intro:
      "Ghazipur businesses can use social media to explain what is available, how a service works, and how to make contact. We plan Instagram and Facebook posts around facts each supplier, clinic, retailer, or agency can approve and keep current.",
    localContext:
      "Agro suppliers may share seasonal product information; industrial suppliers can clarify specifications and quote steps. Clinics need reviewed service information, while local shops and commercial agencies can use posts to answer customer questions and announce verified updates.",
    deliverables: [
      "Channel-specific calendars for Instagram and Facebook.",
      "Approved product, service, educational, and announcement content.",
      "Campaign ideas for seasonal agriculture information and confirmed supplier updates.",
      "A review workflow and monthly report on agreed content measures."
    ],
    workflow: [
      "Set rules for seasonal claims, medical content, product availability, and approvals.",
      "Build a calendar that balances useful explainers with timely business updates.",
      "Publish approved posts and review audience response with the Ghazipur team."
    ],
    faqs: [
      {
        question: "Can an agro supplier in Ghazipur share seasonal product updates?",
        answer:
          "Yes. The supplier should confirm product details, availability dates, and any usage claims before they are included in posts."
      },
      {
        question: "How can industrial suppliers use Instagram and Facebook?",
        answer:
          "They can publish product explainers, specification highlights, and quote instructions based on accurate information supplied by the business."
      },
      {
        question: "Will social campaigns guarantee local leads?",
        answer:
          "No. Campaigns can be planned and measured, but audience response and leads depend on the offer, reach, competition, and other factors."
      }
    ]
  },
  {
    serviceSlug: "business-software-solutions",
    serviceName: "Business Software Solutions",
    citySlug: "varanasi",
    city: "Varanasi",
    title: "Business Software for Varanasi Companies",
    description:
      "Custom inventory, billing, and CRM tools for Varanasi hotels, clinics, showrooms, tourism operators, and regional distributors, scoped around daily workflows.",
    h1: "Business Software for Varanasi's Service and Trade Teams",
    intro:
      "Hotels, clinics, showrooms, tour operators, and distributors handle different records and follow-ups. We scope custom software around the team's actual workflow, starting with a small, testable release instead of assuming one system fits every business.",
    localContext:
      "A showroom may need stock and sales visibility; a distributor may need order follow-ups. Hospitality and tourism teams may benefit from an enquiry CRM, while clinic systems require careful access controls and a separate privacy review for sensitive data.",
    deliverables: [
      "Workflow discovery for inventory, billing, booking enquiries, or customer follow-up.",
      "Custom React-based screens for the agreed user roles and business rules.",
      "Staged development, test data, staff review, and documentation.",
      "GST-related billing requirements scoped for accountant review before launch."
    ],
    workflow: [
      "Map the current records, users, exceptions, and the most costly repeated task.",
      "Define one first-release workflow with test cases and data-access requirements.",
      "Validate calculations and tax rules with the business's accountant before production."
    ],
    faqs: [
      {
        question: "Can you build inventory software for a Varanasi showroom or distributor?",
        answer:
          "We can scope stock, purchase, and order workflows around the products and roles involved. Barcode, accounting, or supplier integrations need separate requirements."
      },
      {
        question: "Can a hotel use a custom CRM for booking enquiries?",
        answer:
          "A small CRM can organize enquiries and follow-ups. It does not replace a booking engine unless availability, payments, and reservation rules are included in scope."
      },
      {
        question: "Will custom GST billing guarantee tax compliance?",
        answer:
          "No. Software requirements can be implemented from an agreed specification, but tax calculations and statutory compliance must be validated by the business's accountant."
      }
    ]
  },
  {
    serviceSlug: "business-software-solutions",
    serviceName: "Business Software Solutions",
    citySlug: "gorakhpur",
    city: "Gorakhpur",
    title: "Business Software for Gorakhpur Companies",
    description:
      "Custom inventory, billing, CRM, and reporting tools for Gorakhpur healthcare, education, wholesale, and real estate workflows, planned around user roles.",
    h1: "Custom Business Tools for Gorakhpur Workflows",
    intro:
      "A wholesale order desk, institute admissions team, and property sales group each track different work. We design custom tools for Gorakhpur organizations by mapping the records, roles, and handoffs before choosing features.",
    localContext:
      "A wholesaler may need product and order tracking; an institute may want admissions follow-ups. Real estate teams can organize enquiries and site visits. Healthcare software needs a separate privacy and security scope before handling any patient information.",
    deliverables: [
      "Workflow mapping for inventory, GST billing, admissions, CRM, or site-visit tracking.",
      "Role-based screens and reports for the first agreed business process.",
      "Data import and integrations assessed against available formats and access.",
      "Testing, handover documentation, and accountant review for tax rules."
    ],
    workflow: [
      "Document who enters, reviews, and acts on each record in the current process.",
      "Select one workflow and agree sample data, permissions, and acceptance checks.",
      "Test with staff before launch and validate tax logic with the organization's accountant."
    ],
    faqs: [
      {
        question: "Can Gorakhpur wholesalers use software to track orders and stock?",
        answer:
          "Yes. A first version can focus on products, stock changes, and order status, with supplier or accounting integrations scoped separately."
      },
      {
        question: "Can an institute track admissions enquiries in a CRM?",
        answer:
          "A CRM can record enquiries, follow-up status, and staff ownership. The institute should define what student data is necessary and how long it is retained."
      },
      {
        question: "Can custom software store patient records?",
        answer:
          "That requires explicit privacy, security, access-control, and regulatory requirements. A public enquiry tool should not be treated as a patient-record system."
      }
    ]
  },
  {
    serviceSlug: "business-software-solutions",
    serviceName: "Business Software Solutions",
    citySlug: "prayagraj",
    city: "Prayagraj",
    title: "Business Software for Prayagraj Companies",
    description:
      "Custom CRM, billing, and inventory software for Prayagraj coaching institutes, professional firms, retailers, and service providers, scoped to daily operations.",
    h1: "Practical Software for Prayagraj Teams",
    intro:
      "A coaching team may follow up with applicants while a retailer tracks stock and a professional firm manages client enquiries. We scope a practical tool around the work people actually do and keep the first release focused.",
    localContext:
      "Admissions teams can organize enquiry status and scheduled follow-ups; service providers can route leads to staff. Retail systems can track products and counter sales. Professional firms should define confidentiality and access needs before client records are included.",
    deliverables: [
      "Discovery for admissions CRM, lead management, billing, or product inventory.",
      "Custom screens for agreed staff roles, status fields, and reporting needs.",
      "A staged build with sample records, review checkpoints, and handover notes.",
      "Accountant validation for GST calculations and tax-related workflows."
    ],
    workflow: [
      "Choose a recurring process and map the fields, users, and handoffs involved.",
      "Agree a limited first release and test it with representative, non-sensitive data.",
      "Review permissions and validate any financial rules before real records are used."
    ],
    faqs: [
      {
        question: "Can a Prayagraj institute manage student enquiries with a CRM?",
        answer:
          "Yes. A CRM can track prospective student enquiries and follow-up status. The institute should approve the data fields and access rules."
      },
      {
        question: "Can a retailer combine inventory and billing in one tool?",
        answer:
          "It can be scoped as a connected workflow, but stock rules, invoice fields, user roles, and data migration need to be agreed first."
      },
      {
        question: "How do you protect professional client information?",
        answer:
          "We define access, retention, and security needs before storing client records. Sensitive information should not be added without an approved security and privacy scope."
      }
    ]
  },
  {
    serviceSlug: "business-software-solutions",
    serviceName: "Business Software Solutions",
    citySlug: "ballia",
    city: "Ballia",
    title: "Business Software for Ballia Companies",
    description:
      "Custom GST billing, inventory, and CRM tools for Ballia retailers, Bansdih auto-parts shops, workshops, construction suppliers, and traders.",
    h1: "Inventory and Billing Tools for Ballia Traders",
    intro:
      "A spare-parts counter, auto workshop, and construction supplier may all need better stock and customer follow-up, but their products and daily steps differ. We map each Ballia workflow before designing custom billing, inventory, or CRM software.",
    localContext:
      "A Bansdih two-wheeler parts shop may need part categories and stock movement; a workshop may need job status and customer follow-up. Building-material traders can track units and quote requests, with tax calculations reviewed by an accountant.",
    deliverables: [
      "Inventory and billing workflow design for parts, repairs, or construction materials.",
      "CRM records for customer enquiries, job status, and trader follow-ups.",
      "Role-based interfaces with agreed stock, invoice, and reporting rules.",
      "Testing and documentation; GST rules validated by the business's accountant."
    ],
    workflow: [
      "Observe the counter workflow and list products, units, returns, and common exceptions.",
      "Prototype one process such as parts stock, workshop jobs, or supplier quotes.",
      "Test with sample records and approve tax logic with an accountant before use."
    ],
    faqs: [
      {
        question: "Can a Bansdih parts shop track two-wheeler inventory?",
        answer:
          "A custom tool can track agreed part identifiers, stock changes, and enquiries. Fitment data, barcode scanning, and supplier feeds require separate validation."
      },
      {
        question: "Can a Ballia workshop track repair jobs and follow-ups?",
        answer:
          "Yes. A job workflow can record customer contact, vehicle details needed for service, status, and next actions, with access limited to authorized staff."
      },
      {
        question: "Will the system calculate GST correctly by default?",
        answer:
          "Tax rules must be specified and checked with the business's accountant. We do not represent custom software as tax advice or a compliance guarantee."
      }
    ]
  },
  {
    serviceSlug: "business-software-solutions",
    serviceName: "Business Software Solutions",
    citySlug: "ghazipur",
    city: "Ghazipur",
    title: "Business Software for Ghazipur Companies",
    description:
      "Custom inventory, GST billing, and CRM tools for Ghazipur agro and industrial suppliers, clinics, retailers, and commercial agencies.",
    h1: "Custom Operations Software for Ghazipur Businesses",
    intro:
      "Agro and industrial suppliers handle products and quotes; clinics coordinate appointments; retailers follow stock; commercial agencies track leads. We scope a Ghazipur software project from the workflow and data each team is comfortable managing.",
    localContext:
      "A supplier may need seasonal product records and delivery-area enquiries, while a retailer needs stock and billing steps. Clinics require strict privacy boundaries, and agencies may benefit from a simple CRM that makes follow-up ownership visible.",
    deliverables: [
      "Inventory, billing, CRM, or enquiry workflow mapping for the chosen business type.",
      "Custom dashboards and records for agreed users, fields, and status changes.",
      "Data import and reporting requirements documented before development.",
      "Testing and handover, with GST and sensitive-data requirements reviewed by relevant professionals."
    ],
    workflow: [
      "Select the highest-friction task and document its inputs, exceptions, and responsible users.",
      "Agree what product, customer, appointment, or lead information the system should retain.",
      "Test a small release with sample data and review tax or privacy requirements before launch."
    ],
    faqs: [
      {
        question: "Can Ghazipur agro suppliers track seasonal stock and buyer enquiries?",
        answer:
          "A tool can record products, season notes, stock updates, and quote follow-ups. Availability information still needs to be maintained by the supplier."
      },
      {
        question: "Can a clinic use a CRM without storing medical records?",
        answer:
          "A narrowly scoped enquiry or appointment workflow may be possible, but the clinic must decide what data is necessary and approve privacy and access controls."
      },
      {
        question: "Can commercial agencies use custom CRM and reporting?",
        answer:
          "Yes. Lead status, ownership, reminders, and agreed reports can be scoped around the agency's process and current tools."
      }
    ]
  }
];

export function getServiceCitySlug(page: ServiceCityPageContent) {
  return `${page.serviceSlug}-${page.citySlug}`;
}

export function getServiceCityPage(slug: string) {
  return serviceCityPages.find((page) => getServiceCitySlug(page) === slug);
}

export function getServiceCityPagesForService(serviceSlug: string) {
  return serviceCityPages.filter((page) => page.serviceSlug === serviceSlug);
}

export function getServiceCityPagesForCity(citySlug: string) {
  return serviceCityPages.filter((page) => page.citySlug === citySlug);
}
