import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, X } from "lucide-react";
import { DoodleStar } from "../components/Doodles";

const LINKS = [
  { label: "Home", id: "top" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Education", id: "education" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export function Nav() {
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 120 && !open);
  });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: hidden ? "-110%" : 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between bg-(--color-canvas)/70 px-6 py-4 backdrop-blur-md md:px-12"
    >
      <a href="#top" data-cursor="grow" className="relative font-display text-xl font-extrabold tracking-tight">
        UDAYA<span className="text-(--color-accent)">.</span>
        <DoodleStar className="pointer-events-none absolute -right-4 -top-3 h-3.5 w-3.5 rotate-12 text-(--color-gold)" />
      </a>
      <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
        {LINKS.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            data-cursor="grow"
            aria-current={active === l.id ? "true" : undefined}
            className={`relative text-sm font-medium transition-colors hover:text-(--color-accent) ${
              active === l.id ? "text-(--color-accent)" : "text-(--color-ink)/80"
            }`}
          >
            {l.label}
            {active === l.id && (
              <motion.span
                layoutId="nav-active"
                className="absolute -bottom-2 left-0 h-[3px] w-full rounded-full bg-(--color-accent)"
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
            )}
          </a>
        ))}
      </nav>
      <button
        data-cursor="grow"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed border-(--color-ink)/25 text-(--color-ink) md:hidden"
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>
      {open && (
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute left-4 right-4 top-full mt-2 flex flex-col gap-1 rounded-2xl border border-(--color-border) bg-(--color-canvas-raised) p-3 md:hidden"
        >
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className={`rounded-xl px-4 py-3 font-display font-extrabold ${active === l.id ? "bg-(--color-accent) text-(--color-canvas)" : ""}`}
            >
              {l.label}
            </a>
          ))}
        </motion.nav>
      )}
    </motion.header>
  );
}
