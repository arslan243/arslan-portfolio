import { PROCESS_STEPS } from "@/data/portfolio";

export default function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#60A5FA]">
              05 / Working Process
            </p>
            <h2
              id="process-heading"
              className="mt-3 font-[family-name:var(--font-jakarta)] text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl"
            >
              How We Go From Idea to Launch
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            A clear, collaborative four-step workflow designed to keep scope,
            communication, and delivery transparent from day one.
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.number}
              className="group flex flex-col justify-between bg-[#09090B] p-6 transition-colors duration-200 hover:bg-[#111114] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-sm font-medium text-[#60A5FA]">
                    {step.number}
                  </span>
                  <span className="h-px w-8 bg-white/15 transition-all duration-300 group-hover:w-12 group-hover:bg-[#3B82F6]" />
                </div>

                <h3 className="mt-6 font-[family-name:var(--font-jakarta)] text-xl font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
