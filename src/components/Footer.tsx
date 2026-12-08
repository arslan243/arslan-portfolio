import { NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#09090B] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Tagline */}
          <div className="md:col-span-6">
            <a
              href="#home"
              className="font-[family-name:var(--font-jakarta)] text-lg font-semibold tracking-[-0.04em] text-[#F4F4F5]"
            >
              ARSLAN<span className="text-[#3B82F6]">.</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-4 font-[family-name:var(--font-mono)] text-xs text-[#71717A]">
              {SITE_CONFIG.education} · {SITE_CONFIG.location}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h2 className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Profiles */}
          <div className="md:col-span-3">
            <h2 className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
              Connect
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-sm text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal / Copyright */}
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-[family-name:var(--font-mono)] text-[11px]">
            Built with Next.js &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
