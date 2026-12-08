import { SERVICES } from "@/data/portfolio";

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#60A5FA]">
              01 / Services
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl">
              Practical Solutions for Growing Businesses
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Focused web engineering and AI integration tailored for startups,
            founders, and small businesses that need dependable execution.
          </p>
        </div>

        {/* Hairline 2x2 Architectural Grid */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/[0.08] bg-white/[0.08] md:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.number}
              className="group flex flex-col justify-between bg-[#09090B] p-7 transition-colors duration-200 hover:bg-[#111114] sm:p-9"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-xs tracking-[0.12em] text-[#60A5FA]">
                    SERVICE {service.number}
                  </span>
                  <span className="h-px w-8 bg-white/15 transition-all duration-300 group-hover:w-12 group-hover:bg-[#3B82F6]" />
                </div>

                <h3 className="mt-5 font-[family-name:var(--font-jakarta)] text-xl font-semibold tracking-[-0.02em] text-[#F4F4F5] sm:text-2xl">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                  {service.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#D4D4D8]"
                    >
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#3B82F6]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-white/[0.06] pt-4">
                <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[#71717A]">
                  Best for
                </span>
                <span className="text-xs text-[#A1A1AA]">{service.idealFor}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
