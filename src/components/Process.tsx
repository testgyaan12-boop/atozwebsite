import { processSteps } from "../data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="section-pad relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-24 right-0 -z-10 h-[26rem] w-[26rem] rounded-full bg-violet-600/[0.07] blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="How we work"
            titleId="process-heading"
            title={
              <>
                A proven process, from <span className="gradient-text">first call to launch</span>
              </>
            }
            description="Clear steps, visible progress and no surprises. Here is how we turn your idea into a reliable digital product."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal key={step.title} delay={(index % 3) * 0.07} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/25 hover:bg-white/[0.04] hover:shadow-[0_24px_55px_-30px_rgba(34,211,238,0.55)]">
                  <div className="flex items-start justify-between gap-4">
                    <span className="bg-gradient-to-b from-cyan-300/90 via-sky-400/60 to-violet-500/20 bg-clip-text font-display text-[2.75rem] leading-none font-bold tracking-tight text-transparent select-none">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-cyan-300 transition-all duration-300 group-hover:border-cyan-400/30 group-hover:bg-cyan-400/10 group-hover:text-cyan-200">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>

                  <div
                    className="mt-6 h-px w-full bg-gradient-to-r from-cyan-400/0 via-cyan-400/30 to-violet-400/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
