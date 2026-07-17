"use client";
import { useEffect, useRef } from "react";

/** Soft champagne cursor halo — desktop, fine pointers only. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const halo = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = innerWidth / 2, y = innerHeight / 2, hx = x, hy = y, raf = 0;
    const move = (e: MouseEvent) => { x = e.clientX; y = e.clientY; };
    const loop = () => {
      hx += (x - hx) * 0.12; hy += (y - hy) * 0.12;
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`;
      if (halo.current) halo.current.style.transform = `translate(${hx}px, ${hy}px)`;
      raf = requestAnimationFrame(loop);
    };
    const over = (e: MouseEvent) => {
      const interactive = (e.target as HTMLElement).closest("a, button, [role=button]");
      halo.current?.classList.toggle("scale-[2.2]", !!interactive);
    };
    addEventListener("mousemove", move); addEventListener("mouseover", over);
    raf = requestAnimationFrame(loop);
    return () => { removeEventListener("mousemove", move); removeEventListener("mouseover", over); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <div ref={halo} className="absolute -ml-5 -mt-5 h-10 w-10 rounded-full border border-champagne/40 transition-transform duration-500 ease-luxe" />
      <div ref={dot} className="absolute -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-champagne" />
    </div>
  );
}
