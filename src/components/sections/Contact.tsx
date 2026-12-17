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
    <section
      id="contact"
      className="relative overflow-hidden py-20 sm:py-24 bg-[#0F172A] text-white border-b border-slate-800"
    >
      {/* Subtle ambient glows and dark dot-grid for visual depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-30 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_50%,#000_40%,transparent_100%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-28 -left-24 w-[480px] h-[480px] rounded-full bg-blue-600/18 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 right-[-6%] w-[520px] h-[520px] rounded-full bg-indigo-500/12 blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Agency Context & Direct Channels */}
          <FadeUp className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">
                Start a Conversation
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Request a Website, SEO or Automation Consultation.
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Tell us about your business, target city, and digital requirement. ZORVANI Digital
                can help scope a website, local SEO campaign, social media plan, WhatsApp workflow,
                CRM solution, or custom software project for your team.
              </p>
            </div>

            {/* Direct WhatsApp Card */}
            <div className="bg-slate-900/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/80 shadow-lg space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Instant WhatsApp Connect</h3>
                  <p className="text-xs text-slate-300 mt-0.5">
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
                className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EB958] text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm shadow-emerald-600/20"
              >
                <span>Open Direct WhatsApp ({siteConfig.displayPhone})</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Email & Markets */}
            <div className="bg-slate-900/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/80 shadow-lg space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Business Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm font-semibold text-white hover:text-blue-400 transition-colors break-all"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={siteConfig.telHref}
                    className="text-sm font-semibold text-white hover:text-blue-400 transition-colors"
                  >
                    {siteConfig.displayPhone}
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-start gap-3">
                <Globe2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Serving Markets
                  </p>
                  <p className="text-sm text-slate-300 mt-0.5">
                    India (Tier 1, 2 &amp; 3 Cities) &bull; US, UK, Canada, Australia
                  </p>
                </div>
              </div>
            </div>

            {/* What happens next */}
            <div className="rounded-2xl bg-slate-800/65 text-white p-6 border border-slate-700/80 space-y-3">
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
