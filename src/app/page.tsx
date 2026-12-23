import type { Metadata } from "next";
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
import Link from "next/link";
import { faqData } from "@/config/content";
import { siteConfig } from "@/config/site";
import {
  getServiceCityPagesForService,
  getServiceCitySlug,
  serviceCityServices
} from "@/config/service-city-pages";

export const metadata: Metadata = {
  title: { absolute: "Website Development & SEO in Purvanchal | ZORVANI" },
  description: siteConfig.description,
  alternates: { canonical: siteConfig.url },
  openGraph: {
    title: "Website Development & SEO in Purvanchal | ZORVANI",
    description: siteConfig.description,
    url: siteConfig.url,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development & SEO in Purvanchal | ZORVANI",
    description: siteConfig.description
  }
};

export default function Home() {
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };

  return (
    <EnquiryProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData).replace(/</g, "\\u003c")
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
        <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Digital Solutions Across Purvanchal
            </h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
              Explore focused service pages for businesses in Varanasi, Gorakhpur, Prayagraj, Ballia,
              and Ghazipur. Each page covers a specific service and local business context.
            </p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {serviceCityServices.map((service) => (
                <section key={service.slug}>
                  <h3 className="text-xl font-bold text-slate-900">
                    {service.name} by city
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
                    {getServiceCityPagesForService(service.slug).map((page) => (
                      <li key={getServiceCitySlug(page)}>
                        <Link
                          className="font-semibold text-blue-700 hover:text-blue-900"
                          href={`/${getServiceCitySlug(page)}`}
                          scroll={false}
                        >
                          {page.city}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <h3 className="mt-8 text-xl font-bold text-slate-900">Explore Our Services</h3>
            <ul className="mt-4 flex flex-wrap gap-3">
              {[
                ["Website Development", "website-development"],
                ["SEO Optimization", "seo-optimization"],
                ["Social Media Management", "social-media-management"],
                ["Business Software Solutions", "business-software-solutions"]
              ].map(([label, slug]) => (
                <li key={slug}>
                  <Link
                    className="font-semibold text-blue-700 hover:text-blue-900"
                    href={`/services/${slug}`}
                    scroll={false}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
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
