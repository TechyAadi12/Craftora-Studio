"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useEnquiry } from "@/context/EnquiryContext";
import {
  ArrowRight,
  ArrowDown,
  Globe,
  TrendingUp,
  Share2,
  Cpu,
  CheckCircle2,
  ShieldCheck,
  Code2,
  Sparkles
} from "lucide-react";

const serviceIndicators = [
  { label: "Website Development", icon: Globe, service: "Website Development" },
  { label: "SEO Optimization", icon: TrendingUp, service: "SEO Optimization" },
  { label: "Social Media", icon: Share2, service: "Social Media Management" },
  { label: "Business Software", icon: Cpu, service: "Business Software Solutions" }
];

const techIndicators = ["Next.js", "React", "TypeScript", "Tailwind CSS"];

export const Hero: React.FC = () => {
  const { navigateToEnquiry } = useEnquiry();
  const shouldReduceMotion = useReducedMotion();

  const scrollToServices = () => {
    const el = document.getElementById("services");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-[#EFF6FF]/45 to-[#F8FAFC] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-slate-200/70"
    >
      {/* Subtle architectural dot-grid with smooth radial fade */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] opacity-45 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_40%,#000_55%,transparent_100%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-36 right-[-4%] w-[580px] h-[580px] rounded-full bg-blue-200/40 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-24 w-[460px] h-[460px] rounded-full bg-indigo-100/50 blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Brand Value Proposition & CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Trust / Agency Positioning Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-2xs text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-blue-600" aria-hidden="true" />
              <span>Digital Growth &amp; Business Technology Partner</span>
            </div>

            {/* Primary Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.25rem] font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              Digital Agency in India for{" "}
              <span className="text-blue-600">Websites, SEO &amp; Growth.</span>
            </h1>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              ZORVANI Digital helps Indian businesses grow with professional website development,
              search engine optimization, social media management, and business automation solutions
              built for measurable enquiries and sustainable operations.
            </p>

            {/* Service Category Indicators */}
            <div className="flex flex-wrap gap-2 pt-1">
              {serviceIndicators.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => navigateToEnquiry(item.service, "hero_service_pill")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-blue-50 text-xs font-medium text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-200 transition-colors cursor-pointer"
                  >
                    <Icon className="w-3.5 h-3.5 text-blue-600" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => navigateToEnquiry(undefined, "hero_start_project")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm sm:text-base shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-600/25 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={scrollToServices}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm sm:text-base border border-slate-200 hover:border-slate-300 shadow-2xs transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span>Explore Our Services</span>
              </button>
            </div>

            {/* Trust-Oriented Messaging & Stack Indicators */}
            <div className="pt-4 border-t border-slate-200/80 space-y-3">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  India &amp; International Clients
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  100% Source Code Ownership
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  Direct WhatsApp Consultation
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1 font-semibold text-slate-600">
                  <Code2 className="w-3.5 h-3.5 text-slate-500" />
                  Engineered with:
                </span>
                {techIndicators.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono border border-slate-200/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Custom Layered Interface & Dashboard Composition */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Main Browser Mockup Card */}
              <div className="relative bg-white rounded-2xl border border-slate-200 shadow-2xl shadow-slate-300/40 overflow-hidden">
                {/* Browser Chrome */}
                <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="px-3 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-mono text-slate-500">
                    Digital workspace / ZORVANI Digital
                  </div>
                  <div className="w-10" />
                </div>

                {/* Inner Workspace Composition */}
                <div className="p-5 sm:p-6 bg-gradient-to-br from-white via-slate-50/70 to-blue-50/40 space-y-5">
                  {/* Dark Executive Header Panel */}
                  <div className="rounded-xl bg-[#0F172A] p-5 text-white relative overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="absolute right-0 top-0 w-36 h-36 bg-blue-600/20 rounded-full blur-2xl"
                    />
                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-300">
                          Unified Digital Stack
                        </span>
                        <p className="font-display text-base sm:text-lg font-bold mt-1">
                          Web, Search &amp; Business Operations
                        </p>
                        <p className="text-xs text-slate-300 mt-1 max-w-xs">
                          Modular architecture tailored for conversions, organic visibility, and
                          workflow automation.
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-blue-600 text-[11px] font-semibold shrink-0">
                        Production Ready
                      </span>
                    </div>

                    {/* Visual Architecture Progress Bars */}
                    <div className="mt-4 grid grid-cols-3 gap-2.5">
                      <div className="rounded-lg bg-slate-800/90 border border-slate-700 p-2.5">
                        <p className="text-[10px] text-slate-400">Frontend UI</p>
                        <p className="text-xs font-semibold text-white mt-0.5">Next.js + TS</p>
                      </div>
                      <div className="rounded-lg bg-slate-800/90 border border-slate-700 p-2.5">
                        <p className="text-[10px] text-slate-400">Search Intent</p>
                        <p className="text-xs font-semibold text-white mt-0.5">Technical SEO</p>
                      </div>
                      <div className="rounded-lg bg-slate-800/90 border border-slate-700 p-2.5">
                        <p className="text-[10px] text-slate-400">Lead Flow</p>
                        <p className="text-xs font-semibold text-emerald-400 mt-0.5">WhatsApp Direct</p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Split: SEO & Software Modules */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-white p-4 border border-slate-200 shadow-2xs">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-slate-900">
                          SEO &amp; Content Readiness
                        </span>
                        <TrendingUp className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] text-slate-600">
                          <span>Semantic Structure</span>
                          <span className="font-semibold text-slate-900">Configured</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div className="h-full w-11/12 rounded-full bg-blue-600" />
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-slate-600 pt-1">
                          <span>Schema &amp; Sitemap</span>
                          <span className="font-semibold text-slate-900">Indexed</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div className="h-full w-full rounded-full bg-emerald-500" />
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl bg-white p-4 border border-slate-200 shadow-2xs">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-slate-900">
                          Custom Software Module
                        </span>
                        <Cpu className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="space-y-2 text-[11px]">
                        <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-100">
                          <span className="text-slate-700 font-medium">Inventory &amp; Billing</span>
                          <span className="text-blue-600 font-semibold">Custom</span>
                        </div>
                        <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-100">
                          <span className="text-slate-700 font-medium">CRM &amp; Automation</span>
                          <span className="text-emerald-600 font-semibold">Active</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtle Floating Responsive Mobile Card */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:block absolute -bottom-5 -left-5 w-48 bg-white rounded-xl border border-slate-200 p-3.5 shadow-xl"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-[11px] font-bold text-slate-900">Mobile-First UX</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Responsive from 320px smartphones to 1920px displays.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="mt-12 lg:mt-16 flex justify-center">
          <button
            type="button"
            onClick={scrollToServices}
            aria-label="Scroll down to explore services"
            className="inline-flex flex-col items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors cursor-pointer"
          >
            <span>Explore Capabilities</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};
