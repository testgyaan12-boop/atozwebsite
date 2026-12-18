import { technologies } from "../data/content";

const dotColors = ["bg-cyan-400", "bg-violet-400", "bg-blue-400", "bg-emerald-400"];

export function TechMarquee() {
  const items = [...technologies, ...technologies];

  return (
    <section
      aria-label="Technologies we work with"
      className="relative border-y border-white/[0.06] bg-white/[0.015] py-7"
    >
      <div className="container-x text-center">
        <p className="text-[10px] font-semibold tracking-[0.26em] text-slate-500 uppercase">
          Powering digital products with modern technology
        </p>
      </div>

      <div className="marquee mt-5 flex overflow-hidden">
        <div className="marquee-track flex w-max items-center">
          {items.map((technology, index) => (
            <div
              key={`${technology}-${index}`}
              aria-hidden={index >= technologies.length ? true : undefined}
              className="mx-1.5 flex shrink-0 items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-300"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${dotColors[index % dotColors.length]}`}
                aria-hidden="true"
              />
              {technology}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
