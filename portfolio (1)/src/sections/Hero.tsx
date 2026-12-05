import { lazy, Suspense, useEffect, useState } from "react";
import { motion } from "motion/react";
import { Sparkles, ChevronDown, FolderGit2 } from "lucide-react";
import { MagneticButton } from "../components/MagneticButton";
import { Typed } from "../components/Typed";
import { ScribbleUnderline, DashedArrow, DoodleStar, HalftoneDots, SparkleBurst, Squiggle } from "../components/Doodles";

const Hero3D = lazy(() => import("../components/Hero3D"));

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } };
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

function Fallback() {
  return (
    <div className="mx-auto flex h-[340px] w-full max-w-sm items-center justify-center sm:h-[420px]" aria-hidden>
      <div className="h-40 w-40 rotate-12 rounded-3xl border-2 border-(--color-accent) bg-(--color-canvas-raised) shadow-[0_0_40px_var(--color-glow)]" />
    </div>
  );
}

function useWebGL2D() {
  const [ok, setOk] = useState(true);
  useEffect(() => {
    const el = document.createElement("div");
    setOk("perspective" in el.style || "webkitPerspective" in el.style);
  }, []);
  return ok;
}

export function Hero() {
  const ok = useWebGL2D();
  return (
    <section id="top" className="relative overflow-hidden px-6 pt-32 pb-24 md:px-12 md:pt-40">
      <div className="pointer-events-none absolute -left-16 top-24 h-64 w-64 rounded-full bg-(--color-violet)/25 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-52 h-72 w-72 rounded-full bg-(--color-accent)/15 blur-3xl" />
      <HalftoneDots className="pointer-events-none absolute left-4 bottom-10 h-28 w-44 text-(--color-cyan) opacity-40 md:left-10" />
      <SparkleBurst className="pointer-events-none absolute right-[8%] top-16 h-8 w-8 text-(--color-gold) opacity-70 md:right-[28%]" />
      <DoodleStar className="pointer-events-none absolute left-[6%] top-1/2 h-5 w-5 text-(--color-coral) opacity-70" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2"
      >
        <div>
          <motion.div
            variants={item}
            className="relative mb-4 inline-flex items-center gap-2 rounded-full bg-(--color-canvas-raised) px-4 py-1.5 text-sm font-medium text-(--color-ink)/80"
          >
            <Sparkles size={14} className="text-(--color-accent)" />
            Hey, I&rsquo;m
            <Squiggle className="pointer-events-none absolute -bottom-4 left-2 h-3 w-16 text-(--color-ink)/25" />
          </motion.div>

          <motion.h1
            variants={item}
            className="relative font-display text-6xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl"
          >
            UDAYA
            <br />
            SRI P
            <ScribbleUnderline className="absolute -bottom-3 left-0 h-4 w-48 text-(--color-accent) sm:w-56 md:w-64" />
          </motion.h1>

          <motion.p variants={item} className="mt-8 max-w-md text-lg font-medium text-(--color-ink)/80">
            Student at NIAT&nbsp;&middot;&nbsp;Learning the Future of Tech
          </motion.p>
          <motion.p variants={item} className="mt-3 min-h-[1.75rem] max-w-md font-display text-base font-extrabold text-(--color-accent)">
            <Typed text="Building web apps and exploring AI, one project at a time." />
          </motion.p>

          <motion.div variants={item} className="relative mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 rounded-full bg-(--color-accent) px-7 py-4 font-display text-sm font-extrabold text-(--color-canvas) shadow-[4px_6px_0_0_var(--color-shadow)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[4px_6px_24px_0_var(--color-glow)]"
            >
              <FolderGit2 size={16} />
              View Projects
            </MagneticButton>
            <MagneticButton
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-full border-2 border-(--color-ink)/25 px-7 py-4 font-display text-sm font-extrabold text-(--color-ink) transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
            >
              Contact Me
            </MagneticButton>
            <DashedArrow className="pointer-events-none absolute -right-16 top-1/2 hidden h-10 w-20 -translate-y-1/2 rotate-6 text-(--color-ink)/40 lg:block" />
          </motion.div>
        </div>

        <motion.div variants={item} className="relative">
          {ok ? (
            <Suspense fallback={<Fallback />}>
              <Hero3D />
            </Suspense>
          ) : (
            <Fallback />
          )}
        </motion.div>
      </motion.div>

      <motion.a
        href="#projects"
        data-cursor="grow"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-(--color-ink)/60 md:flex"
        aria-label="Scroll down"
      >
        <span className="font-display text-xs font-bold uppercase tracking-widest">Scroll</span>
        <ChevronDown size={18} />
      </motion.a>
    </section>
  );
}
