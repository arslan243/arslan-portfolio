import Image from "next/image";
import type { ProjectItem, ProjectScreenshot } from "@/data/portfolio";

interface ProjectMockupProps {
  type: ProjectItem["mockupType"];
  screenshot?: ProjectScreenshot;
  compact?: boolean;
}

export default function ProjectMockup({
  type,
  screenshot,
  compact = false,
}: ProjectMockupProps) {
  if (screenshot) {
    return (
      <div className="relative w-full overflow-hidden rounded-sm border border-white/12 bg-[#0C0C0F]">
        {/* Browser Frame Chrome */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-3.5 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
          <span className="truncate font-[family-name:var(--font-mono)] text-[10px] text-[#A1A1AA]">
            {screenshot.caption}
          </span>
          <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#60A5FA]">
            Live
          </span>
        </div>

        {/* Real Captured Application Screenshot */}
        <div className="relative aspect-[12/7] w-full overflow-hidden bg-[#111114]">
          <Image
            src={screenshot.src}
            alt={screenshot.alt}
            width={1200}
            height={700}
            priority
            sizes={compact ? "(max-width: 768px) 100vw, 720px" : "(max-width: 1024px) 100vw, 540px"}
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    );
  }

  if (type === "resume") {
    return (
      <div
        aria-hidden="true"
        className={`relative w-full overflow-hidden rounded-sm border border-white/10 bg-[#0C0C0F] ${
          compact ? "p-3.5" : "p-4 sm:p-5"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
            <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#A1A1AA]">
              Architecture Schematic · MERN Stack
            </span>
          </div>
          <span className="rounded-sm border border-white/[0.08] bg-[#111114] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[#71717A]">
            No public screenshot
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <div className="rounded-sm border border-white/[0.07] bg-[#111114] p-3">
            <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#60A5FA]">
              01 · Client
            </p>
            <p className="mt-1.5 text-xs font-medium text-[#F4F4F5]">
              React Interface
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-[#71717A]">
              Resume input &amp; structured results view
            </p>
          </div>

          <div className="rounded-sm border border-white/[0.07] bg-[#111114] p-3">
            <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#60A5FA]">
              02 · API Layer
            </p>
            <p className="mt-1.5 text-xs font-medium text-[#F4F4F5]">
              Node &amp; Express
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-[#71717A]">
              REST validation &amp; AI API orchestration
            </p>
          </div>

          <div className="rounded-sm border border-white/[0.07] bg-[#111114] p-3">
            <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#60A5FA]">
              03 · Storage
            </p>
            <p className="mt-1.5 text-xs font-medium text-[#F4F4F5]">
              MongoDB
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-[#71717A]">
              Document persistence &amp; data processing
            </p>
          </div>
        </div>
      </div>
    );
  }

  // NetGuard AI — Honest ML & SOC Architecture Schematic (Academic WIP)
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden rounded-sm border border-white/10 bg-[#0C0C0F] ${
        compact ? "p-3.5" : "p-4 sm:p-5"
      }`}
    >
      <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
          <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#A1A1AA]">
            Pipeline Schematic · NetGuard AI
          </span>
        </div>
        <span className="rounded-sm border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-wider text-amber-300">
          Academic · WIP
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div className="rounded-sm border border-white/[0.07] bg-[#111114] p-3">
          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#60A5FA]">
            01 · Input
          </p>
          <p className="mt-1.5 text-xs font-medium text-[#F4F4F5]">
            Network Traffic
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-[#71717A]">
            Flow feature extraction &amp; preprocessing
          </p>
        </div>

        <div className="rounded-sm border border-white/[0.07] bg-[#111114] p-3">
          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#60A5FA]">
            02 · Models
          </p>
          <p className="mt-1.5 text-xs font-medium text-[#F4F4F5]">
            RF &amp; XGBoost
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-[#71717A]">
            Attack classification experimentation
          </p>
        </div>

        <div className="rounded-sm border border-white/[0.07] bg-[#111114] p-3">
          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#60A5FA]">
            03 · Monitor
          </p>
          <p className="mt-1.5 text-xs font-medium text-[#F4F4F5]">
            React SOC UI
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-[#71717A]">
            TypeScript dashboard &amp; alert inspection
          </p>
        </div>
      </div>
    </div>
  );
}
