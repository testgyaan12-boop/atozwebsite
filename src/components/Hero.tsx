import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Code2,
  GitBranch,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { heroStats } from "../data/content";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;

    if (reduceMotion) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 1300;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
      <div className="animate-glow absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-violet-500/25 blur-3xl" />

      <div className="absolute -inset-6 -z-10 hidden sm:block">
        <div className="animate-spin-slow absolute inset-4 rounded-full border border-cyan-400/10" />
        <div className="absolute inset-16 rounded-full border border-violet-400/10" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
        className="relative rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-1.5 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl"
      >
        <div className="overflow-hidden rounded-[1.35rem] border border-white/[0.08] bg-[#060915]">
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div className="flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium text-slate-400">
              <Code2 className="h-3 w-3 text-cyan-300" aria-hidden="true" />
              atoz-tech.tsx
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              Live
            </div>
          </div>

          <div className="relative overflow-hidden bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.09),transparent_55%)] px-4 py-5 sm:px-5 sm:py-6">
            <div className="space-y-2 font-mono text-[10.5px] leading-relaxed sm:text-xs">
              <p className="flex gap-3">
                <span className="w-3 shrink-0 text-right text-slate-700 select-none">1</span>
                <span>
                  <span className="text-violet-300">const</span>{" "}
                  <span className="text-sky-300">idea</span>{" "}
                  <span className="text-slate-500">=</span>{" "}
                  <span className="text-emerald-300">"your next big thing"</span>
                  <span className="text-slate-500">;</span>
                </span>
              </p>
              <p className="flex gap-3">
                <span className="w-3 shrink-0 text-right text-slate-700 select-none">2</span>
                <span>&nbsp;</span>
              </p>
              <p className="flex gap-3">
                <span className="w-3 shrink-0 text-right text-slate-700 select-none">3</span>
                <span>
                  <span className="text-violet-300">async function</span>{" "}
                  <span className="text-amber-200">buildWithAtoZ</span>
                  <span className="text-slate-400">()</span>{" "}
                  <span className="text-slate-500">{"{"}</span>
                </span>
              </p>
              <p className="flex gap-3">
                <span className="w-3 shrink-0 text-right text-slate-700 select-none">4</span>
                <span>
                  {"  "}
                  <span className="text-violet-300">const</span>{" "}
                  <span className="text-sky-300">strategy</span>{" "}
                  <span className="text-slate-500">=</span>{" "}
                  <span className="text-violet-300">await</span>{" "}
                  <span className="text-amber-200">discover</span>
                  <span className="text-slate-400">(idea);</span>
                </span>
              </p>
              <p className="flex gap-3">
                <span className="w-3 shrink-0 text-right text-slate-700 select-none">5</span>
                <span>
                  {"  "}
                  <span className="text-violet-300">const</span>{" "}
                  <span className="text-sky-300">design</span>{" "}
                  <span className="text-slate-500">=</span>{" "}
                  <span className="text-amber-200">createExperience</span>
                  <span className="text-slate-400">(strategy);</span>
                </span>
              </p>
              <p className="flex gap-3">
                <span className="w-3 shrink-0 text-right text-slate-700 select-none">6</span>
                <span>
                  {"  "}
                  <span className="text-violet-300">const</span>{" "}
                  <span className="text-sky-300">product</span>{" "}
                  <span className="text-slate-500">=</span>{" "}
                  <span className="text-violet-300">await</span>{" "}
                  <span className="text-amber-200">develop</span>
                  <span className="text-slate-400">(design);</span>
                </span>
              </p>
              <p className="flex gap-3">
                <span className="w-3 shrink-0 text-right text-slate-700 select-none">7</span>
                <span>
                  {"  "}
                  <span className="text-violet-300">await</span>{" "}
                  <span className="text-amber-200">secure</span>
                  <span className="text-slate-400">(product);</span>
                </span>
              </p>
              <p className="flex gap-3">
                <span className="w-3 shrink-0 text-right text-slate-700 select-none">8</span>
                <span>
                  {"  "}
                  <span className="text-violet-300">return</span>{" "}
                  <span className="text-amber-200">launch</span>
                  <span className="text-slate-400">(product, {"{"} </span>
                  <span className="text-sky-300">scale</span>
                  <span className="text-slate-500">:</span>{" "}
                  <span className="text-orange-300">true</span>
                  <span className="text-slate-400"> {"}"});</span>
                </span>
              </p>
              <p className="flex gap-3">
                <span className="w-3 shrink-0 text-right text-slate-700 select-none">9</span>
                <span className="text-slate-500">{"}"}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-white/[0.02] px-4 py-2.5 text-[10px] text-slate-500">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5">
                <GitBranch className="h-3 w-3" aria-hidden="true" /> main
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3 w-3 text-emerald-400" aria-hidden="true" /> 0 errors
              </span>
            </div>
            <span className="font-medium text-emerald-300">Deployed in 1.2s</span>
          </div>
        </div>
      </motion.div>

      <div className="animate-float absolute top-24 -right-7 z-10 hidden rounded-2xl border border-emerald-400/20 bg-[#07120f]/90 p-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:block">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-semibold text-white">Deploy successful</p>
            <p className="text-[10px] text-slate-500">Production · 1.2s</p>
          </div>
        </div>
      </div>

      <div className="animate-float-slow absolute -right-3 -bottom-5 z-10 w-[9.5rem] rounded-2xl border border-cyan-400/20 bg-[#071018]/95 p-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:-right-7">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-cyan-400/15 text-cyan-300">
            <Zap className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[9px] font-semibold tracking-[0.16em] text-slate-500 uppercase">
              Performance
            </p>
            <p className="font-display text-sm font-bold text-white">
              98<span className="text-[10px] font-medium text-slate-500">/100</span>
            </p>
          </div>
        </div>
        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" />
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pt-44 lg:pb-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black_15%,transparent_85%)]" />
        <div className="absolute -top-40 left-1/2 h-[32rem] w-[42rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-violet-600/10 blur-[110px]" />
        <div className="absolute bottom-0 -left-40 h-[24rem] w-[24rem] rounded-full bg-blue-600/10 blur-[110px]" />
      </div>

      <div className="container-x">
        <div className="grid items-center gap-16 lg:grid-cols-[1.03fr_0.97fr] lg:gap-12">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              <span className="eyebrow">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Your vision, our code
              </span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: "easeOut" }}
              className="mt-6 font-display text-[2.7rem] leading-[1.02] font-bold tracking-[-0.04em] text-balance text-white sm:text-6xl lg:text-[4.05rem] xl:text-[4.45rem]"
            >
              Turning Ideas Into a <span className="gradient-text">Digital Solution</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: "easeOut" }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              We design, build and secure high-performing websites, apps and SaaS platforms that
              turn ambitious ideas into products people love to use.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: "easeOut" }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a href="#contact" className="btn btn-primary">
                Start Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#services" className="btn btn-ghost">
                Explore Services
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500"
            >
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                NDA-friendly
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                Free 30-minute consultation
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                100% code ownership
              </span>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: "easeOut" }}
              className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-white/[0.08] pt-8 sm:grid-cols-4"
            >
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col sm:border-l sm:border-white/[0.08] sm:pl-4"
                >
                  <dt className="order-2 mt-1.5 text-[10px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
                    {stat.label}
                  </dt>
                  <dd className="order-1 font-display text-[1.65rem] leading-none font-bold text-white tabular-nums sm:text-[1.75rem]">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
