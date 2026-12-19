import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { EnquiryProvider } from "@/context/EnquiryContext";
import {
  getServiceCityPagesForCity,
  getServiceCitySlug,
  type ServiceCityPageContent
} from "@/config/service-city-pages";
import { siteConfig } from "@/config/site";

export function ServiceCityLandingPage({ page }: { page: ServiceCityPageContent }) {
  const slug = getServiceCitySlug(page);
  const canonicalUrl = `${siteConfig.url}/${slug}`;
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello ZORVANI Digital, I am interested in ${page.serviceName} for my business in ${page.city}. Please share the next steps.`
  )}`;
  const relatedCityPages = getServiceCityPagesForCity(page.citySlug).filter(
    (relatedPage) => getServiceCitySlug(relatedPage) !== slug
  );
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${siteConfig.url}/#business`,
        name: siteConfig.name,
        url: siteConfig.url,
        telephone: siteConfig.displayPhone,
        email: siteConfig.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.address.locality,
          addressRegion: siteConfig.address.region,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.country
        }
      },
      {
        "@type": "Service",
        "@id": `${canonicalUrl}/#service`,
        name: `${page.serviceName} in ${page.city}`,
        serviceType: page.serviceName,
        description: page.description,
        url: canonicalUrl,
        provider: { "@id": `${siteConfig.url}/#business` },
        areaServed: { "@type": "City", name: page.city }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${siteConfig.url}/services`
          },
          {
            "@type": "ListItem",
            position: 3,
            name: page.serviceName,
            item: `${siteConfig.url}/services/${page.serviceSlug}`
          },
          {
            "@type": "ListItem",
            position: 4,
            name: `${page.serviceName} in ${page.city}`,
            item: canonicalUrl
          }
        ]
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
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/services" className="hover:text-blue-600">Services</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-slate-800">
                  {page.serviceName} in {page.city}
                </li>
              </ol>
            </nav>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
              {page.serviceName} · {page.city}
            </p>
            <h1 className="mt-3 max-w-4xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              {page.h1}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">
              {page.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                Discuss {page.serviceName} in {page.city}
              </a>
              <Link
                href={`/services/${page.serviceSlug}`}
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-blue-300"
              >
                Explore {page.serviceName}
              </Link>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
            <div className="space-y-10 lg:col-span-2">
              <section>
                <h2 className="text-2xl font-bold text-slate-900">
                  Local context for {page.city}
                </h2>
                <p className="mt-4 leading-relaxed text-slate-600">{page.localContext}</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900">
                  What this {page.serviceName.toLowerCase()} scope can include
                </h2>
                <ul className="mt-5 grid gap-3">
                  {page.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="rounded-xl border border-slate-200 bg-white p-4 leading-relaxed text-slate-700"
                    >
                      {deliverable}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900">A practical project workflow</h2>
                <ol className="mt-5 grid gap-3">
                  {page.workflow.map((step, index) => (
                    <li
                      key={step}
                      className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <span className="font-bold text-blue-700" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-relaxed text-slate-700">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900">
                  {page.city} {page.serviceName} FAQs
                </h2>
                <div className="mt-5 grid gap-3">
                  {page.faqs.map((faq) => (
                    <article
                      key={faq.question}
                      className="rounded-2xl border border-slate-200 bg-white p-5"
                    >
                      <h3 className="font-bold text-slate-900">{faq.question}</h3>
                      <p className="mt-2 leading-relaxed text-slate-600">{faq.answer}</p>
                    </article>
                  ))}
                </div>
              </section>
            </div>

            <aside className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-xl font-bold text-slate-900">
                Other services in {page.city}
              </h2>
              <ul className="mt-4 space-y-3">
                {relatedCityPages.map((relatedPage) => (
                  <li key={getServiceCitySlug(relatedPage)}>
                    <Link
                      href={`/${getServiceCitySlug(relatedPage)}`}
                      className="font-semibold text-blue-700 hover:text-blue-900"
                    >
                      {relatedPage.serviceName}
                    </Link>
                  </li>
                ))}
              </ul>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex justify-center rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                Request a {page.city} consultation
              </a>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </EnquiryProvider>
  );
}
