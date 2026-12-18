import { motion } from "framer-motion";
import { BadgeCheck, Gauge, ShieldCheck, Zap } from "lucide-react";
import { healthMetrics, whyUsFeatures } from "../data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function HealthDashboard() {
  return (
    <div className="relative mx-auto max-w-[520px] pb-5">
      <div
        className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-tr from-cyan-500/15 via-transparent to-violet-500/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative rounded-3xl border border-white/10 bg-white/[0.035] p-2 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        <div className="rounded-[1.15rem] border border-white/[0.07] bg-[#060915] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300">
                <Gauge className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-white">Project health</p>
                <p className="text-[10px] text-slate-500">Live quality overview</p>
              </div>
            </div>
            <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              Live
            </span>
          </div>

          <div className="mt-5 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                  Production readiness
                </p>
                <p className="gradient-text mt-1 font-display text-3xl font-bold">98%</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-slate-500">Deployments</p>
                <p className="font-display text-lg font-semibold text-white">124</p>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {healthMetrics.map((metric, index) => (
              <div key={metric.label}>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-300">{metric.label}</span>
                  <span className="font-semibold text-white">{metric.value}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${metric.value}%` }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 1.1, delay: 0.12 + index * 0.08, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
              <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                <Zap className="h-3 w-3 text-cyan-400" aria-hidden="true" />
                Avg. response
              </div>
              <p className="mt-1 font-display text-sm font-semibold text-white">&lt; 200 ms</p>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
              <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                <ShieldCheck className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                Uptime
              </div>
              <p className="mt-1 font-display text-sm font-semibold text-white">99.9%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-1 left-4 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#0a0f22]/95 px-4 py-3 shadow-xl backdrop-blur-xl sm:-left-5">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
          <BadgeCheck className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <p className="text-[11px] font-semibold text-white">Senior engineers only</p>
          <p className="text-[10px] text-slate-500">No juniors, no hand-offs</p>
        </div>
      </div>
    </div>
  );
}

export function WhyUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="section-pad relative overflow-hidden border-y border-white/[0.06] bg-white/[0.015]"
    >
      <div
        className="pointer-events-none absolute top-1/2 -left-40 -z-10 h-[26rem] w-[26rem] rounded-full bg-cyan-500/[0.07] blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2 xl:gap-20">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Why AtoZ Tech Mantra"
                titleId="why-us-heading"
                align="left"
                title={
                  <>
                    A development partner that treats your product{" "}
                    <span className="gradient-text">like its own</span>
                  </>
                }
                description="We combine senior engineering, thoughtful design and honest communication to deliver software that works beautifully today and scales confidently tomorrow."
              />
            </Reveal>

            <div className="mt-8 grid gap-x-6 gap-y-7 sm:grid-cols-2">
              {whyUsFeatures.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <Reveal key={feature.title} delay={index * 0.06}>
                    <div>
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-300">
                        <Icon className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-display text-base font-semibold text-white">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {feature.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal delay={0.1}>
            <HealthDashboard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
