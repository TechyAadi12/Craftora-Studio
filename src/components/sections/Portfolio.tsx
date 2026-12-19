"use client";

import React, { useState } from "react";
import { projectsData, projectCategories } from "@/config/projects";
import { ProjectFilterCategory, ProjectItem } from "@/types";
import { useEnquiry } from "@/context/EnquiryContext";
import { trackEvent } from "@/lib/analytics";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { FadeUp } from "@/components/ui/MotionPrimitives";

export const Portfolio: React.FC = () => {
  const { navigateToEnquiry } = useEnquiry();
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilterCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((project) => project.filterTags.includes(selectedCategory));

  const handleInspect = (project: ProjectItem) => {
    trackEvent("portfolio_interaction", {
      category: "portfolio",
      label: `preview_${project.id}`
    });
    setActiveProject(project);
  };

  const handleRequestSimilar = (project: ProjectItem) => {
    trackEvent("portfolio_interaction", {
      category: "portfolio",
      label: `request_similar_${project.id}`
    });
    navigateToEnquiry(project.recommendedService, `portfolio_${project.id}`);
  };

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden py-20 sm:py-24 bg-gradient-to-b from-white via-[#F8FAFC] to-[#EFF6FF]/60 border-b border-slate-200/80"
    >
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-[-5%] w-[460px] h-[460px] rounded-full bg-blue-100/35 blur-3xl pointer-events-none"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <FadeUp className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">
              Selected Projects
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
              Website Development and Business Software Portfolio.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Explore responsive business websites, e-commerce platforms, and custom SaaS
              applications built for supply, travel, automotive, finance, retail, and productivity
              sectors. Each project demonstrates practical UX, maintainable technology, and clear
              customer inquiry journeys.
            </p>
            <p className="mt-3 text-sm text-slate-500">
              Moneta and Daylight are in-house demos. Project details describe build scope; no
              independently measured business results are claimed here.
            </p>
          </FadeUp>

          {/* Category Filters */}
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter portfolio projects by category"
          >
            {projectCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-slate-900 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project, idx) => (
            <FadeUp key={project.id} delay={idx * 0.05} className="h-full">
              <ProjectCard
                project={project}
                onInspect={handleInspect}
                onRequestSimilar={handleRequestSimilar}
              />
            </FadeUp>
          ))}
        </div>
      </div>

      {/* Interactive Desktop/Mobile Preview Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onRequestSimilar={handleRequestSimilar}
      />
    </section>
  );
};
