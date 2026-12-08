import { SKILL_CATEGORIES } from "@/data/portfolio";

export default function SkillsSection() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#60A5FA]">
              04 / Technical Expertise
            </p>
            <h2
              id="expertise-heading"
              className="mt-3 font-[family-name:var(--font-jakarta)] text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl"
            >
              Core Stack &amp; Capabilities
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Technologies and platforms I work with across frontend interfaces,
            backend APIs, databases, and practical AI automation.
          </p>
        </div>

        {/* Structured Category Matrix */}
        <div className="mt-10 divide-y divide-white/[0.08] rounded-sm border border-white/[0.08] bg-[#111114]/50">
          {SKILL_CATEGORIES.map((category, index) => (
            <div
              key={category.id}
              className="grid grid-cols-1 gap-5 p-6 transition-colors duration-200 hover:bg-[#111114] sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3">
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#60A5FA]">
                    0{index + 1}
                  </span>
                  <h3 className="font-[family-name:var(--font-jakarta)] text-lg font-medium tracking-[-0.015em] text-[#F4F4F5]">
                    {category.title}
                  </h3>
                </div>
                <p className="mt-1 pl-7 text-xs text-[#71717A] sm:text-sm">
                  {category.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 lg:col-span-7">
                {category.items.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-sm border border-white/10 bg-[#09090B] px-3 py-1.5 text-xs font-medium text-[#E4E4E7] transition-colors hover:border-[#3B82F6]/50 sm:text-[13px]"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]/80"
                      aria-hidden="true"
                    />
                    <span>{skill.name}</span>
                    {skill.note && (
                      <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#71717A]">
                        ({skill.note})
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
