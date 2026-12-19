"use client";

import React from "react";
import Image from "next/image";
import { ProjectItem } from "@/types";
import { trackEvent } from "@/lib/analytics";
import { Eye, ExternalLink, ArrowUpRight, MonitorSmartphone } from "lucide-react";

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
  onRequestSimilar: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onInspect,
  onRequestSimilar
}) => {
  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-xl hover:shadow-slate-200/70 hover:border-slate-300 transition-all duration-300 flex flex-col h-full">
      {/* Thumbnail Image via Next.js Image */}
      <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-900">
        <Image
          src={project.thumbnail}
          alt={project.thumbnailAlt}
          width={1200}
          height={675}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="h-full w-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-slate-950/25 pointer-events-none" />

        {/* Category Badge */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
          <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-blue-600/90 backdrop-blur-md text-white truncate max-w-[72%]">
            {project.category}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-emerald-300 border border-white/15 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            {project.isInHouseDemo ? "In-house demo" : "Live preview"}
          </span>
        </div>

        {/* Desktop + Mobile indicator */}
        <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-100 bg-slate-900/75 backdrop-blur-sm px-2.5 py-1 rounded-md border border-white/10">
          <MonitorSmartphone className="w-3.5 h-3.5 text-blue-300" />
          <span>{project.displayUrl}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col justify-between flex-grow">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
            {project.name}
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed mb-4">
            {project.description}
          </p>

          <dl className="mb-5 grid gap-2 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed">
            <div>
              <dt className="inline font-bold text-slate-800">Project context: </dt>
              <dd className="inline text-slate-600">{project.clientMarket}</dd>
            </div>
            <div>
              <dt className="inline font-bold text-slate-800">Problem addressed: </dt>
              <dd className="inline text-slate-600">{project.coreProblem}</dd>
            </div>
            <div>
              <dt className="inline font-bold text-slate-800">Build scope (not a measured business result): </dt>
              <dd className="inline text-slate-600">{project.keyOutcome}</dd>
            </div>
          </dl>

          {/* Technologies */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("portfolio_interaction", {
                  category: "portfolio",
                  label: `visit_live_${project.id}`
                })
              }
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 rounded"
            >
              <span>Live Preview</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => onInspect(project)}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 rounded"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Details</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onRequestSimilar(project)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-blue-600 transition-colors group/link cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 rounded"
          >
            <span>Discuss</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
