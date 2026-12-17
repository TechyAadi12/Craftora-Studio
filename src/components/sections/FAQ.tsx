"use client";

import React from "react";
import { faqData } from "@/config/content";
import { Accordion } from "@/components/ui/Accordion";
import { FadeUp } from "@/components/ui/MotionPrimitives";

export const FAQ: React.FC = () => {
  return (
    <section id="faq" className="py-20 sm:py-24 bg-gradient-to-b from-[#F8FAFC] to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">
            Clarity &amp; Policies
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            Website Development, SEO &amp; Software FAQs.
          </h2>
          <p className="text-base text-slate-600">
            Straightforward answers on how we scope projects, timelines, code ownership, and
            ongoing support.
          </p>
        </FadeUp>

        <FadeUp delay={0.08}>
          <Accordion items={faqData} />
        </FadeUp>
      </div>
    </section>
  );
};
