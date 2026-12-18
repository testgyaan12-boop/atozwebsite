import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { services, socials } from "../data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type FormState = {
  name: string;
  email: string;
  service: string;
  budget: string;
  message: string;
};

type FormErrors = Partial<Record<"name" | "email" | "service" | "message", string>>;

const initialForm: FormState = {
  name: "",
  email: "",
  service: "",
  budget: "",
  message: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const budgetOptions = [
  "Under $1,000",
  "$1,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
  "Not sure yet",
];

const contactEmail = "techgyaann07@gmail.com";

function buildInquirySubject(service: string) {
  return service ? `New Project Inquiry: ${service}` : "New Project Inquiry";
}

function buildInquiryBody(values: FormState) {
  return [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Service Needed: ${values.service || "Not selected"}`,
    `Budget: ${values.budget || "Not specified"}`,
    "",
    "Project Details:",
    values.message.trim(),
  ].join("\n");
}

function validate(values: FormState): FormErrors {
  const nextErrors: FormErrors = {};

  if (values.name.trim().length < 2) {
    nextErrors.name = "Please enter your full name.";
  }
  if (!emailPattern.test(values.email.trim())) {
    nextErrors.email = "Please enter a valid email address.";
  }
  if (!values.service) {
    nextErrors.service = "Please select a service.";
  }
  if (values.message.trim().length < 10) {
    nextErrors.message = "Please tell us a little more (at least 10 characters).";
  }

  return nextErrors;
}

export function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!submitted || !cardRef.current) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cardRef.current.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
    });
    successRef.current?.focus({ preventScroll: true });
  }, [submitted]);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));

    if (field === "name" || field === "email" || field === "service" || field === "message") {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  const firstName = form.name.trim().split(" ")[0];
  const inquirySubject = buildInquirySubject(form.service);
  const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent(inquirySubject)}&body=${encodeURIComponent(buildInquiryBody(form))}`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  const handleEditDetails = () => {
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-pad relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-20 right-0 -z-10 h-[26rem] w-[26rem] rounded-full bg-violet-600/[0.07] blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-32 -z-10 h-[24rem] w-[24rem] rounded-full bg-cyan-500/[0.06] blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Get in touch"
              titleId="contact-heading"
              align="left"
              title={
                <>
                  Tell us about your idea.{" "}
                  <span className="gradient-text">We will help you build it.</span>
                </>
              }
              description="Share a few details about your project and we will get back to you with honest advice, a clear plan and next steps."
            />

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href="mailto:techgyaann07@gmail.com"
                className="group flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition-colors duration-200 hover:border-cyan-400/25 hover:bg-white/[0.045] sm:col-span-2"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition-transform duration-300 group-hover:scale-105">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                    Email
                  </span>
                  <span className="mt-1 block text-sm font-semibold break-words text-white">
                    techgyaann07@gmail.com
                  </span>
                </span>
              </a>

              <a
                href="tel:+919876543210"
                className="group flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition-colors duration-200 hover:border-violet-400/25 hover:bg-white/[0.045]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-violet-400/20 bg-violet-400/10 text-violet-300 transition-transform duration-300 group-hover:scale-105">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                    Phone
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-white">
                    +91 98765 43210
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                    Location
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-white">
                    Remote-first · Serving clients worldwide
                  </span>
                </span>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 sm:col-span-2">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-300">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                    Working hours
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-white">
                    Mon–Sat · 10:00 AM – 7:00 PM IST
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-7 flex items-center gap-4">
              <span className="text-xs font-medium text-slate-500">Find us online</span>
              <span className="h-px w-8 bg-white/10" aria-hidden="true" />
              <div className="flex items-center gap-2">
                {socials.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`AtoZ Tech Mantra on ${social.label}`}
                      className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/30 hover:text-cyan-300"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              ref={cardRef}
              className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-white/[0.03] p-6 shadow-[0_40px_100px_-50px_rgba(59,130,246,0.5)] backdrop-blur-xl sm:p-8"
            >
              <div
                className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
                aria-hidden="true"
              />

              {submitted ? (
                <div
                  ref={successRef}
                  role="status"
                  aria-live="polite"
                  tabIndex={-1}
                  className="py-8 text-center outline-none sm:py-12"
                >
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-400/30">
                    <Mail className="h-8 w-8" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Email draft ready{firstName ? `, ${firstName}` : ""}!
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-400">
                    Your email app should now be open with your name, service, budget and project
                    details filled in. Press{" "}
                    <span className="font-medium text-slate-200">Send</span> in your email app to
                    deliver your message to us. If it did not open, use the button below.
                  </p>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                    We will reply to{" "}
                    <span className="font-medium text-slate-200">{form.email}</span> within one
                    business day.
                  </p>

                  <div className="mx-auto mt-6 flex max-w-md flex-wrap justify-center gap-2">
                    <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.08] px-3 py-1.5 text-xs font-medium text-cyan-200">
                      {form.service}
                    </span>
                    {form.budget ? (
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300">
                        {form.budget}
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <a href={mailtoHref} className="btn btn-primary w-full sm:w-auto">
                      Open email app again
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleEditDetails}
                      className="btn btn-ghost w-full sm:w-auto"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} aria-label="Project inquiry form">
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-cyan-300 uppercase">
                    Project inquiry
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                    Start the conversation
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Fields marked with <span className="text-cyan-400">*</span> are required.
                  </p>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="field-label">
                        Full name <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(event) => handleChange("name", event.target.value)}
                        className="field"
                        aria-required="true"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                      />
                      {errors.name ? (
                        <p id="name-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="email" className="field-label">
                        Email address <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        spellCheck={false}
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(event) => handleChange("email", event.target.value)}
                        className="field"
                        aria-required="true"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                      />
                      {errors.email ? (
                        <p id="email-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="service" className="field-label">
                        Service needed <span className="text-cyan-400">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="service"
                          name="service"
                          value={form.service}
                          onChange={(event) => handleChange("service", event.target.value)}
                          className="field appearance-none pr-10"
                          aria-required="true"
                          aria-invalid={Boolean(errors.service)}
                          aria-describedby={errors.service ? "service-error" : undefined}
                        >
                          <option value="" disabled>
                            Select a service
                          </option>
                          {services.map((service) => (
                            <option key={service.title} value={service.title}>
                              {service.title}
                            </option>
                          ))}
                          <option value="Not sure yet">Not sure yet</option>
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                          aria-hidden="true"
                        />
                      </div>
                      {errors.service ? (
                        <p id="service-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.service}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="budget" className="field-label">
                        Budget{" "}
                        <span className="text-[10px] font-normal tracking-normal text-slate-500 normal-case">
                          (optional)
                        </span>
                      </label>
                      <div className="relative">
                        <select
                          id="budget"
                          name="budget"
                          value={form.budget}
                          onChange={(event) => handleChange("budget", event.target.value)}
                          className="field appearance-none pr-10"
                        >
                          <option value="">Select a range</option>
                          {budgetOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="field-label">
                        Project details <span className="text-cyan-400">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        placeholder="Tell us about your project, goals and timeline..."
                        value={form.message}
                        onChange={(event) => handleChange("message", event.target.value)}
                        className="field resize-y"
                        aria-required="true"
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "message-error" : undefined}
                      />
                      {errors.message ? (
                        <p id="message-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.message}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <button type="submit" className="btn btn-primary w-full sm:w-auto">
                      Send Email
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <p className="text-xs leading-relaxed text-slate-500">
                      This opens your email app with all details ready to send.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
