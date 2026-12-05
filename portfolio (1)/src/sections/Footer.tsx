import { Mail, Phone, Linkedin, MapPin } from "lucide-react";
import { MagneticButton } from "../components/MagneticButton";
import { DoodleStar, SparkleBurst, HalftoneDots, ScribbleUnderline, Squiggle, TapeStrip } from "../components/Doodles";
import { Reveal } from "../components/Reveal";

export function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden px-6 pb-10 pt-16 md:px-12">
      <HalftoneDots className="pointer-events-none absolute left-4 top-4 h-24 w-40 text-(--color-gold) opacity-20 md:left-16" />
      <DoodleStar className="pointer-events-none absolute right-[8%] top-2 h-5 w-5 rotate-6 text-(--color-cyan) opacity-60" />
      <Squiggle className="pointer-events-none absolute left-[6%] bottom-10 h-4 w-24 text-(--color-ink)/15" />
      <Reveal>
        <div className="relative mx-auto max-w-6xl rounded-[2.5rem] border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) px-8 py-14 text-center shadow-[8px_10px_0_0_var(--color-shadow)] md:px-16">
          <TapeStrip color="var(--color-violet)" className="absolute -top-3 left-1/2 z-10 -translate-x-1/2" />
          <DoodleStar className="pointer-events-none absolute -left-3 -top-3 h-8 w-8 text-(--color-gold)" />
          <SparkleBurst className="pointer-events-none absolute -right-4 -top-4 h-10 w-10 text-(--color-accent)" />
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-(--color-accent)">&#9673; Let&rsquo;s Talk</p>
          <h2 className="relative mt-3 inline-block font-display text-4xl font-extrabold tracking-tight md:text-6xl">
            Want to build<br /> something together?
            <ScribbleUnderline className="absolute -bottom-3 left-1/2 h-4 w-2/3 -translate-x-1/2 text-(--color-accent)" />
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              onClick={() => (window.location.href = "mailto:udaya96183@gmail.com")}
              className="flex items-center gap-2 rounded-full bg-(--color-accent) px-8 py-4 font-display text-sm font-extrabold text-(--color-canvas) shadow-[4px_6px_0_0_var(--color-shadow)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[4px_6px_24px_0_var(--color-glow)]"
            >
              <Mail size={16} />
              udaya96183@gmail.com
            </MagneticButton>
            <MagneticButton
              onClick={() => (window.location.href = "tel:+919518345575")}
              className="flex items-center gap-2 rounded-full border-2 border-(--color-ink)/25 px-8 py-4 font-display text-sm font-extrabold transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
            >
              <Phone size={16} />
              9518345575
            </MagneticButton>
          </div>
          <p className="mt-6 flex items-center justify-center gap-2 text-sm text-(--color-muted)">
            <MapPin size={14} /> Hyderabad, TG, India
          </p>
        </div>
      </Reveal>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-(--color-muted) md:flex-row">
        <p>&copy; {new Date().getFullYear()} Udaya Sri P. All rights reserved.</p>
        <a
          href="https://linkedin.com/in/udaya-sri-p"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="grow"
          aria-label="LinkedIn"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-(--color-border) transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
        >
          <Linkedin size={15} />
        </a>
      </div>
    </footer>
  );
}
