import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { ScribbleUnderline, TapeStrip, DoodleStar, SparkleBurst, HalftoneDots, ComicBurst } from "../components/Doodles";
import { Tilt } from "../components/Tilt";
import { Reveal } from "../components/Reveal";

const PROJECTS = [
  {
    title: "ProfilePulse",
    tag: "GitHub Profile Analyzer",
    date: "December 2025",
    img: "/img/project-profilepulse.png",
    accent: "--color-violet",
    onAccent: "--color-on-violet",
    link: "https://github.com/udaya9849/github-profile-checker.git",
    tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "GitHub REST API", "SVG", "Vercel"],
    description:
      "A web app that analyzes GitHub profiles and rates their strength and presentation. It shows a profile score, repository stats, language distribution, contribution activity and tips to help developers stand out to recruiters.",
  },
  {
    title: "FoodMunch",
    tag: "Food Ordering Web App",
    date: "November 2024",
    img: "/img/project-foodmunch.png",
    accent: "--color-coral",
    onAccent: "--color-canvas",
    link: "",
    tech: ["HTML", "CSS", "Bootstrap"],
    description:
      "A Swiggy- and Zomato-inspired web app for working professionals to order meals. It has a responsive Bootstrap interface, secure payment integration, real-time order tracking and a restaurant management dashboard.",
  },
];

type Project = (typeof PROJECTS)[number];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item = {
  hidden: { opacity: 0.55, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

function ProjectCard({ p, i, onOpen }: { p: Project; i: number; onOpen: (p: Project) => void }) {
  return (
    <motion.div variants={item}>
      <Tilt>
        <button
          type="button"
          onClick={() => onOpen(p)}
          data-cursor="grow"
          className="group relative block w-full rounded-3xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) p-3 text-left shadow-[6px_8px_0_0_var(--color-shadow)] transition-shadow hover:shadow-[6px_8px_40px_0_var(--color-glow)]"
        >
          <TapeStrip color={`var(${p.accent})`} className={`absolute -top-3 z-10 ${i % 2 === 0 ? "left-6 -rotate-[8deg]" : "right-6 rotate-[6deg]"}`} />
          {i === 0 && (
            <ComicBurst
              color="var(--color-accent)"
              className="absolute -right-4 -top-4 z-10 h-12 w-12 rotate-6 font-display text-[10px] font-extrabold text-(--color-canvas)"
            >
              NEW
            </ComicBurst>
          )}
          <div className="overflow-hidden rounded-2xl">
            <img
              src={p.img}
              alt={`${p.title} project artwork`}
              loading="lazy"
              className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <div className="px-1 pb-1 pt-4">
            <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ backgroundColor: `var(${p.accent})`, color: `var(${p.onAccent})` }}>
              {p.tag}
            </span>
            <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight">{p.title}</h3>
            <p className="mt-1 text-sm text-(--color-muted)">{p.date}</p>
          </div>
          <DoodleStar className="pointer-events-none absolute -right-2 -top-2 h-5 w-5 text-(--color-gold) opacity-0 transition-opacity group-hover:opacity-100" />
        </button>
      </Tilt>
    </motion.div>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section id="projects" className="relative overflow-hidden px-6 py-20 md:px-12">
      <HalftoneDots className="pointer-events-none absolute right-4 top-2 h-24 w-40 text-(--color-coral) opacity-25 md:right-14" />
      <SparkleBurst className="pointer-events-none absolute left-[3%] top-24 h-7 w-7 text-(--color-cyan) opacity-70" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-(--color-accent)">&#9673; Featured Work</p>
          <h2 className="relative mt-2 inline-block font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Things I&rsquo;ve built
            <ScribbleUnderline className="absolute -bottom-2 left-0 h-3 w-full text-(--color-coral)" />
          </h2>
        </Reveal>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:max-w-3xl"
        >
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} p={p} i={i} onOpen={setSelected} />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-(--color-shadow)/80 px-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border-2 border-dashed border-(--color-ink)/20 bg-(--color-canvas-raised) p-6 shadow-[8px_10px_0_0_var(--color-shadow)] sm:p-8"
            >
              <TapeStrip color={`var(${selected.accent})`} className="absolute -top-3 left-8 z-10" />
              <button
                data-cursor="grow"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-(--color-canvas) text-(--color-ink) transition-transform hover:scale-110"
              >
                <X size={16} />
              </button>
              <div className="overflow-hidden rounded-2xl">
                <img src={selected.img} alt={`${selected.title} project artwork`} className="aspect-square w-full object-cover" />
              </div>
              <h3 className="relative mt-5 inline-block font-display text-2xl font-extrabold tracking-tight">
                {selected.title}
                <ScribbleUnderline className="absolute -bottom-2 left-0 h-2 w-full text-(--color-accent)" />
              </h3>
              <p className="mt-4 text-(--color-muted)">{selected.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {selected.tech.map((t) => (
                  <span key={t} className="rounded-full border border-(--color-violet) px-3 py-1 text-xs font-bold">
                    {t}
                  </span>
                ))}
              </div>
              {selected.link && (
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="grow"
                  className="mt-6 inline-flex items-center gap-1 rounded-full bg-(--color-accent) px-5 py-3 font-display text-sm font-extrabold text-(--color-canvas) transition-shadow hover:shadow-[0_0_24px_var(--color-glow)]"
                >
                  View on GitHub <ArrowUpRight size={16} />
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
