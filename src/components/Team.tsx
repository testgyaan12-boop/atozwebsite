import type { CSSProperties } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { teamMembers } from "../data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Team() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="section-pad relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-24 -left-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-violet-600/[0.08] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 bottom-10 -z-10 h-[24rem] w-[24rem] rounded-full bg-cyan-500/[0.07] blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Meet the team"
            titleId="team-heading"
            title={
              <>
                The minds behind <span className="gradient-text">your next launch</span>
              </>
            }
            description="A compact team of strategists, designers and engineers who care about craft, communicate clearly and stay accountable from kickoff to launch."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {teamMembers.map((member, index) => {
            const Icon = member.icon;

            return (
              <Reveal key={member.name} delay={(index % 4) * 0.07} className="h-full">
                <article
                  className="service-card group flex h-full flex-col rounded-3xl border border-white/[0.09] bg-white/[0.025] p-5 sm:p-6"
                  style={{ "--accent": member.accent } as CSSProperties}
                >
                  <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.06] bg-[#060915]">
                    <div
                      className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute h-36 w-36 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                      style={{ background: member.accent }}
                      aria-hidden="true"
                    />
                    <span className="absolute top-3 left-3 font-mono text-[10px] text-slate-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="absolute top-3 right-3 rounded-full border border-white/10 bg-[#04050d]/70 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-slate-300 backdrop-blur-md">
                      {member.experience}
                    </span>

                    <div className="relative">
                      <div
                        className="absolute -inset-3 rounded-full opacity-25 blur-2xl transition-opacity duration-500 group-hover:opacity-45"
                        style={{ background: member.accent }}
                        aria-hidden="true"
                      />
                      <div
                        className="relative grid h-28 w-28 place-items-center rounded-full p-[2px]"
                        style={{
                          background: `linear-gradient(140deg, ${member.accent}, rgba(255,255,255,0.16) 55%, rgba(255,255,255,0.04))`,
                        }}
                      >
                        <div className="grid h-full w-full place-items-center rounded-full bg-[#070a18]">
                          <span
                            className="font-display text-3xl font-bold tracking-tight"
                            style={{ color: member.accent }}
                          >
                            {member.initials}
                          </span>
                        </div>
                      </div>
                      <span
                        className="absolute -right-0.5 -bottom-0.5 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-[#0b1024] shadow-lg"
                        style={{ color: member.accent }}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-1 flex-col">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                      {member.name}
                    </h3>
                    <p
                      className="mt-1 text-[11px] font-semibold tracking-[0.08em] uppercase"
                      style={{ color: member.accent }}
                    >
                      {member.role}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                      {member.bio}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {member.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-white/[0.06] bg-white/[0.04] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-slate-400 uppercase"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-5 py-5 text-center sm:flex-row sm:text-left">
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-400">
                <span className="font-semibold text-white">
                  Senior minds, hands-on from day one.
                </span>{" "}
                No hand-offs to juniors. You talk directly to the people designing, building and
                securing your product.
              </p>
            </div>
            <a href="#contact" className="btn btn-ghost shrink-0 px-5 py-2.5 text-sm">
              Work with us
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
