import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EnquiryProvider } from "@/context/EnquiryContext";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read how ZORVANI Digital handles website enquiries, WhatsApp communication, analytics, and personal information.",
  alternates: { canonical: `${siteConfig.url}/privacy-policy` },
  openGraph: {
    title: "Privacy Policy | ZORVANI Digital",
    description:
      "Read how ZORVANI Digital handles website enquiries, WhatsApp communication, analytics, and personal information.",
    url: `${siteConfig.url}/privacy-policy`,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | ZORVANI Digital",
    description:
      "Read how ZORVANI Digital handles website enquiries, WhatsApp communication, analytics, and personal information."
  },
  robots: { index: true, follow: true }
};

export default function PrivacyPolicyPage() {
  return (
    <EnquiryProvider>
      <Navbar />
      <main id="main-content" className="flex-1 bg-white">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-slate-800">Privacy Policy</li>
            </ol>
          </nav>
          <h1 className="text-4xl font-extrabold text-slate-900">Privacy Policy</h1>
          <p className="mt-5 text-slate-600 leading-relaxed">
            This policy explains how ZORVANI Digital handles information submitted through or collected from this website.
          </p>

          <h2 className="mt-10 text-2xl font-bold text-slate-900">Enquiry information</h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            The enquiry form prepares the information entered by a visitor as a WhatsApp message. The website does not send or store the form submission in a backend database. You may choose whether to send the prepared message through WhatsApp.
          </p>

          <h2 className="mt-8 text-2xl font-bold text-slate-900">WhatsApp communication</h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            Messages sent through WhatsApp are processed by WhatsApp and subject to WhatsApp&apos;s terms and privacy practices. Please avoid including sensitive information unless it is necessary for the project discussion.
          </p>

          <h2 className="mt-8 text-2xl font-bold text-slate-900">Analytics</h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            Google Analytics or Google Tag Manager may be enabled only through configured environment variables. When configured, aggregate usage information may be used to understand website performance and improve the service.
          </p>

          <h2 className="mt-8 text-2xl font-bold text-slate-900">Contact</h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            Questions about this policy can be sent to <a className="text-blue-600" href="mailto:pandeyaadi3112@gmail.com">pandeyaadi3112@gmail.com</a>.
          </p>
        </article>
      </main>
      <Footer />
      <WhatsAppButton />
    </EnquiryProvider>
  );
}
