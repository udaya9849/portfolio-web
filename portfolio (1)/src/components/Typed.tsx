import { useEffect, useState } from "react";

export function Typed({ text, delay = 900, speed = 35, className = "" }: { text: string; delay?: number; speed?: number; className?: string }) {
  const reduced = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [n, setN] = useState(reduced ? text.length : 0);
  useEffect(() => {
    if (reduced) return;
    let i = 0;
    let iv: ReturnType<typeof setInterval>;
    const t = setTimeout(() => {
      iv = setInterval(() => {
        i++;
        setN(i);
        if (i >= text.length) clearInterval(iv);
      }, speed);
    }, delay);
    return () => {
      clearTimeout(t);
      clearInterval(iv);
    };
  }, [text, delay, speed, reduced]);
  return (
    <span className={`${className} ${n < text.length ? "caret" : ""}`} aria-label={text}>
      <span aria-hidden>{text.slice(0, n)}</span>
    </span>
  );
}
