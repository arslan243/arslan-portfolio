"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HERO_CONTENT, SITE_CONFIG } from "@/data/portfolio";

interface ArchitectureLayer {
  id: string;
  index: string;
  label: string;
  stack: string[];
  outcome: string;
  endpoint: string;
}

const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: "interface",
    index: "01",
    label: "Frontend & Experience",
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
    outcome:
      "Fast, responsive interfaces designed around clear user journeys and clean visual hierarchy.",
    endpoint: "app/page.tsx -> SSR & Responsive UI",
  },
  {
    id: "backend",
    index: "02",
    label: "Backend, APIs & Data",
    stack: ["Node.js", "Express.js", "MongoDB", "Supabase"],
    outcome:
      "Structured REST APIs, authentication, and database models engineered for reliable web products.",
    endpoint: "api/v1/* -> Auth, CRUD & Persistence",
  },
  {
    id: "ai",
    index: "03",
    label: "AI & Workflow Automation",
    stack: ["AI APIs", "n8n", "Chatbots", "Ollama"],
    outcome:
      "Practical AI integrations and automated workflows that reduce manual work and improve responsiveness.",
    endpoint: "workflows/ai -> Context, Inference & Actions",
  },
];

export default function HeroSection() {
  const [selectedLayerId, setSelectedLayerId] = useState<string>("interface");
  const activeLayer =
    ARCHITECTURE_LAYERS.find((l) => l.id === selectedLayerId) ??
    ARCHITECTURE_LAYERS[0];

  return (
    <section
      id="home"
      className="relative scroll-mt-20 border-b border-white/[0.08] bg-architectural-grid"
    >
      {/* Subtle radial mask so the grid fades cleanly toward edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(59,130,246,0.08),transparent_52%),linear-gradient(to_bottom,transparent_65%,#09090B_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-24">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Left Column */}
          <div className="animate-fade-up lg:col-span-7">
            {/* Subtle Availability Indicator */}
            <div className="inline-flex items-center gap-2.5 rounded-sm border border-white/10 bg-[#111114]/90 px-3 py-1.5 text-xs text-[#A1A1AA]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#3B82F6] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3B82F6]" />
              </span>
              <span>{SITE_CONFIG.availabilityText}</span>
            </div>

            <h1 className="mt-7 font-[family-name:var(--font-jakarta)] text-[clamp(2.2rem,5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#F4F4F5]">
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg sm:leading-relaxed">
              {HERO_CONTENT.supportingText}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={HERO_CONTENT.primaryCta.href}
                className="group inline-flex items-center justify-center gap-2 rounded-sm bg-[#F4F4F5] px-6 py-3.5 text-sm font-medium text-[#09090B] transition-all duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={HERO_CONTENT.secondaryCta.href}
                className="group inline-flex items-center justify-center gap-2 rounded-sm border border-white/15 bg-[#111114] px-6 py-3.5 text-sm font-medium text-[#F4F4F5] transition-all duration-200 hover:border-[#3B82F6]/60 hover:bg-[#16161A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
              >
                <span>{HERO_CONTENT.secondaryCta.label}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#A1A1AA] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F4F4F5]"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Grounded Identity Strip */}
            <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-3 sm:gap-6">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                  Focus
                </p>
                <p className="mt-1 text-sm text-[#F4F4F5]">
                  Full-Stack Web &amp; AI Systems
                </p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                  Education
                </p>
                <p className="mt-1 text-sm text-[#F4F4F5]">
                  BS IT · University of the Punjab
                </p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                  Based In
                </p>
                <p className="mt-1 text-sm text-[#F4F4F5]">
                  {SITE_CONFIG.location} · Remote
                </p>
              </div>
            </div>
          </div>

          {/* Intentional Architectural Visual Element (Right Column) */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-sm border border-white/12 bg-[#111114]">
              {/* Module Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-3">
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                  <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.08em] text-[#A1A1AA]">
                    Delivery Architecture
                  </span>
                </div>
                <span className="whitespace-nowrap font-[family-name:var(--font-mono)] text-[10px] text-[#71717A]">
                  Independent Developer | Pakistan
                </span>
              </div>

              {/* Interactive Layer Stack */}
              <div className="divide-y divide-white/[0.06]" role="tablist" aria-label="Technical delivery layers">
                {ARCHITECTURE_LAYERS.map((layer) => {
                  const selected = layer.id === activeLayer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedLayerId(layer.id)}
                      className={`group flex w-full items-center justify-between px-5 py-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3B82F6] ${
                        selected ? "bg-[#16161A]" : "bg-transparent hover:bg-white/[0.02]"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`font-[family-name:var(--font-mono)] text-xs transition-colors ${
                            selected ? "text-[#3B82F6]" : "text-[#71717A] group-hover:text-[#A1A1AA]"
                          }`}
                        >
                          {layer.index}
                        </span>
                        <span
                          className={`text-sm font-medium transition-colors ${
                            selected ? "text-[#F4F4F5]" : "text-[#A1A1AA] group-hover:text-[#F4F4F5]"
                          }`}
                        >
                          {layer.label}
                        </span>
                      </div>
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                          selected ? "bg-[#3B82F6] opacity-100" : "bg-white/20 opacity-40"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Active Layer Detail Pane */}
              <div
                role="tabpanel"
                aria-label={`${activeLayer.label} details`}
                className="border-t border-white/[0.08] bg-[#0C0C0F] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#60A5FA]">
                    {activeLayer.endpoint}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {activeLayer.outcome}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activeLayer.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm border border-white/[0.08] bg-[#111114] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[#D4D4D8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
