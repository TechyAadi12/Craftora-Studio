"use client";

import React from "react";
import { servicesData } from "@/config/services";
import { useEnquiry } from "@/context/EnquiryContext";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { FadeUp } from "@/components/ui/MotionPrimitives";

export const Services: React.FC = () => {
  const { navigateToEnquiry } = useEnquiry();

  return (
    <section id="services" className="py-20 sm:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="max-w-2xl mb-12 sm:mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">
            Our Core Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            Digital Solutions Built Around Your Business.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            From building your online presence to optimizing business operations, we deliver digital
            solutions designed around your business goals.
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
