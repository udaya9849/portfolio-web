import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { GraduationCap, Award, ArrowUpRight } from "lucide-react";
import { ScribbleUnderline, HalftoneDots, DoodleStar } from "../components/Doodles";
import { Reveal } from "../components/Reveal";

const EDU = [
  {
    school: "NxtWave of Innovation in Advanced Technologies",
    degree: "Computer Science Engineering",
    years: "August 2024 – August 2028",
    note: "Developing foundational skills in web development and software engineering.",
  },
  {
    school: "Chaitanya Deemed to be University",
    degree: "B.Tech in Computer Science",
    years: "August 2024 – August 2028",
    note: "",
  },
];

const CERTS = [
  {
    title: "UI/UX Mega Workshop – Redesigning an App with Figma",
    org: "NxtWave (CCBP 4.0)",
    date: "December 2024",
    text: "Hands-on UI/UX workshop on redesigning an application in Figma, covering UI design principles and user experience fundamentals.",
    link: "https://cdn1.ccbp.in/misc/UI_UX_Accomplishment/RYQVQ45G3B.png",
  },
  {
    title: "HackerRank Certification",
    org: "HackerRank",
    date: "December 2025",
    text: "Completed the HackerRank skill assessment, demonstrating programming and problem-solving skills.",
    link: "https://www.hackerrank.com/certificates/6c77ba534548",
  },
];

export function Education() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="education" className="relative overflow-hidden px-6 py-20 md:px-12">
      <HalftoneDots className="pointer-events-none absolute left-2 top-6 h-24 w-40 text-(--color-cyan) opacity-25 md:left-10" />
      <DoodleStar className="pointer-events-none absolute right-[8%] top-10 h-5 w-5 text-(--color-gold) opacity-70" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-(--color-accent)">&#9673; Education &amp; Certifications</p>
          <h2 className="relative mt-2 inline-block font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Where I&rsquo;m learning
            <ScribbleUnderline className="absolute -bottom-2 left-0 h-3 w-full text-(--color-cyan)" />
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div ref={ref} className="relative pl-10">
            <div className="absolute bottom-0 left-[11px] top-0 w-[3px] rounded-full bg-(--color-border)" />
            <motion.div
              style={{ scaleY, transformOrigin: "top" }}
              className="absolute bottom-0 left-[11px] top-0 w-[3px] rounded-full bg-(--color-accent) shadow-[0_0_12px_var(--color-glow)]"
            />
            <div className="space-y-10">
              {EDU.map((e, i) => (
                <Reveal key={e.school} delay={i * 0.1} className="relative">
                  <span className="absolute -left-10 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-(--color-accent) text-(--color-canvas)">
                    <GraduationCap size={13} />
                  </span>
                  <p className="text-sm font-bold text-(--color-accent)">{e.years}</p>
                  <h3 className="mt-1 font-display text-xl font-extrabold">{e.school}</h3>
                  <p className="font-medium text-(--color-ink)/90">{e.degree}</p>
                  {e.note && <p className="mt-2 text-(--color-muted)">{e.note}</p>}
                </Reveal>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {CERTS.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1}>
                <a
                  href={c.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="grow"
                  className="group block rounded-3xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) p-6 shadow-[4px_5px_0_0_var(--color-shadow)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[4px_5px_30px_0_var(--color-glow)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--color-violet) text-(--color-on-violet)">
                      <Award size={18} />
                    </span>
                    <ArrowUpRight size={18} className="text-(--color-muted) transition-colors group-hover:text-(--color-accent)" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-extrabold">{c.title}</h3>
                  <p className="text-sm font-bold text-(--color-accent)">
                    {c.org} &middot; {c.date}
                  </p>
                  <p className="mt-2 text-(--color-muted)">{c.text}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
