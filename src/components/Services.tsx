import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "../data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-pad relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-blue-600/[0.06] blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="What we do"
            titleId="services-heading"
            title={
              <>
                Everything you need to go from{" "}
                <span className="gradient-text">idea to launch</span>
              </>
            }
            description="One partner for strategy, design, development, security and ongoing care, so you can focus on growing your business."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal
                key={service.title}
                delay={(index % 4) * 0.06}
                className="h-full"
              >
                <article
                  className="service-card group flex h-full flex-col rounded-3xl border border-white/[0.09] bg-white/[0.025] p-6"
                  style={{ "--accent": service.accent } as CSSProperties}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="service-icon grid h-12 w-12 place-items-center rounded-2xl border">
                      <Icon className="h-[1.35rem] w-[1.35rem]" aria-hidden="true" />
                    </span>
                    <span className="font-display text-4xl font-bold text-white/[0.07] transition-colors duration-300 group-hover:text-white/[0.13]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                    {service.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/[0.06] bg-white/[0.04] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-slate-400 uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="service-link mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 transition-colors duration-300"
                    aria-label={`Get a quote for ${service.title}`}
                  >
                    Get a quote
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
