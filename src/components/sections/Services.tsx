"use client";

import React from "react";
import { servicesData } from "@/config/services";
import { useEnquiry } from "@/context/EnquiryContext";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { FadeUp } from "@/components/ui/MotionPrimitives";

export const Services: React.FC = () => {
  const { navigateToEnquiry } = useEnquiry();

  return (
    <section
      id="services"
      className="relative overflow-hidden py-20 sm:py-24 bg-gradient-to-b from-white via-[#F8FAFC]/80 to-white border-b border-slate-200/80"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[320px] rounded-full bg-blue-50/70 blur-3xl pointer-events-none"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="max-w-2xl mb-12 sm:mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">
            Our Core Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            Website Development, SEO &amp; Business Automation Services.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            ZORVANI Digital combines website development, technical SEO, social media marketing,
            and custom business software to improve online visibility, customer enquiries, and
            day-to-day efficiency.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {servicesData.map((service, index) => (
            <FadeUp key={service.id} delay={index * 0.07} className="h-full">
              <ServiceCard
                service={service}
                onSelectService={(title) => navigateToEnquiry(title, "service_card_cta")}
              />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};
