"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-white/10 border-y hairline">
      {items.map((it, i) => (
        <div key={it.q}>
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}
            className="flex w-full items-center justify-between gap-6 py-7 text-left">
            <span className="font-serif text-xl md:text-2xl text-ivory">{it.q}</span>
            <span className={`text-champagne text-2xl font-light transition-transform duration-500 ease-luxe ${open === i ? "rotate-45" : ""}`}>+</span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                <p className="pb-8 pr-10 text-gray-300 leading-relaxed max-w-3xl">{it.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
