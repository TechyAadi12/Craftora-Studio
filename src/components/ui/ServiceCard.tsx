"use client";

import React from "react";
import Link from "next/link";
import { ServiceItem } from "@/types";
import { Globe, TrendingUp, Share2, Cpu, ArrowUpRight, CheckCircle2 } from "lucide-react";

interface ServiceCardProps {
  service: ServiceItem;
  onSelectService: (serviceName: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onSelectService }) => {
  const renderIcon = (name: ServiceItem["iconName"]) => {
    const className =
      "w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300";
    switch (name) {
      case "Globe":
        return <Globe className={className} />;
      case "TrendingUp":
        return <TrendingUp className={className} />;
      case "Share2":
        return <Share2 className={className} />;
      case "Cpu":
        return <Cpu className={className} />;
    }
  };

  return (
    <article className="group relative bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs hover:shadow-xl hover:shadow-slate-200/60 hover:border-blue-200 transition-all duration-300 flex flex-col justify-between h-full">
      <div>
        {/* Top Bar: Icon & Service Number */}
        <div className="flex items-center justify-between mb-6">
          <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center group-hover:scale-105 group-hover:bg-blue-600 group-hover:border-blue-600 transition-all duration-300">
            {renderIcon(service.iconName)}
          </div>
          <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
            SERVICE {service.number}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 tracking-tight group-hover:text-blue-600 transition-colors">
          {service.title}
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed mb-6">
          {service.shortDescription}
        </p>

        {/* Deliverables */}
        <div className="mb-6">
          <h4 className="text-[11px] uppercase tracking-wider font-semibold text-slate-500 mb-3">
            Deliverables &amp; Scope
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2">
            {service.deliverables.map((item, idx) => (
              <li key={idx} className="flex items-start text-xs text-slate-700 leading-snug">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 mr-2 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies / Capabilities */}
        <div className="pt-4 border-t border-slate-100 mb-6">
          <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-500 mb-2.5">
            Core Capabilities &amp; Stack
          </p>
          <div className="flex flex-wrap gap-1.5">
            {service.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-50 text-slate-700 border border-slate-200/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <Link
          href={`/services/${service.slug}`}
          scroll={false}
          className="flex items-center justify-between px-4 py-3 rounded-xl bg-white text-slate-700 hover:text-blue-700 font-semibold text-sm border border-slate-200 hover:border-blue-300 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <span>View Service</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
        <button
          type="button"
          onClick={() => onSelectService(service.title)}
          className="flex items-center justify-between px-4 py-3 rounded-xl bg-slate-50 hover:bg-blue-600 text-slate-900 hover:text-white font-semibold text-sm border border-slate-200 hover:border-blue-600 transition-all duration-200 group/btn cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <span>{service.ctaText}</span>
          <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover/btn:text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </article>
  );
};
