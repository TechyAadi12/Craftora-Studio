"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import { useEnquiry } from "@/context/EnquiryContext";
import { getFloatingWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { Mail, Globe2, MessageSquare, Phone, CheckCircle2, ArrowUpRight } from "lucide-react";

export const Contact: React.FC = () => {
  const { selectedService } = useEnquiry();
  const quickWhatsAppUrl = getFloatingWhatsAppUrl();

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Agency Context & Direct Channels */}
          <FadeUp className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">
                Start a Conversation
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
                Let&apos;s Build Something Great Together.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Tell us about your business requirements, and let&apos;s explore how the right
                digital solution can help you grow.
              </p>
            </div>

            {/* Direct WhatsApp Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Instant WhatsApp Connect</h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Prefer a quick introductory chat before filling out project details?
                  </p>
                </div>
              </div>

              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    category: "conversion",
                    label: "contact_section_direct_whatsapp"
                  })
                }
                className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Open Direct WhatsApp ({siteConfig.displayPhone})</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Email & Markets */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Business Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors break-all"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={siteConfig.telHref}
                    className="text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors"
                  >
                    {siteConfig.displayPhone}
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-start gap-3">
                <Globe2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Serving Markets
                  </p>
                  <p className="text-sm text-slate-700 mt-0.5">
                    India (Tier 1, 2 &amp; 3 Cities) &bull; US, UK, Canada, Australia
                  </p>
                </div>
              </div>
            </div>

            {/* What happens next */}
            <div className="rounded-2xl bg-slate-900 text-white p-6 border border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-white">What Happens After You Submit?</h3>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>
                    Your details are formatted cleanly into a structured WhatsApp brief.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>
                    You review the message and press Send directly in WhatsApp.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>
                    We respond with technical clarity, timeline estimates, and scope options.
                  </span>
                </li>
              </ul>
            </div>
          </FadeUp>

          {/* Right Column: Structured Enquiry Form */}
          <FadeUp delay={0.08} className="lg:col-span-7">
            <EnquiryForm preselectedService={selectedService} />
          </FadeUp>
        </div>
      </div>
    </section>
  );
};
