import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { EnquiryProvider } from "@/context/EnquiryContext";
import { servicesData } from "@/config/services";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Digital Services",
  description:
    "Explore Craftora Studio's website development, SEO, social media management, and custom business software services.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Digital Services | Craftora Studio",
    description:
      "Website development, SEO, social media management, and business automation services for growing businesses.",
    url: "/services",
    type: "website"
  }
};

export default function ServicesPage() {
  return (
    <EnquiryProvider>
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
              <ol className="flex items-center gap-2">
                <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-slate-800">Services</li>
              </ol>
            </nav>
            <h1 className="max-w-3xl text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              Digital Services for Sustainable Business Growth
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
              Choose a focused service or discuss a connected website, search, content, and software project with our team.
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {servicesData.map((service) => (
              <article key={service.id} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Service {service.number}</p>
                <h2 className="mt-3 text-2xl font-bold text-slate-900">{service.title}</h2>
                <p className="mt-3 leading-relaxed text-slate-600">{service.shortDescription}</p>
                <Link
                  href={`/services/${service.slug}`}
                  className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Explore {service.title}
                </Link>
              </article>
            ))}
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CollectionPage",
              "@id": `${siteConfig.url}/services/#webpage`,
              name: "Digital Services",
              url: `${siteConfig.url}/services`,
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              mainEntity: servicesData.map((service) => ({
                "@type": "Service",
                name: service.title,
                description: service.shortDescription,
                url: `${siteConfig.url}/services/${service.slug}`
              }))
            }).replace(/</g, "\\u003c")
          }}
        />
      </main>
      <Footer />
      <WhatsAppButton />
    </EnquiryProvider>
  );
}
