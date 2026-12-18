import { Quote, Star } from "lucide-react";
import { testimonials } from "../data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="section-pad relative overflow-hidden border-y border-white/[0.06] bg-white/[0.015]"
    >
      <div
        className="pointer-events-none absolute -top-20 left-1/2 -z-10 h-[26rem] w-[44rem] -translate-x-1/2 rounded-full bg-cyan-500/[0.06] blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Client stories"
            titleId="testimonials-heading"
            title={
              <>
                Teams love <span className="gradient-text">building with us</span>
              </>
            }
            description="Don't just take our word for it. Here is what founders and product leaders say about working with AtoZ Tech Mantra."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.08} className="h-full">
              <figure
                className={`flex h-full flex-col rounded-3xl border p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20 sm:p-7 ${
                  index === 1
                    ? "border-cyan-400/20 bg-gradient-to-b from-cyan-500/[0.08] to-white/[0.02] hover:shadow-[0_24px_55px_-30px_rgba(34,211,238,0.5)]"
                    : "border-white/[0.09] bg-white/[0.025] hover:shadow-[0_24px_55px_-30px_rgba(139,92,246,0.45)]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className="flex gap-1 text-amber-300"
                    role="img"
                    aria-label="Rated 5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="h-7 w-7 text-white/10" aria-hidden="true" />
                </div>

                <blockquote className="mt-5 flex-1 text-[0.95rem] leading-relaxed text-slate-300">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/[0.07] pt-5">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-[#04050d]"
                    style={{
                      background: `linear-gradient(135deg, ${testimonial.accent}, #a78bfa)`,
                    }}
                    aria-hidden="true"
                  >
                    {testimonial.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                    <p className="text-xs text-slate-500">{testimonial.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
