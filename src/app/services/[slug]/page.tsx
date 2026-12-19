import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { EnquiryProvider } from "@/context/EnquiryContext";
import { getServiceItem, getServicePage, servicePages } from "@/config/service-pages";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/config/services";
import {
  getServiceCityPagesForService,
  getServiceCitySlug
} from "@/config/service-city-pages";

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};
  const canonicalUrl = `${siteConfig.url}/services/${page.slug}`;

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${page.title} | ZORVANI Digital`,
      description: page.description,
      url: canonicalUrl,
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.title} | ZORVANI Digital`,
      description: page.description
    }
  };
}

export default async function ServiceDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getServicePage(slug);
  const service = getServiceItem(slug);
  if (!page || !service) notFound();

  const otherServices = servicesData.filter((item) => item.slug !== slug);
  const canonicalUrl = `${siteConfig.url}/services/${page.slug}`;
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello ZORVANI Digital, I would like to discuss ${page.title}. Please share the next steps.`
  )}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${canonicalUrl}/#service`,
        name: page.title,
        description: page.description,
        url: canonicalUrl,
        provider: { "@id": `${siteConfig.url}/#business` },
        areaServed: [...siteConfig.serviceCities, "Uttar Pradesh", "India"],
        serviceType: page.title
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
          { "@type": "ListItem", position: 3, name: page.title, item: canonicalUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}/#faq`,
        mainEntity: page.faqs.map((faq) => ({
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
                <li><Link href="/services" className="hover:text-blue-600">Services</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-slate-800">{page.title}</li>
              </ol>
            </nav>
            <h1 className="max-w-4xl text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              {page.h1}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">{page.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#contact" className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">
                Discuss Your Project
              </Link>
              <Link href="/#portfolio" className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-blue-300">
                View Selected Work
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">
              <section>
                <h2 className="text-3xl font-bold text-slate-900">Who this service is for</h2>
                <ul className="mt-6 grid gap-3">
                  {page.audience.map((item) => (
                    <li key={item} className="rounded-xl border border-slate-200 bg-white p-4 text-slate-700">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-3xl font-bold text-slate-900">Problems We Solve</h2>
                <ul className="mt-6 grid gap-3">
                  {page.problems.map((problem) => (
                    <li key={problem} className="rounded-xl border border-slate-200 bg-white p-4 text-slate-700">{problem}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-3xl font-bold text-slate-900">Deliverables and Business Benefits</h2>
                <ul className="mt-6 grid gap-3">
                  {page.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-slate-700">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.technologies.map((technology) => (
                    <span key={technology} className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
                      {technology}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-3xl font-bold text-slate-900">Our Process</h2>
                <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                  {page.process.map((step, index) => (
                    <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                      <p className="text-xs font-bold text-blue-600">STEP {index + 1}</p>
                      <h3 className="mt-2 text-xl font-bold text-slate-900">{step.title}</h3>
                      <p className="mt-2 leading-relaxed text-slate-600">{step.description}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6">
                <h2 className="text-2xl font-bold text-slate-900">Proof and relevant work</h2>
                <p className="mt-3 leading-relaxed text-slate-700">{page.proof}</p>
                <Link href="/#portfolio" className="mt-4 inline-flex font-semibold text-blue-700 hover:text-blue-900">
                  Explore selected project examples
                </Link>
              </section>
            </div>

            <aside className="lg:col-span-1">
              <div className="sticky top-24 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h2 className="text-xl font-bold text-slate-900">Included Scope</h2>
                <ul className="mt-4 space-y-3">
                  {service.deliverables.map((deliverable) => (
                    <li key={deliverable} className="text-sm text-slate-700">{deliverable}</li>
                  ))}
                </ul>
                <Link href="/#contact" className="mt-6 flex justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">
                  Request a Consultation
                </Link>
              </div>
            </aside>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-slate-900">Indicative INR Pricing</h2>
            <p className="mt-3 max-w-3xl text-slate-600">
              These starting ranges help with planning. Final pricing depends on the agreed scope,
              content, integrations, and timeline.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {page.pricing.map((tier) => (
                <article key={tier.name} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="font-bold text-slate-900">{tier.name}</h3>
                  <p className="mt-2 text-xl font-extrabold text-blue-700">{tier.price}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{tier.description}</p>
                </article>
              ))}
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
            >
              Discuss {page.title} on WhatsApp
            </a>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
            <div className="mt-6 grid gap-3">
              {page.faqs.map((faq) => (
                <article key={faq.question} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="font-bold text-slate-900">{faq.question}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900">Related Services</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {otherServices.map((item) => (
                <Link key={item.id} href={`/services/${item.slug}`} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700">
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-slate-50 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900">
              {page.title} by city
            </h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {getServiceCityPagesForService(page.slug).map((cityPage) => (
                <li key={getServiceCitySlug(cityPage)}>
                  <Link
                    href={`/${getServiceCitySlug(cityPage)}`}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700"
                  >
                    {cityPage.city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </EnquiryProvider>
  );
}
