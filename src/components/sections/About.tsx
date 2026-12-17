"use client";

import React from "react";
import { processSteps } from "@/config/content";
import { useEnquiry } from "@/context/EnquiryContext";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import {
  Target,
  Compass,
  CheckCircle2,
  Layers,
  Shield,
  Zap,
  MessageCircle,
  TrendingUp,
  ArrowRight
} from "lucide-react";

const differentiators = [
  {
    title: "Customized Solutions",
    description: "Every website and software tool is tailored to your workflows rather than forced into rigid templates.",
    icon: Layers
  },
  {
    title: "Modern Technologies",
    description: "Built with Next.js, React, and TypeScript for clean maintainability and crisp responsiveness.",
    icon: Zap
  },
  {
    title: "Transparent Communication",
    description: "Clear milestone expectations, direct WhatsApp updates, and honest technical guidance at every stage.",
    icon: MessageCircle
  },
  {
    title: "Performance-Focused Development",
    description: "Lightweight frontend architecture engineered for fast loading across mobile and desktop connections.",
    icon: TrendingUp
  },
  {
    title: "Scalable Solutions",
    description: "Modular foundations structured so new pages, catalogs, or software features can be added cleanly.",
    icon: Layers
  },
  {
    title: "Business-Oriented Thinking",
    description: "Design and engineering decisions anchored around customer acquisition, clarity, and operational efficiency.",
    icon: Target
  },
  {
    title: "Reliable Project Support",
    description: "Dependable post-launch assistance, maintenance options, and full source-code handover.",
    icon: Shield
  }
];

export const About: React.FC = () => {
  const { navigateToEnquiry } = useEnquiry();

  return (
    <section
      id="about"
      className="relative overflow-hidden py-20 sm:py-24 bg-gradient-to-b from-[#F1F5F9] via-[#F1F5F9] to-[#E2E8F0]/50 border-b border-slate-200/80"
    >
      <div
        aria-hidden="true"
        className="absolute -top-24 right-[-6%] w-[500px] h-[500px] rounded-full bg-blue-100/55 blur-3xl pointer-events-none"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Top Introduction + Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <FadeUp className="lg:col-span-6 space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-600">
              About ZORVANI Digital
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Technology Meets Business Growth.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              ZORVANI Digital is a digital growth and business technology partner for small and
              medium enterprises, retailers, manufacturers, automobile businesses, startups,
              clinics, institutes, real estate firms, and service companies across India.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              We bridge the gap between modern software engineering and real-world commercial
              requirements—combining search-ready web development, local SEO, social media strategy,
              WhatsApp automation, CRM solutions, and tailored business software.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigateToEnquiry(undefined, "about_section_cta")}
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
              >
                <span>Discuss your business goals with us</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </FadeUp>

          {/* Mission, Vision & Values Cards */}
          <FadeUp delay={0.1} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-4">
                <Target className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Our Mission</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To equip growing businesses in Tier 1–3 cities and global markets with accessible,
                high-performing digital infrastructure that strengthens customer trust and simplifies
                daily operations.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-4">
                <Compass className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Our Vision</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To be a trusted long-term technology partner recognized for transparent execution,
                practical business software, and measurable digital craftsmanship.
              </p>
            </div>

            <div className="sm:col-span-2 bg-[#0F172A] text-white rounded-2xl p-6 border border-slate-800">
              <h3 className="text-base font-bold mb-3 text-white">
                Core Values &amp; Business-First Approach
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>Clarity over unnecessary complexity</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>Full code ownership &amp; zero lock-in</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>Outcome-focused engineering</span>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>

        {/* Key Differentiators */}
        <div>
          <FadeUp className="mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
              Why Businesses Partner With ZORVANI Digital
            </h3>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              Built on technical rigor, straightforward pricing, and a practical understanding of
              how digital channels support real business growth.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {differentiators.map((item, idx) => {
              const Icon = item.icon;
              return (
                <FadeUp
                  key={item.title}
                  delay={idx * 0.04}
                  className="bg-white rounded-xl p-5 border border-slate-200 hover:border-blue-200 hover:shadow-md transition-all"
                >
                  <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4 text-blue-600" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1.5">{item.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </FadeUp>
              );
            })}
          </div>
        </div>

        {/* 5-Step Work Process: Horizontal on Desktop, Vertical on Mobile */}
        <div>
          <FadeUp className="text-left lg:text-center max-w-2xl lg:mx-auto mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
              How We Work
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3">
              A Structured Five-Step Execution Process
            </h3>
            <p className="text-sm sm:text-base text-slate-600">
              From initial discovery to post-launch growth, every stage follows a clear milestone
              workflow.
            </p>
          </FadeUp>

          <div className="relative">
            {/* Desktop horizontal connector line */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-0.5 bg-slate-200"
            />

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative">
              {processSteps.map((step, idx) => (
                <FadeUp key={step.number} delay={idx * 0.06} className="relative flex lg:block gap-4">
                  {/* Mobile vertical line */}
                  {idx !== processSteps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="lg:hidden absolute left-6 top-12 bottom-[-24px] w-0.5 bg-slate-200"
                    />
                  )}

                  {/* Step Number Circle */}
                  <div className="relative z-10 shrink-0 w-12 h-12 lg:w-14 lg:h-14 lg:mx-auto rounded-full bg-white border-2 border-blue-600 text-blue-600 font-mono text-sm font-bold flex items-center justify-center shadow-xs lg:mb-5">
                    {step.number}
                  </div>

                  {/* Step Content Card */}
                  <div className="flex-1 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs lg:text-center">
                    <h4 className="text-base font-bold text-slate-900">{step.title}</h4>
                    <p className="text-xs font-medium text-blue-600 mb-2">{step.subtitle}</p>
                    <p className="text-xs text-slate-600 leading-relaxed mb-3">
                      {step.description}
                    </p>
                    <div className="pt-3 border-t border-slate-100 flex flex-wrap lg:justify-center gap-1.5">
                      {step.deliverables.map((del) => (
                        <span
                          key={del}
                          className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-50 text-slate-600 border border-slate-200/70"
                        >
                          {del}
                        </span>
                      ))}
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
