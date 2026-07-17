"use client";
import { useRef, useState } from "react";
import Swatch from "@/components/ui/Swatch";

export default function BeforeAfter({ after }: { after: string }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const move = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect(); if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <div ref={ref} className="relative aspect-[21/9] cursor-ew-resize select-none overflow-hidden rounded-xl"
      onMouseMove={e => e.buttons === 1 && move(e.clientX)}
      onTouchMove={e => move(e.touches[0].clientX)}
      onClick={e => move(e.clientX)}>
      <Swatch label="After" className={`${after} absolute inset-0`} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Swatch label="Before" className="scene-arrival absolute inset-0 opacity-70 grayscale" />
        <span className="absolute left-5 top-5 rounded-full bg-onyx/70 px-4 py-1.5 text-[11px] uppercase tracking-luxe text-gray-300 backdrop-blur">Before</span>
      </div>
      <span className="absolute right-5 top-5 rounded-full bg-onyx/70 px-4 py-1.5 text-[11px] uppercase tracking-luxe text-champagne backdrop-blur">After</span>
      <div className="absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="h-full w-px bg-champagne/80" />
        <input type="range" min={0} max={100} value={pos} onChange={e => setPos(+e.target.value)}
          aria-label="Compare before and after" className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 opacity-0" />
        <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-champagne/60 bg-onyx/80 text-champagne backdrop-blur">⇔</div>
      </div>
    </div>
  );
}
