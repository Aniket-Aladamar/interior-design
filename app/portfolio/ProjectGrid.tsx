"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/data";
import Swatch from "@/components/ui/Swatch";

const styles = ["All", "Modern", "Luxury", "Minimal", "Contemporary", "Scandinavian", "Traditional"];
const types = ["All types", "Villa", "Apartment", "Office"];

export default function ProjectGrid() {
  const [style, setStyle] = useState("All");
  const [type, setType] = useState("All types");
  const shown = projects.filter(p => (style === "All" || p.style === style) && (type === "All types" || p.type === type));
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <div className="flex flex-wrap items-center gap-3">
        {styles.map(f => (
          <button key={f} onClick={() => setStyle(f)} aria-pressed={style === f}
            className={`rounded-full border px-5 py-2 text-[12px] uppercase tracking-[0.14em] transition-all duration-500 ${style === f ? "border-champagne bg-champagne text-onyx" : "border-white/20 text-gray-300 hover:border-champagne/60"}`}>
            {f}
          </button>
        ))}
        <span className="mx-2 hidden h-5 w-px bg-white/15 sm:block" />
        {types.map(f => (
          <button key={f} onClick={() => setType(f)} aria-pressed={type === f}
            className={`rounded-full border px-5 py-2 text-[12px] uppercase tracking-[0.14em] transition-all duration-500 ${type === f ? "border-champagne bg-champagne text-onyx" : "border-white/20 text-gray-300 hover:border-champagne/60"}`}>
            {f}
          </button>
        ))}
      </div>
      <motion.div layout className="mt-14 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={i % 3 === 0 ? "md:col-span-2" : ""}>
              <Link href={`/projects/${p.slug}`} className="group relative block overflow-hidden rounded-xl">
                <Swatch label={p.name} className={`${p.swatch} ${i % 3 === 0 ? "aspect-[21/9]" : "aspect-[4/3]"} transition-transform duration-700 ease-luxe group-hover:scale-[1.04]`} />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-8 opacity-90 transition-opacity duration-500 group-hover:opacity-100">
                  <p className="eyebrow mb-2 translate-y-2 opacity-0 transition-all duration-500 ease-luxe group-hover:translate-y-0 group-hover:opacity-100">
                    {p.style} · {p.type} · {p.area}
                  </p>
                  <h2 className="display text-2xl md:text-3xl text-ivory">{p.name}</h2>
                  <p className="mt-1 text-sm text-gray-300">{p.location}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {shown.length === 0 && <p className="mt-14 text-gray-400">No projects match this combination yet — try a broader filter.</p>}
    </section>
  );
}
