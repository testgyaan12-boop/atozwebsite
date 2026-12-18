import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TechMarquee } from "./components/TechMarquee";
import { Services } from "./components/Services";
import { WhyUs } from "./components/WhyUs";
import { Team } from "./components/Team";
import { Process } from "./components/Process";
import { Testimonials } from "./components/Testimonials";
import { FAQ } from "./components/FAQ";
import { CtaBanner } from "./components/CtaBanner";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { useEncodedSectionLinks } from "./hooks/useEncodedSectionLinks";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 12, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.85 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed right-5 bottom-5 z-50 grid h-11 w-11 place-items-center rounded-full border border-cyan-400/25 bg-[#081021]/90 text-cyan-300 shadow-[0_12px_30px_-12px_rgba(34,211,238,0.55)] backdrop-blur-xl transition-colors duration-200 hover:border-cyan-300/50 hover:bg-cyan-400/15 hover:text-cyan-200 sm:right-7 sm:bottom-7"
        >
          <ArrowUp className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}

export default function App() {
  useEncodedSectionLinks();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#04050d]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-cyan-300 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#04050d]"
        >
          Skip to content
        </a>

        <ScrollProgress />
        <Navbar />

        <main id="main-content" tabIndex={-1} className="outline-none">
          <Hero />
          <TechMarquee />
          <Services />
          <WhyUs />
          <Team />
          <Process />
          <Testimonials />
          <FAQ />
          <CtaBanner />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
