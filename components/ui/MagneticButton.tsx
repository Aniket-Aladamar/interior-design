"use client";
import Link from "next/link";
import { useRef, MouseEvent, ReactNode } from "react";

type Props = { href?: string; onClick?: () => void; children: ReactNode; variant?: "solid" | "ghost"; className?: string; type?: "button" | "submit" };

export default function MagneticButton({ href, onClick, children, variant = "solid", className = "", type = "button" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const onMove = (e: MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) * 0.18;
    const dy = (e.clientY - r.top - r.height / 2) * 0.22;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = "translate(0,0)"; };
  const base = "group relative inline-flex items-center gap-3 rounded-full px-8 py-4 text-[13px] font-medium tracking-[0.14em] uppercase transition-all duration-500 ease-luxe";
  const styles = variant === "solid"
    ? "bg-ivory text-onyx hover:bg-champagne hover:shadow-[0_12px_40px_-10px_rgba(201,168,118,0.5)]"
    : "border border-white/25 text-ivory hover:border-champagne/70 hover:text-champagne";
  const inner = (
    <span ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="inline-block transition-transform duration-300 ease-luxe will-change-transform">
      <span className="flex items-center gap-3">{children}
        <span aria-hidden className="inline-block transition-transform duration-500 ease-luxe group-hover:translate-x-1">→</span>
      </span>
    </span>
  );
  if (href) return <Link href={href} className={`${base} ${styles} ${className}`}>{inner}</Link>;
  return <button type={type} onClick={onClick} className={`${base} ${styles} ${className}`}>{inner}</button>;
}
