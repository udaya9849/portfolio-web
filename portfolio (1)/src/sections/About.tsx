import { motion } from "motion/react";
import { Mail, Linkedin } from "lucide-react";
import { MagneticButton } from "../components/MagneticButton";
import { ScribbleUnderline, DoodleStar, SparkleBurst, HalftoneDots, TapeStrip, Squiggle, DashedArrow } from "../components/Doodles";
import { Reveal, EASE } from "../components/Reveal";

const STATS = [
  { value: "2", label: "Projects built" },
  { value: "2", label: "Certifications" },
  { value: "2028", label: "Graduating" },
];

export function About() {
  return (
    <section id="about" className="relative overflow-x-hidden px-6 py-20 md:px-12">
      <HalftoneDots className="pointer-events-none absolute left-2 top-6 h-24 w-40 text-(--color-violet) opacity-25 md:left-10" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0.55, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative flex justify-center"
        >
          <div className="relative -rotate-2 rounded-[2rem] bg-(--color-canvas-raised) p-6 shadow-[8px_10px_0_0_var(--color-shadow)]">
            <TapeStrip color="var(--color-coral)" className="absolute -top-3 left-10 z-10" />
            <img src="/img/portrait.png" alt="Illustrated portrait of Udaya Sri P" loading="lazy" className="w-64 rounded-2xl md:w-72" />
            <SparkleBurst className="pointer-events-none absolute -right-4 -top-4 h-9 w-9 text-(--color-accent)" />
            <DoodleStar className="pointer-events-none absolute -bottom-3 -left-3 h-6 w-6 text-(--color-gold)" />
            <div className="pointer-events-none absolute -right-10 top-1/3 hidden rotate-3 rounded-xl bg-(--color-coral) px-3 py-1.5 font-display text-xs font-extrabold text-(--color-canvas) shadow-[3px_4px_0_0_var(--color-shadow)] sm:block">
              That&rsquo;s me!
            </div>
            <Squiggle className="pointer-events-none absolute left-1/2 -bottom-8 h-4 w-24 -translate-x-1/2 text-(--color-ink)/20" />
          </div>
        </motion.div>

        <Reveal x={30}>
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-(--color-accent)">&#9673; About Me</p>
          <h2 className="relative mt-2 inline-block font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Hi, I&rsquo;m Udaya Sri.
            <ScribbleUnderline className="absolute -bottom-2 left-0 h-3 w-full text-(--color-violet)" />
          </h2>
          <p className="mt-5 max-w-lg text-(--color-muted)">
            I&rsquo;m a Computer Science student at NIAT in Hyderabad, and I love turning ideas into working software. I&rsquo;m exploring
            Python, web development and AI, and I like building tools that are useful and easy to use. I enjoy collaborating on technical
            projects and learning something new from each one.
          </p>

          <div className="mt-8 flex flex-wrap gap-8">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-extrabold text-(--color-accent)">{s.value}</p>
                <p className="text-sm text-(--color-muted)">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="relative mt-9 flex flex-wrap items-center gap-4">
            <DashedArrow className="pointer-events-none absolute -top-9 left-6 hidden h-8 w-16 -rotate-[100deg] text-(--color-ink)/30 sm:block" />
            <MagneticButton
              onClick={() => (window.location.href = "mailto:udaya96183@gmail.com")}
              className="flex items-center gap-2 rounded-full bg-(--color-accent) px-7 py-4 font-display text-sm font-extrabold text-(--color-canvas) shadow-[4px_6px_0_0_var(--color-shadow)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[4px_6px_24px_0_var(--color-glow)]"
            >
              <Mail size={16} />
              Say Hello
            </MagneticButton>
            <a
              href="https://linkedin.com/in/udaya-sri-p"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="grow"
              aria-label="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-(--color-ink)/15 transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
