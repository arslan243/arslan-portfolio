import { ABOUT_CONTENT } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#60A5FA]">
              03 / About Me
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-3xl font-semibold leading-[1.14] tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl">
              {ABOUT_CONTENT.headline}
            </h2>

            <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
              {ABOUT_CONTENT.facts.map((fact) => (
                <div key={fact.label} className="bg-[#111114] p-4">
                  <dt className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-[#71717A]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-[#F4F4F5]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column Narrative */}
          <div className="flex flex-col justify-center space-y-5 lg:col-span-7">
            {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={`leading-relaxed ${
                  idx === 0
                    ? "text-base text-[#F4F4F5] sm:text-lg"
                    : "text-sm text-[#A1A1AA] sm:text-base"
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
