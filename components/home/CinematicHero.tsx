"use client";
/**
 * 700vh cinematic scroll journey — pure CSS/Framer Motion, no WebGL.
 * A sticky full-screen stage crossfades through seven photographed scenes
 * with slow Ken Burns drift and mouse parallax, while floating glass panels
 * narrate the walk-through. Material hotspots open glass info cards.
 */
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, MotionValue } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import { stats } from "@/lib/data";
import { heroScenes } from "@/lib/images";

const SCENES = [
  { eyebrow: "Scene 01 — Arrival", title: "Luxury Interiors Crafted Around Life", body: "Create timeless spaces designed around your lifestyle, your taste, and your future.", cta: true },
  { eyebrow: "Scene 02 — The Living Room", title: "Rooms that hold a conversation", body: "Seating composed for real distances. Light that flatters at every hour. One exceptional piece allowed to speak." },
  { eyebrow: "Scene 03 — The Kitchen", title: "Engineered like an instrument", body: "European hardware, monolithic stone, walnut warmth — a kitchen that stays precise for decades.", hotspot: { name: "Italian Marble", detail: "Calacatta Oro · Imported from Italy", href: "/services/modular-kitchen-design" } },
  { eyebrow: "Scene 04 — The Dining Room", title: "A stage for the daily ritual", body: "Solid timber underhand, hand-blown glass overhead, and geometry that seats everyone comfortably.", hotspot: { name: "Solid Walnut", detail: "American Black Walnut · Workshop-built", href: "/services/custom-furniture-joinery" } },
  { eyebrow: "Scene 05 — The Master Suite", title: "Designed for the last hour of the day", body: "Layered light, soft acoustics, wardrobes drawn to the millimetre. A room that lowers your heart rate on entry." },
  { eyebrow: "Scene 06 — The Bath", title: "Spa precision, home warmth", body: "Book-matched stone, rain and steam, engineering you never see and always feel.", hotspot: { name: "Natural Stone", detail: "Roman Travertine · Book-matched", href: "/services/bathroom-design" } },
  { eyebrow: "Scene 07 — Nightfall", title: "Your home, waiting to be imagined", body: "A one-hour consultation with a senior designer begins every project.", cta: true, final: true }
];

/** One full-screen photo layer: crossfade + slow zoom + vertical drift per scene band. */
function SceneImage({ i, p, src }: { i: number; p: MotionValue<number>; src: string }) {
  const n = SCENES.length;
  const center = i / (n - 1);
  const span = 1 / (n - 1);
  const opacity = useTransform(p,
    [center - span * 0.6, center, center + span * 0.6],
    [i === 0 ? 1 : 0, 1, i === n - 1 ? 1 : 0]);
  const scale = useTransform(p, [center - span, center + span], [1.12, 1.0]);
  const y = useTransform(p, [center - span, center + span], ["-3%", "3%"]);
  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <motion.img src={src} alt="" aria-hidden style={{ scale, y }}
        className="h-full w-full object-cover" draggable={false} />
      <div className="absolute inset-0 bg-gradient-to-b from-onyx/50 via-onyx/25 to-onyx/60" />
    </motion.div>
  );
}

function ScenePanel({ i, sceneProgress, s }: { i: number; sceneProgress: MotionValue<number>; s: (typeof SCENES)[number] }) {
  const n = SCENES.length;
  const center = i / (n - 1);
  const span = 1 / (n - 1);
  const opacity = useTransform(sceneProgress, [center - span * 0.55, center, center + span * 0.55], [0, 1, i === n - 1 ? 1 : 0]);
  const y = useTransform(sceneProgress, [center - span * 0.55, center, center + span * 0.55], [50, 0, -50]);
  const [open, setOpen] = useState(false);
  return (
    <motion.div style={{ opacity, y }} className={`pointer-events-none absolute inset-0 flex items-center px-6 lg:px-16 ${i % 2 === 1 ? "justify-end" : "justify-start"}`}>
      <div className="pointer-events-auto max-w-xl">
        <div className="glass rounded-2xl p-8 md:p-10">
          <p className="eyebrow mb-4">{s.eyebrow}</p>
          <h2 className={`display text-ivory ${i === 0 ? "text-4xl md:text-6xl" : "text-3xl md:text-5xl"}`}>{s.title}</h2>
          <p className="mt-5 text-gray-300 leading-relaxed">{s.body}</p>
          {s.cta && (
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="/portfolio" variant="ghost">View Projects</MagneticButton>
              <MagneticButton href="/consultation">Book Consultation</MagneticButton>
            </div>
          )}
          {s.final && (
            <div className="mt-8 grid grid-cols-2 gap-6 border-t hairline pt-8 sm:grid-cols-4">
              {stats.map(st => (
                <div key={st.label}>
                  <p className="font-serif text-2xl text-champagne">{st.value}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-gray-400">{st.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        {s.hotspot && (
          <div className="relative mt-5 inline-block">
            <button onClick={() => setOpen(!open)} aria-expanded={open}
              className="group flex items-center gap-3 rounded-full border border-champagne/40 bg-onyx/40 px-5 py-2.5 text-[12px] uppercase tracking-[0.16em] text-champagne backdrop-blur transition-all duration-500 hover:bg-champagne/10">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-champagne opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-champagne" />
              </span>
              Material Detail
            </button>
            <motion.div initial={false} animate={open ? { opacity: 1, y: 0, pointerEvents: "auto" } : { opacity: 0, y: 12, pointerEvents: "none" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="glass absolute left-0 top-full z-10 mt-3 w-72 rounded-xl p-5">
              <p className="font-serif text-xl text-ivory">{s.hotspot.name}</p>
              <p className="mt-1 text-sm text-gray-300">{s.hotspot.detail}</p>
              <a href={s.hotspot.href} className="mt-3 inline-block text-[12px] uppercase tracking-[0.16em] text-champagne hover:underline">Learn More →</a>
            </motion.div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function CinematicHero() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ["start start", "end end"] });
  // Smoothed progress: the stage lags the wheel slightly, never glued to it.
  const progress = useSpring(scrollYProgress, { stiffness: 60, damping: 20, mass: 0.6 });

  // Mouse parallax with inertia on the whole image stack.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 40, damping: 15 });
  const py = useSpring(my, { stiffness: 40, damping: 15 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: MouseEvent) => {
      mx.set(((e.clientX / window.innerWidth) - 0.5) * -18);
      my.set(((e.clientY / window.innerHeight) - 0.5) * -12);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section ref={container} className="relative h-[700vh]" aria-label="A cinematic walkthrough of an AURA residence">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.div style={{ x: px, y: py }} className="absolute -inset-6">
          {heroScenes.map((src, i) => <SceneImage key={i} i={i} p={progress} src={src} />)}
        </motion.div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-onyx to-transparent" />
        {SCENES.map((s, i) => <ScenePanel key={i} i={i} s={s} sceneProgress={progress} />)}
        <motion.div style={{ opacity: useTransform(scrollYProgress, [0, 0.06], [1, 0]) }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
          <p className="text-[11px] uppercase tracking-luxe text-gray-400">Scroll to walk through</p>
          <div className="mx-auto mt-3 h-10 w-px overflow-hidden bg-white/20">
            <motion.div animate={{ y: [-40, 40] }} transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }} className="h-4 w-px bg-champagne" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
