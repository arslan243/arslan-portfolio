"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import ProjectMockup from "./ProjectMockup";
import ProjectModal from "./ProjectModal";

interface ProjectCardProps {
  project: ProjectItem;
  onOpenCaseStudy: (project: ProjectItem) => void;
}

function ProjectCard({ project, onOpenCaseStudy }: ProjectCardProps) {
  const statusStyles: Record<ProjectItem["status"], string> = {
    Live: "border-[#3B82F6]/35 bg-[#3B82F6]/10 text-[#60A5FA]",
    "Full-Stack Build": "border-white/15 bg-white/[0.04] text-[#D4D4D8]",
    "Academic · WIP": "border-amber-500/30 bg-amber-500/10 text-amber-300",
  };

  return (
    <article className="group grid grid-cols-1 gap-8 rounded-sm border border-white/[0.08] bg-[#111114]/60 p-6 transition-colors duration-200 hover:border-white/20 hover:bg-[#111114] lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-8">
      {/* Project Visual Preview */}
      <div className="lg:col-span-6">
        <ProjectMockup
          type={project.mockupType}
          screenshot={project.screenshot}
        />
      </div>

      {/* Project Narrative & Actions */}
      <div className="flex flex-col justify-between lg:col-span-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="font-[family-name:var(--font-mono)] text-xs text-[#60A5FA]">
                {project.index}
              </span>
              <span className="text-xs text-[#71717A]">{project.category}</span>
            </div>

            <span
              className={`rounded-sm border px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider ${statusStyles[project.status]}`}
            >
              {project.status}
            </span>
          </div>

          <h3 className="mt-4 font-[family-name:var(--font-jakarta)] text-2xl font-semibold tracking-[-0.025em] text-[#F4F4F5] sm:text-[28px]">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
            {project.shortDescription}
          </p>

          {/* Highlights */}
          <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {project.caseStudy.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#D4D4D8]"
              >
                <span
                  className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#3B82F6]"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          {/* Tech Stack */}
          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-sm border border-white/[0.08] bg-[#09090B] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[#D4D4D8]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Row (Verified Links Only) */}
        <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex items-center gap-2 rounded-sm bg-[#F4F4F5] px-4 py-2.5 text-xs font-medium text-[#09090B] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] sm:text-sm"
          >
            <span>Case Study</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#3B82F6]/40 bg-[#3B82F6]/10 px-4 py-2.5 text-xs font-medium text-[#93C5FD] transition-colors hover:border-[#3B82F6] hover:bg-[#3B82F6]/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] sm:text-sm"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-[#09090B] px-4 py-2.5 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/30 hover:bg-[#16161A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] sm:text-sm"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}

          {!project.liveUrl && !project.githubUrl && (
            <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#71717A]">
              Private / local build
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="work"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#60A5FA]">
              02 / Selected Work
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl">
              Selected Projects &amp; Case Studies
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            A curated look at web applications, API-driven builds, and academic
            machine learning work — documented transparently with verified links.
          </p>
        </div>

        {/* Project Cards Stack */}
        <div className="mt-10 space-y-6">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenCaseStudy={setSelectedProject}
            />
          ))}

          {/* Reserved Space for Future Client Projects */}
          <div className="flex flex-col justify-between gap-6 rounded-sm border border-dashed border-white/15 bg-[#0C0C0F] p-7 sm:flex-row sm:items-center sm:p-8">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#60A5FA]">
                  04
                </span>
                <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-[#71717A]">
                  Upcoming Client Case Study Slot
                </span>
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-jakarta)] text-xl font-medium tracking-[-0.02em] text-[#F4F4F5]">
                Building a website, web app, or AI workflow?
              </h3>
              <p className="mt-1.5 max-w-xl text-sm text-[#A1A1AA]">
                This showcase is structured to feature upcoming client builds as
                new international engagements ship.
              </p>
            </div>

            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-sm border border-white/15 bg-[#111114] px-5 py-3 text-sm font-medium text-[#F4F4F5] transition-colors hover:border-[#3B82F6] hover:bg-[#3B82F6] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <span>Discuss Your Project</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
