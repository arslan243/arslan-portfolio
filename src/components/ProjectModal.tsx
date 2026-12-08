"use client";

import { useEffect } from "react";
import { ArrowUpRight, Github, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import ProjectMockup from "./ProjectMockup";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-white/15 bg-[#0C0C0F] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-[family-name:var(--font-mono)] text-xs text-[#60A5FA]">
                PROJECT {project.index}
              </span>
              <span className="text-[#71717A]">·</span>
              <span className="font-[family-name:var(--font-mono)] text-xs text-[#A1A1AA]">
                {project.category}
              </span>
            </div>
            <h3
              id="case-study-title"
              className="mt-2 font-[family-name:var(--font-jakarta)] text-2xl font-semibold tracking-[-0.025em] text-[#F4F4F5] sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/10 bg-[#111114] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Visual Preview */}
        <div className="mt-6">
          <ProjectMockup
            type={project.mockupType}
            screenshot={project.screenshot}
            compact
          />
        </div>

        {/* Case Study Details */}
        <div className="mt-7 space-y-6">
          <div>
            <h4 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#71717A]">
              Overview
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8] sm:text-[15px]">
              {project.caseStudy.overview}
            </p>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#71717A]">
              Architecture &amp; Implementation
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
              {project.caseStudy.architecture}
            </p>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#71717A]">
              Implemented Highlights
            </h4>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {project.caseStudy.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-sm border border-white/[0.06] bg-[#111114] p-3 text-xs leading-relaxed text-[#D4D4D8] sm:text-sm"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#71717A]">
              Technology Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-white/10 bg-[#111114] px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs text-[#D4D4D8]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Honest Status Note */}
          <div className="rounded-sm border border-white/[0.08] bg-[#111114] px-4 py-3 text-xs leading-relaxed text-[#A1A1AA]">
            <span className="font-[family-name:var(--font-mono)] uppercase tracking-wider text-[#60A5FA]">
              Status:{" "}
            </span>
            {project.caseStudy.statusNote}
          </div>
        </div>

        {/* Verified Links Footer */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#F4F4F5] px-4 py-2.5 text-xs font-medium text-[#09090B] transition-colors hover:bg-white sm:text-sm"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-[#111114] px-4 py-2.5 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/30 hover:bg-[#16161A] sm:text-sm"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
            )}
            {!project.liveUrl && !project.githubUrl && (
              <span className="font-[family-name:var(--font-mono)] text-xs text-[#71717A]">
                Private / local full-stack build — walkthrough available on request
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-xs text-[#A1A1AA] underline-offset-4 hover:text-[#F4F4F5] hover:underline"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
