export function Logo() {
  return (
    <a
      href="#home"
      className="group inline-flex items-center gap-3"
      aria-label="AtoZ Tech Mantra home"
    >
      <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-600 shadow-[0_0_28px_-6px_rgba(34,211,238,0.7)] transition-transform duration-300 group-hover:scale-105">
        <span className="absolute inset-[1.5px] rounded-[13px] bg-[#050712]" />
        <span className="relative font-display text-[15px] font-bold tracking-tight text-white">
          A<span className="gradient-text">Z</span>
        </span>
      </span>
      <span className="leading-none">
        <span className="block font-display text-[15px] font-bold tracking-tight text-white sm:text-lg">
          AtoZ <span className="text-cyan-300">Tech</span> Mantra
        </span>
        <span className="mt-1.5 hidden text-[9px] font-semibold tracking-[0.28em] text-slate-500 uppercase sm:block">
          Ideas into digital
        </span>
      </span>
    </a>
  );
}
