import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "../data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="section-pad relative overflow-hidden">
      <div
        className="pointer-events-none absolute bottom-0 -left-32 -z-10 h-[24rem] w-[24rem] rounded-full bg-blue-600/[0.07] blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Good to know"
            titleId="faq-heading"
            title={
              <>
                Questions? We have got <span className="gradient-text">answers</span>
              </>
            }
            description="A few things founders and teams usually ask before we start building together."
          />
        </Reveal>

        <Reveal delay={0.08} className="mx-auto mt-12 max-w-3xl">
          <div className="divide-y divide-white/[0.07] overflow-hidden rounded-3xl border border-white/[0.09] bg-white/[0.025] px-5 backdrop-blur-sm sm:px-7">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const triggerId = `faq-trigger-${index}`;
              const panelId = `faq-panel-${index}`;

              return (
                <div key={faq.question}>
                  <h3>
                    <button
                      type="button"
                      id={triggerId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                    >
                      <span
                        className={`font-display text-[0.98rem] font-semibold transition-colors duration-200 sm:text-base ${
                          isOpen ? "text-cyan-200" : "text-white group-hover:text-cyan-200"
                        }`}
                      >
                        {faq.question}
                      </span>
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                            : "border-white/10 bg-white/[0.03] text-slate-400 group-hover:border-cyan-400/25 group-hover:text-cyan-300"
                        }`}
                        aria-hidden="true"
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pr-8 pb-5 text-sm leading-relaxed text-slate-400">
                          {faq.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
