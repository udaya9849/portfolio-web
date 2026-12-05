import { useEffect, useRef } from "react";

const VARS = ["--color-accent", "--color-violet", "--color-cyan", "--color-gold"];

export function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = innerWidth < 768;
    const N = mobile ? 28 : 70;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const cs = getComputedStyle(document.documentElement);
    const colors = VARS.map((v) => cs.getPropertyValue(v).trim());
    let w = 0,
      h = 0;
    const resize = () => {
      w = innerWidth;
      h = innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    addEventListener("resize", resize);

    const pts = Array.from({ length: N }, (_, i) => ({
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      z: Math.random(),
      c: colors[i % colors.length],
    }));
    let mx = 0,
      my = 0,
      scroll = 0,
      raf = 0,
      visible = true;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / w - 0.5;
      my = e.clientY / h - 0.5;
    };
    const onScroll = () => (scroll = scrollY);
    addEventListener("pointermove", onMove);
    addEventListener("scroll", onScroll, { passive: true });
    const onVis = () => {
      visible = !document.hidden;
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVis);

    let t = 0;
    function draw() {
      if (!visible) return;
      t += 0.0015;
      ctx!.clearRect(0, 0, w, h);
      const rot = t + scroll * 0.0004;
      const cos = Math.cos(rot),
        sin = Math.sin(rot);
      for (const p of pts) {
        const rx = p.x * cos - (p.z - 0.5) * sin;
        const rz = p.x * sin + (p.z - 0.5) * cos + 0.5;
        const s = 0.5 + rz;
        const X = w / 2 + (rx * w * 0.5 + mx * 40 * s) ;
        const Y = (h / 2 + p.y * h * 0.5 + my * 40 * s - scroll * 0.05 * s) % h;
        const yy = Y < 0 ? Y + h : Y;
        ctx!.globalAlpha = 0.18 + 0.25 * rz;
        ctx!.fillStyle = p.c;
        ctx!.beginPath();
        ctx!.arc(X, yy, 1.2 + 2 * s, 0, 6.283);
        ctx!.fill();
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    }
    draw();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
      removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none sticky top-0 z-0 h-0 w-full">
      <canvas ref={ref} className="h-screen w-full opacity-60" />
    </div>
  );
}
