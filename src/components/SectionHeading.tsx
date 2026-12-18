import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  titleId?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  titleId,
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`${isCenter ? "mx-auto max-w-3xl text-center" : "max-w-xl text-left"} ${className}`}
    >
      <span className="eyebrow">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2
        id={titleId}
        className="mt-5 font-display text-[clamp(2rem,4vw,3.15rem)] leading-[1.08] font-bold tracking-[-0.03em] text-balance text-white"
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-[0.98rem] leading-relaxed text-slate-400 sm:text-base ${
            isCenter ? "mx-auto max-w-2xl" : ""
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
