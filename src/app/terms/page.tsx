import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EnquiryProvider } from "@/context/EnquiryContext";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Review project scope, payments, delivery, ownership, and website-use terms for ZORVANI Digital engagements.",
  alternates: { canonical: `${siteConfig.url}/terms` },
  openGraph: {
    title: "Terms & Conditions | ZORVANI Digital",
    description:
      "Review project scope, payments, delivery, ownership, and website-use terms for ZORVANI Digital engagements.",
    url: `${siteConfig.url}/terms`,
    type: "website"
  },
  robots: { index: true, follow: true }
};

export default function TermsPage() {
  return (
    <EnquiryProvider>
      <Navbar />
      <main id="main-content" className="flex-1 bg-white">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-slate-800">Terms &amp; Conditions</li>
            </ol>
          </nav>
          <h1 className="text-4xl font-extrabold text-slate-900">Terms &amp; Conditions</h1>

          <h2 className="mt-10 text-2xl font-bold text-slate-900">Project scope</h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            Website, SEO, social media, and software engagements are governed by the written scope and quotation agreed before work begins. Changes in features, content, integrations, or delivery expectations should be documented and approved.
          </p>

          <h2 className="mt-8 text-2xl font-bold text-slate-900">Payments and delivery</h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            Where agreed, projects may use milestone payments. Delivery dates depend on timely access, feedback, approved content, and third-party approvals. Hosting and external platform fees are separate unless explicitly included.
          </p>

          <h2 className="mt-8 text-2xl font-bold text-slate-900">Source code and project assets</h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            Ownership of custom source code and project-specific deliverables is transferred according to the signed project agreement and full settlement of applicable milestone payments.
          </p>

          <h2 className="mt-8 text-2xl font-bold text-slate-900">Website use</h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            You may use this website for lawful project enquiries and review of ZORVANI Digital&apos;s services. Information on this site is provided for general project planning and may change as services evolve.
          </p>
        </article>
      </main>
      <Footer />
      <WhatsAppButton />
    </EnquiryProvider>
  );
}
