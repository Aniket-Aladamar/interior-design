"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/design-ideas", label: "Ideas" },
  { href: "/about", label: "Studio" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" }
];

const more = [
  { href: "/cost-calculator", label: "Cost Calculator" },
  { href: "/style-quiz", label: "Style Quiz" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/faqs", label: "FAQs" },
  { href: "/careers", label: "Careers" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-luxe ${scrolled ? "glass py-3" : "py-6 bg-transparent"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link href="/" className="font-serif text-2xl tracking-[0.3em] text-ivory" aria-label="AURA Interiors home">
            AURA<span className="text-champagne">.</span>
          </Link>
          <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
            {links.map(l => (
              <Link key={l.href} href={l.href}
                className="text-[12px] uppercase tracking-[0.18em] text-gray-300 transition-colors duration-300 hover:text-champagne">
                {l.label}
              </Link>
            ))}
            <Link href="/consultation"
              className="rounded-full border border-champagne/50 px-6 py-2.5 text-[12px] uppercase tracking-[0.18em] text-champagne transition-all duration-500 ease-luxe hover:bg-champagne hover:text-onyx">
              Book Consultation
            </Link>
          </nav>
          <button onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden">
            <span className={`h-px w-6 bg-ivory transition-all duration-500 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-ivory transition-all duration-500 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-onyx/95 backdrop-blur-xl lg:hidden">
            <nav className="flex h-full flex-col justify-center gap-2 px-10" aria-label="Mobile">
              {[...links, ...more, { href: "/consultation", label: "Book Consultation" }].map((l, i) => (
                <motion.div key={l.href} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                  <Link href={l.href} onClick={() => setOpen(false)}
                    className="block py-2 font-serif text-3xl text-ivory hover:text-champagne transition-colors">
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
