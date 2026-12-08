"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Info,
  Linkedin,
  Loader2,
  Mail,
} from "lucide-react";
import { PROJECT_TYPES, SITE_CONFIG } from "@/data/portfolio";

interface FormValues {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  projectType: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [backendSubmitted, setBackendSubmitted] = useState(false);
  const [fallbackInquiry, setFallbackInquiry] = useState<FormValues | null>(
    null
  );
  const [isUnconfigured, setIsUnconfigured] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedInquiry, setCopiedInquiry] = useState(false);

  const inFlightRef = useRef(false);
  const lastSubmittedFingerprintRef = useRef<string | null>(null);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!data.projectType) {
      nextErrors.projectType = "Please select a project type.";
    }
    if (data.message.trim().length < 15) {
      nextErrors.message =
        "Please share a brief overview of your project (at least 15 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Prevent concurrent duplicate submissions from double-clicks or repeated Enter
    if (inFlightRef.current || isSubmitting) {
      return;
    }

    const validationErrors = validate(values);
    setErrors(validationErrors);
    setSubmitError(null);
    setIsUnconfigured(false);

    if (Object.keys(validationErrors).length > 0) {
      setFallbackInquiry(null);
      setBackendSubmitted(false);
      return;
    }

    const sanitizedPayload: FormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      projectType: values.projectType,
      message: values.message.trim(),
    };

    const fingerprint = JSON.stringify(sanitizedPayload);
    if (lastSubmittedFingerprintRef.current === fingerprint) {
      setSubmitError(
        "This inquiry has already been submitted. Update your message to send a new request, or email directly."
      );
      return;
    }

    inFlightRef.current = true;
    setIsSubmitting(true);
    setBackendSubmitted(false);
    setFallbackInquiry(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(sanitizedPayload),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        configured?: boolean;
        error?: string;
      };

      if (response.ok && data.ok) {
        lastSubmittedFingerprintRef.current = fingerprint;
        setBackendSubmitted(true);
        setFallbackInquiry(null);
        setValues(INITIAL_VALUES);
        return;
      }

      setFallbackInquiry(sanitizedPayload);
      if (response.status === 503 || data.configured === false) {
        setIsUnconfigured(true);
      } else {
        setSubmitError(
          data.error ||
            "Could not deliver your inquiry right now. Please send directly via your email app or copy your message below."
        );
      }
    } catch {
      setFallbackInquiry(sanitizedPayload);
      setSubmitError(
        "Network error while contacting the server. You can send directly via your email app or copy your details below."
      );
    } finally {
      inFlightRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const buildMailtoHref = (data: FormValues) => {
    const subject = encodeURIComponent(
      `Project Inquiry: ${data.projectType} — ${data.name}`
    );
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nProject Type: ${data.projectType}\n\nMessage:\n${data.message}`
    );
    return `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyInquiry = async () => {
    if (!fallbackInquiry) return;
    const formatted = `Name: ${fallbackInquiry.name}\nEmail: ${fallbackInquiry.email}\nProject Type: ${fallbackInquiry.projectType}\nMessage:\n${fallbackInquiry.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedInquiry(true);
      setTimeout(() => setCopiedInquiry(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Positioning & Direct Channels */}
          <div className="lg:col-span-5">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#60A5FA]">
              06 / Contact
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-3xl font-semibold leading-[1.14] tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl">
              Have an Idea? Let&apos;s Build Something Valuable.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Whether you need a business website, a web application, or an
              AI-powered solution, let&apos;s discuss your project.
            </p>

            {/* Direct Contact Channels */}
            <div className="mt-8 space-y-3">
              {/* Email */}
              <div className="flex items-center justify-between gap-3 rounded-sm border border-white/10 bg-[#111114] p-4">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group flex min-w-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/10 bg-[#09090B] text-[#60A5FA]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#71717A]">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-[#F4F4F5] group-hover:text-[#60A5FA]">
                      {SITE_CONFIG.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-white/10 bg-[#09090B] px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-[11px] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  {copiedEmail ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#60A5FA]"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-sm border border-white/10 bg-[#111114] p-4 transition-colors hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/10 bg-[#09090B] text-[#A1A1AA] group-hover:text-[#F4F4F5]">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#71717A]">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-[#F4F4F5]">
                      linkedin.com/in/muhammad-arslan12345
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[#71717A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F4F4F5]"
                  aria-hidden="true"
                />
              </a>

              {/* GitHub */}
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-sm border border-white/10 bg-[#111114] p-4 transition-colors hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/10 bg-[#09090B] text-[#A1A1AA] group-hover:text-[#F4F4F5]">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#71717A]">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-[#F4F4F5]">
                      github.com/arslan243
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[#71717A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F4F4F5]"
                  aria-hidden="true"
                />
              </a>

              {SITE_CONFIG.whatsappUrl && (
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-sm border border-white/10 bg-[#111114] p-4 transition-colors hover:border-white/25"
                >
                  <span className="text-sm font-medium text-[#F4F4F5]">
                    WhatsApp
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#71717A]"
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-sm border border-white/[0.08] bg-[#111114]/75 p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#A1A1AA]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    disabled={isSubmitting}
                    placeholder="Your full name"
                    value={values.name}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name)
                        setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                    className="mt-2 w-full rounded-sm border border-white/12 bg-[#09090B] px-3.5 py-3 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:border-[#3B82F6] focus:outline-none disabled:opacity-60"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#A1A1AA]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    disabled={isSubmitting}
                    placeholder="you@company.com"
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email)
                        setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    className="mt-2 w-full rounded-sm border border-white/12 bg-[#09090B] px-3.5 py-3 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:border-[#3B82F6] focus:outline-none disabled:opacity-60"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Project Type */}
              <div className="mt-5">
                <label
                  htmlFor="contact-project-type"
                  className="block font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#A1A1AA]"
                >
                  Project Type
                </label>
                <select
                  id="contact-project-type"
                  name="projectType"
                  disabled={isSubmitting}
                  value={values.projectType}
                  onChange={(e) => {
                    setValues((prev) => ({
                      ...prev,
                      projectType: e.target.value,
                    }));
                    if (errors.projectType) {
                      setErrors((prev) => ({
                        ...prev,
                        projectType: undefined,
                      }));
                    }
                  }}
                  aria-invalid={Boolean(errors.projectType)}
                  aria-describedby={
                    errors.projectType ? "contact-type-error" : undefined
                  }
                  className="mt-2 w-full rounded-sm border border-white/12 bg-[#09090B] px-3.5 py-3 text-sm text-[#F4F4F5] focus:border-[#3B82F6] focus:outline-none disabled:opacity-60"
                >
                  <option value="" disabled>
                    Select a service or project scope
                  </option>
                  {PROJECT_TYPES.map((type) => (
                    <option
                      key={type}
                      value={type}
                      className="bg-[#09090B] text-[#F4F4F5]"
                    >
                      {type}
                    </option>
                  ))}
                </select>
                {errors.projectType && (
                  <p
                    id="contact-type-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                  >
                    <AlertCircle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{errors.projectType}</span>
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#A1A1AA]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  disabled={isSubmitting}
                  placeholder="Share your goals, timeline, or links to an existing site..."
                  value={values.message}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  className="mt-2 w-full resize-y rounded-sm border border-white/12 bg-[#09090B] px-3.5 py-3 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:border-[#3B82F6] focus:outline-none disabled:opacity-60"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                  >
                    <AlertCircle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Delivery Error Notice */}
              {submitError && (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-2.5 rounded-sm border border-red-500/35 bg-red-500/[0.08] p-4 text-xs leading-relaxed text-red-300 sm:text-sm"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{submitError}</span>
                </div>
              )}

              {/* Confirmed Backend Submission (only when /api/contact succeeds) */}
              {backendSubmitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 flex items-start gap-2.5 rounded-sm border border-emerald-500/35 bg-emerald-500/[0.08] p-4 text-xs leading-relaxed text-emerald-200 sm:text-sm"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Your inquiry has been sent to {SITE_CONFIG.email}. Thank you
                    for reaching out — I will review your project details and
                    reply shortly.
                  </span>
                </div>
              )}

              {/* Fallback Panel When Backend Is Unconfigured or Unavailable */}
              {fallbackInquiry && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-sm border border-[#3B82F6]/35 bg-[#3B82F6]/[0.08] p-4"
                >
                  <div className="flex items-start gap-2.5">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <div className="text-xs leading-relaxed text-[#D4D4D8] sm:text-sm">
                      <p className="font-medium text-[#F4F4F5]">
                        {isUnconfigured
                          ? "Inquiry validated — Formspree endpoint not configured yet."
                          : "Direct email fallback ready."}
                      </p>
                      <p className="mt-1 text-[#A1A1AA]">
                        {isUnconfigured
                          ? "Set FORMSPREE_ENDPOINT in your server environment to enable automatic delivery, or send your validated inquiry directly via your email app:"
                          : "Send your validated inquiry directly via your email app or copy the details below:"}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-2.5">
                        <a
                          href={buildMailtoHref(fallbackInquiry)}
                          className="inline-flex items-center gap-1.5 rounded-sm bg-[#3B82F6] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2563EB]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Send via Email App</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyInquiry}
                          className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-[#09090B] px-3.5 py-2 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/30"
                        >
                          {copiedInquiry ? (
                            <>
                              <Check
                                className="h-3.5 w-3.5 text-[#60A5FA]"
                                aria-hidden="true"
                              />
                              <span>Copied Inquiry</span>
                            </>
                          ) : (
                            <>
                              <Copy
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>Copy Inquiry Details</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#F4F4F5] px-6 py-3 text-sm font-medium text-[#09090B] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111114] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Inquiry</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
                <p className="text-xs text-[#71717A]">
                  Or email directly at{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-[#A1A1AA] underline-offset-4 hover:text-[#F4F4F5] hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
