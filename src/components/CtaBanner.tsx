import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

export function CtaBanner() {
  return (
    <section aria-labelledby="cta-heading" className="relative pt-2 pb-4 sm:pt-6">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(34,211,238,0.16),rgba(59,130,246,0.08)_45%,rgba(139,92,246,0.2))] px-6 py-14 text-center shadow-[0_40px_100px_-50px_rgba(59,130,246,0.6)] sm:px-12 lg:py-20">
            <div
              className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
              aria-hidden="true"
            />
            <div
              className="animate-glow absolute -top-32 -right-20 h-72 w-72 rounded-full bg-violet-500/25 blur-[90px]"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-36 -left-16 h-72 w-72 rounded-full bg-cyan-400/20 blur-[90px]"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-2xl">
              <span className="eyebrow">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Have a project in mind?
              </span>
              <h2
                id="cta-heading"
                className="mt-5 font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.03em] text-balance text-white"
              >
                Have an idea? Let&apos;s turn it{" "}
                <span className="gradient-text">into reality</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[0.98rem] leading-relaxed text-slate-300">
                Tell us what you are building. We will get back to you with honest advice, a clear
                plan and a realistic timeline.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a href="#contact" className="btn btn-primary">
                  Book a Free Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="mailto:hello@atoztechmantra.com" className="btn btn-ghost">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Us
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
