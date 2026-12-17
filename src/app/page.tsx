import { siteConfig } from "@/config/site";
import { servicesData } from "@/config/services";
import { projectsData } from "@/config/projects";
import { faqData } from "@/config/content";
import { EnquiryProvider } from "@/context/EnquiryContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { Portfolio } from "@/components/sections/Portfolio";
import { Contact } from "@/components/sections/Contact";
import { FAQ } from "@/components/sections/FAQ";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/icon.svg`
        },
        email: siteConfig.email,
        telephone: siteConfig.displayPhone,
        description: siteConfig.description,
        areaServed: [
          ...siteConfig.primaryMarkets.map((market) => ({
            "@type": "Country",
            name: market
          })),
          ...siteConfig.serviceCities.map((city) => ({
            "@type": "City",
            name: city,
            containedInPlace: {
              "@type": "Country",
              name: "India"
            }
          }))
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: siteConfig.email,
          telephone: siteConfig.displayPhone,
          availableLanguage: ["English", "Hindi"]
        }
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "en",
        publisher: {
          "@id": `${siteConfig.url}/#organization`
        }
      },
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/#webpage`,
        url: siteConfig.url,
        name: "ZORVANI Digital | Website Development, SEO & Business Automation India",
        description: siteConfig.description,
        inLanguage: "en",
        isPartOf: {
          "@id": `${siteConfig.url}/#website`
        },
        about: {
          "@id": `${siteConfig.url}/#service`
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/opengraph-image`
        }
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.url}/#service`,
        name: siteConfig.name,
        url: siteConfig.url,
        image: `${siteConfig.url}/opengraph-image`,
        email: siteConfig.email,
        telephone: siteConfig.displayPhone,
        description: siteConfig.description,
        provider: {
          "@id": `${siteConfig.url}/#organization`
        },
        areaServed: [
          ...siteConfig.primaryMarkets.map((market) => ({
            "@type": "Country",
            name: market
          })),
          ...siteConfig.serviceCities.map((city) => ({
            "@type": "City",
            name: city,
            containedInPlace: {
              "@type": "Country",
              name: "India"
            }
          }))
        ],
        serviceType: servicesData.map((service) => service.title),
        knowsAbout: [
          "Website Development",
          "Next.js Development",
          "Ecommerce Website Development",
          "Technical SEO Optimization",
          "Local SEO",
          "Social Media Management",
          "Custom Business Software Development",
          "Business Process Automation"
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Digital Solutions & Creative Technology Services",
          itemListElement: servicesData.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.shortDescription,
              serviceOutput: service.deliverables.join(", ")
            }
          }))
        }
      },
      {
        "@type": "ItemList",
        "@id": `${siteConfig.url}/#portfolio`,
        name: "Selected Work & Digital Experiences",
        itemListElement: projectsData.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.name,
            description: project.description,
            url: project.liveUrl,
            genre: project.category,
            creator: {
              "@id": `${siteConfig.url}/#organization`
            }
          }
        }))
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}/#faq`,
        mainEntity: faqData.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer
          }
        }))
      }
    ]
  };

  return (
    <EnquiryProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c")
        }}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-600 focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <Services />
        <About />
        <Portfolio />
        <Contact />
        <FAQ />
      </main>

      <Footer />
      <WhatsAppButton />
    </EnquiryProvider>
  );
}
