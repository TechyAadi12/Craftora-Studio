import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { EnquiryProvider } from "@/context/EnquiryContext";
import { siteConfig } from "@/config/site";
import type { CityPageContent } from "@/config/cities";

export function CityLandingPage({ city }: { city: CityPageContent }) {
  const canonicalUrl = `${siteConfig.url}/${city.slug}`;
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello ZORVANI Digital, I am looking for website development and local SEO in ${city.city}. Please arrange a consultation.`
  )}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${canonicalUrl}/#service`,
        name: `Website Development and Local SEO in ${city.city}`,
        description: city.description,
        url: canonicalUrl,
        areaServed: { "@type": "City", name: city.city },
        provider: { "@id": `${siteConfig.url}/#business` },
        serviceType: ["Website Development", "Local SEO"]
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}/#faq`,
        mainEntity: city.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer }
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
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
              <ol className="flex items-center gap-2">
                <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-slate-800">{city.city}</li>
              </ol>
            </nav>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
              Website Development &amp; Local SEO
            </p>
            <h1 className="mt-3 max-w-4xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              {city.headline}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">{city.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                Discuss your {city.city} project on WhatsApp
              </a>
              <Link
                href="/services/website-development"
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-blue-300"
              >
                Website development services
              </Link>
              <Link
                href="/services/seo-optimization"
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-blue-300"
              >
                Local SEO services
              </Link>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
            <div className="space-y-10 lg:col-span-2">
              <section>
                <h2 className="text-2xl font-bold text-slate-900">
                  Digital priorities for {city.city} businesses
                </h2>
                <p className="mt-4 leading-relaxed text-slate-600">{city.localContext}</p>
              </section>
              <section>
                <h2 className="text-2xl font-bold text-slate-900">Solutions shaped around your sector</h2>
                <ul className="mt-5 grid gap-3">
                  {city.businessNeeds.map((need) => (
                    <li key={need} className="rounded-xl border border-slate-200 bg-white p-4 leading-relaxed text-slate-700">
                      {need}
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h2 className="text-2xl font-bold text-slate-900">{city.workflowTitle}</h2>
                <p className="mt-2 text-sm text-slate-500">
                  An illustrative workflow, not a claim about a completed local client project.
                </p>
                <ol className="mt-5 grid gap-3">
                  {city.workflowSteps.map((step, index) => (
                    <li key={step} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4">
                      <span className="font-bold text-blue-700" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-relaxed text-slate-700">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
              <section className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6">
                <h2 className="text-xl font-bold text-slate-900">
                  Related portfolio example: {city.proofProject}
                </h2>
                <p className="mt-3 leading-relaxed text-slate-700">{city.proofDetail}</p>
                <Link href="/#portfolio" className="mt-4 inline-flex font-semibold text-blue-700 hover:text-blue-900">
                  Explore selected website and software projects
                </Link>
              </section>
              <section>
                <h2 className="text-2xl font-bold text-slate-900">
                  Website development and local SEO FAQs for {city.city}
                </h2>
                <div className="mt-5 grid gap-3">
                  {city.faqs.map((faq) => (
                    <article key={faq.question} className="rounded-2xl border border-slate-200 bg-white p-5">
                      <h3 className="font-bold text-slate-900">{faq.question}</h3>
                      <p className="mt-2 leading-relaxed text-slate-600">{faq.answer}</p>
                    </article>
                  ))}
                </div>
              </section>
            </div>
            <aside className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-xl font-bold text-slate-900">Related digital services</h2>
              <ul className="mt-4 space-y-3">
                {[
                  ["Website development", "website-development"],
                  ["SEO optimization", "seo-optimization"],
                  ["Social media management", "social-media-management"],
                  ["Business software solutions", "business-software-solutions"]
                ].map(([label, slug]) => (
                  <li key={slug}>
                    <Link href={`/services/${slug}`} className="font-semibold text-blue-700 hover:text-blue-900">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-6 flex justify-center rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700">
                Get a {city.city} consultation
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
