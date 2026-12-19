"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ProjectItem } from "@/types";
import { X, Monitor, Smartphone, CheckCircle2, ArrowUpRight, ExternalLink } from "lucide-react";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: (project: ProjectItem) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onRequestSimilar
}) => {
  const [viewportMode, setViewportMode] = useState<"desktop" | "mobile">("desktop");

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-md border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                {project.category}
              </span>
              <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                {project.isInHouseDemo ? "In-house demo" : "Portfolio example"}
              </span>
            </div>
            <h3 id="project-modal-title" className="text-lg sm:text-xl font-bold text-slate-900">
              {project.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {/* Viewport Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800 font-medium underline underline-offset-2"
            >
              <span>{project.liveUrl}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <div className="inline-flex rounded-lg p-1 bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => setViewportMode("desktop")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                  viewportMode === "desktop"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setViewportMode("mobile")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                  viewportMode === "mobile"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                Mobile
              </button>
            </div>
          </div>

          {/* Visual Mockup Frame */}
          <div className="rounded-xl bg-slate-100 border border-slate-200 p-4 sm:p-6 flex items-center justify-center">
            {viewportMode === "desktop" ? (
              <div className="w-full max-w-2xl rounded-xl overflow-hidden border border-slate-200 shadow-lg bg-white">
                <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-2 text-[11px] font-mono text-slate-500 truncate">
                    {project.liveUrl}
                  </span>
                </div>
                <div className="relative aspect-[16/10] w-full bg-slate-900">
                  <Image
                    src={project.thumbnail}
                    alt={project.thumbnailAlt}
                    width={1200}
                    height={750}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            ) : (
              <div className="w-64 rounded-[2rem] border-4 border-slate-800 bg-slate-900 p-2.5 shadow-xl">
                <div className="w-16 h-1.5 bg-slate-700 rounded-full mx-auto mb-2.5" />
                <div className="bg-white rounded-2xl overflow-hidden border border-slate-200">
                  <div className={`p-4 bg-gradient-to-br ${project.accentGradient} text-white`}>
                    <p className="text-[10px] uppercase tracking-wider text-blue-200 font-semibold">
                      {project.category}
                    </p>
                    <p className="text-sm font-bold mt-1">{project.name}</p>
                    <p className="text-[11px] text-slate-200 mt-1">{project.mobileSubtitle}</p>
                  </div>
                  <div className="p-3.5 space-y-2">
                    {project.deliverables.slice(0, 3).map((item, idx) => (
                      <div
                        key={idx}
                        className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-700 font-medium flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3 h-3 text-blue-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Overview & Deliverables */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2">
                Project Overview
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                {project.description}
              </p>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">
                {project.architectureSummary}
              </p>
              <dl className="mb-4 space-y-3 text-sm leading-relaxed">
                <div>
                  <dt className="font-semibold text-slate-800">Project context</dt>
                  <dd className="text-slate-600">{project.clientMarket}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-800">Problem addressed</dt>
                  <dd className="text-slate-600">{project.coreProblem}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-800">Build scope (not a measured business result)</dt>
                  <dd className="text-slate-600">{project.keyOutcome}</dd>
                </div>
              </dl>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2">
                Key Features &amp; Capabilities
              </h4>
              <ul className="space-y-2">
                {project.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA Footer */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
            >
              <span>Visit Live Website</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestSimilar(project);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Request a Similar Solution</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
