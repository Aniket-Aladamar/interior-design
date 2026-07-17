"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { services } from "@/lib/data";
import TiltCard from "@/components/ui/TiltCard";
import Swatch from "@/components/ui/Swatch";

const filters = ["All", "Residential", "Commercial", "Specialist"] as const;

export default function ServiceGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown = services.filter(s => filter === "All" || s.category === filter);
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <div className="flex flex-wrap gap-3" role="tablist" aria-label="Filter services">
        {filters.map(f => (
          <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
            className={`rounded-full border px-6 py-2.5 text-[12px] uppercase tracking-[0.16em] transition-all duration-500 ease-luxe ${filter === f ? "border-champagne bg-champagne text-onyx" : "border-white/20 text-gray-300 hover:border-champagne/60 hover:text-champagne"}`}>
            {f}
          </button>
        ))}
      </div>
      <motion.div layout className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map(s => (
            <motion.div key={s.slug} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
              <TiltCard className="h-full">
                <Link href={`/services/${s.slug}`} className="group block h-full overflow-hidden rounded-xl border hairline bg-charcoal/60 transition-colors duration-500 hover:border-champagne/30">
                  <div className="overflow-hidden">
                    <Swatch label={s.name} className={`${s.swatch} aspect-[16/10] transition-transform duration-700 ease-luxe group-hover:scale-[1.05]`} />
                  </div>
                  <div className="p-7">
                    <p className="eyebrow mb-3">{s.category}</p>
                    <h2 className="font-serif text-2xl text-ivory">{s.name}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-gray-400">{s.short}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-champagne">
                      Learn more <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
