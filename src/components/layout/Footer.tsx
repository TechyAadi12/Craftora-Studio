"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/config/services";
import { useEnquiry } from "@/context/EnquiryContext";
import { getFloatingWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Mail, MapPin, ArrowUp, MessageSquare, Phone, X } from "lucide-react";

type LegalDocType = "privacy" | "terms" | null;

const emptySubscribe = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export const Footer: React.FC = () => {
  const { navigateToEnquiry } = useEnquiry();
  const year = useSyncExternalStore(emptySubscribe, getClientYear, getServerYear);
  const [legalModal, setLegalModal] = useState<LegalDocType>(null);

  useEffect(() => {
    if (!legalModal) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLegalModal(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [legalModal]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappDirectUrl = getFloatingWhatsAppUrl();

  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-slate-800/90">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="inline-block focus-visible:outline-2 focus-visible:outline-blue-500 rounded-lg"
            >
              <BrandLogo variant="light" />
            </a>
            <p className="text-sm text-slate-400 leading-relaxed">
              {siteConfig.description}
            </p>
            <p className="text-xs font-medium text-blue-400">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors inline-block py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  className="text-slate-400 hover:text-white transition-colors inline-block py-0.5"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {servicesData.map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => navigateToEnquiry(svc.title, "footer_service_link")}
                    className="text-slate-400 hover:text-white transition-colors text-left cursor-pointer py-0.5"
                  >
                    {svc.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-2.5 text-slate-400 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span className="break-all">{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.telHref}
                  className="flex items-start gap-2.5 text-slate-400 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>{siteConfig.displayPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", {
                      category: "conversion",
                      label: "footer_whatsapp_link"
                    })
                  }
                  className="flex items-start gap-2.5 text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>WhatsApp: {siteConfig.displayPhone}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>{siteConfig.location}</span>
              </li>
            </ul>

            {/* Social Media Links */}
            <div className="flex items-center gap-3 mt-5">
              {Object.entries(siteConfig.socialLinks).map(([platform, url]) => {
                if (!url) return null;
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Craftora Studio on ${platform}`}
                    className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-xs font-medium text-slate-300 hover:text-white border border-slate-700 capitalize transition-colors"
                  >
                    {platform}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Footer Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal("privacy")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal("terms")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Lightweight Frontend Legal Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-xl bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h3 id="legal-modal-title" className="text-lg font-bold text-slate-900">
                {legalModal === "privacy" ? "Privacy Policy" : "Terms & Conditions"}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal modal"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 text-sm text-slate-600 space-y-3 leading-relaxed max-h-[70vh] overflow-y-auto">
              {legalModal === "privacy" ? (
                <>
                  <p>
                    <strong>Zero Server Storage:</strong> Craftora Studio&apos;s website operates
                    entirely as a frontend experience. Information entered into the enquiry form is
                    formatted locally in your browser solely to prefill your WhatsApp message.
                  </p>
                  <p>
                    We do not store, log, or sell enquiry submissions on a backend database. When
                    you choose to initiate a chat on WhatsApp, your communication is governed by
                    WhatsApp&apos;s privacy terms.
                  </p>
                  <p>
                    If optional privacy-compliant analytics are enabled, only aggregate traffic
                    interactions are measured without storing personal form fields.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong>Project Scope &amp; Ownership:</strong> All website development, SEO,
                    social media, and custom software engagements are delivered against an agreed
                    written scope, milestone schedule, and transparent quotation.
                  </p>
                  <p>
                    Upon full milestone settlement, clients receive complete ownership of their
                    custom source code and deliverables as specified in the project agreement.
                  </p>
                  <p>
                    Portfolio items displayed on this site showcase live websites and applications
                    developed by Craftora Studio to illustrate our design and engineering standards.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
