import { motion } from "motion/react";
import { Code2, Brain, Bot, Server, Wrench, Plug } from "lucide-react";
import { ScribbleUnderline, DoodleStar, DashedArrow, HalftoneDots, SparkleBurst } from "../components/Doodles";
import { Reveal } from "../components/Reveal";

const GROUPS = [
  { name: "Programming", icon: Code2, accent: "--color-violet", on: "--color-on-violet", items: ["Python", "C++"] },
  { name: "AI/ML", icon: Brain, accent: "--color-cyan", on: "--color-canvas", items: ["Artificial Intelligence", "Machine Learning Fundamentals", "Generative AI", "LLMs"] },
  { name: "GenAI", icon: Bot, accent: "--color-accent", on: "--color-canvas", items: ["Prompt Engineering", "RAG", "LangChain", "Embeddings", "Vector Databases", "AI Agents"] },
  { name: "Backend", icon: Server, accent: "--color-coral", on: "--color-canvas", items: ["FastAPI", "REST APIs", "JSON"] },
  { name: "Tools", icon: Wrench, accent: "--color-gold", on: "--color-canvas", items: ["Git", "GitHub", "VS Code", "Jupyter Notebook"] },
  { name: "AI Integration", icon: Plug, accent: "--color-violet", on: "--color-on-violet", items: ["OpenAI API"] },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = {
  hidden: { opacity: 0.55, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden px-6 py-20 md:px-12">
      <HalftoneDots className="pointer-events-none absolute right-2 bottom-4 h-24 w-40 text-(--color-accent) opacity-25 md:right-12" />
      <DoodleStar className="pointer-events-none absolute left-[5%] top-4 h-5 w-5 text-(--color-cyan) opacity-70" />
      <SparkleBurst className="pointer-events-none absolute right-[6%] top-10 h-6 w-6 text-(--color-coral) opacity-70" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-(--color-accent)">&#9673; Toolkit</p>
          <h2 className="relative mt-2 inline-block font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Technical skills
            <ScribbleUnderline className="absolute -bottom-2 left-0 h-3 w-full text-(--color-accent)" />
          </h2>
          <DashedArrow className="pointer-events-none mt-1 hidden h-8 w-16 text-(--color-ink)/30 sm:block" />
        </Reveal>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {GROUPS.map(({ name, icon: Icon, accent, on, items }) => (
            <motion.div
              key={name}
              variants={item}
              className="rounded-3xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) p-6 shadow-[4px_5px_0_0_var(--color-shadow)]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full" style={{ backgroundColor: `var(${accent})` }}>
                  <Icon size={18} style={{ color: `var(${on})` }} />
                </span>
                <h3 className="font-display text-base font-extrabold">{name}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {items.map((s) => (
                  <motion.span
                    key={s}
                    whileHover={{ scale: 1.1, y: -3 }}
                    transition={{ type: "spring", stiffness: 300, damping: 16 }}
                    data-cursor="grow"
                    className="cursor-default rounded-full border border-(--color-violet) bg-(--color-canvas) px-3 py-1.5 text-sm font-bold transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
