import { useEffect, useRef } from "react";

const FACES = ["</>", "{ }", "Py", "AI", "C++", "JS"];
const ORBIT = ["React", "Node", "Git", "Mongo", "Next", "Supabase"];

export default function Hero3D() {
  const root = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const scrollRot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / innerWidth - 0.5) * 30;
      ty = (e.clientY / innerHeight - 0.5) * -30;
    };
    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      if (tilt.current) tilt.current.style.transform = `rotateY(${cx}deg) rotateX(${cy}deg)`;
      if (scrollRot.current) scrollRot.current.style.transform = `rotateY(${scrollY * 0.15}deg) translateY(${scrollY * -0.08}px)`;
      raf = requestAnimationFrame(tick);
    };
    addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const size = 150;
  const half = size / 2;
  const tr = [
    `rotateY(0deg) translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ];

  return (
    <div ref={root} className="scene3d pointer-events-none relative mx-auto flex h-[340px] w-full max-w-sm items-center justify-center sm:h-[420px]" aria-hidden>
      <div className="absolute h-64 w-64 rounded-full bg-(--color-violet)/30 blur-3xl" />
      <div ref={tilt} className="preserve3d relative" style={{ width: size, height: size }}>
        <div ref={scrollRot} className="preserve3d absolute inset-0">
          <div className="preserve3d spin-slow absolute inset-0">
            {FACES.map((f, i) => (
              <div key={f} className="cube-face text-3xl" style={{ transform: tr[i] }}>
                {f}
              </div>
            ))}
            <div className="preserve3d absolute inset-0" style={{ transform: "scale(0.45)" }}>
              {tr.map((t, i) => (
                <div key={i} className="cube-face" style={{ transform: t, borderColor: "var(--color-violet)", color: "var(--color-violet)" }} />
              ))}
            </div>
          </div>
          <div
            className="preserve3d absolute rounded-full border-2 border-dashed border-(--color-cyan)"
            style={{ inset: -70, animation: "spinRing 14s linear infinite", transform: "rotateX(70deg)" }}
          >
            {ORBIT.slice(0, 3).map((o, i) => (
              <span
                key={o}
                className="absolute rounded-full bg-(--color-cyan) px-2.5 py-1 font-display text-[10px] font-extrabold text-(--color-canvas)"
                style={{ top: "50%", left: "50%", transform: `rotate(${i * 120}deg) translateX(${half + 70}px) rotate(${-i * 120}deg)` }}
              >
                {o}
              </span>
            ))}
          </div>
          <div
            className="preserve3d absolute rounded-full border-2 border-(--color-coral)/70"
            style={{ inset: -110, animation: "spinRing2 20s linear infinite", transform: "rotateY(70deg)" }}
          >
            {ORBIT.slice(3).map((o, i) => (
              <span
                key={o}
                className="absolute rounded-full bg-(--color-gold) px-2.5 py-1 font-display text-[10px] font-extrabold text-(--color-canvas)"
                style={{ top: "50%", left: "50%", transform: `rotate(${i * 120 + 60}deg) translateX(${half + 110}px) rotate(${-(i * 120 + 60)}deg)` }}
              >
                {o}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
