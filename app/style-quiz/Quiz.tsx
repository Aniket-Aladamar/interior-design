"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import { quizResults, services } from "@/lib/data";

type ResultKey = keyof typeof quizResults;

const questions: { q: string; options: { label: string; weights: Partial<Record<ResultKey, number>> }[] }[] = [
  { q: "What kind of home do you have?", options: [
    { label: "City apartment", weights: { "warm-minimal": 2, "contemporary-calm": 1 } },
    { label: "Villa or independent house", weights: { "modern-luxury": 2, "classic-elegance": 1 } },
    { label: "Penthouse", weights: { "modern-luxury": 2, "bold-statement": 1 } },
    { label: "Compact starter home", weights: { "scandinavian-serenity": 2, "warm-minimal": 1 } } ] },
  { q: "Which palette pulls you in?", options: [
    { label: "Bone, sand and clay", weights: { "warm-minimal": 2, "scandinavian-serenity": 1 } },
    { label: "Stone, bronze and black", weights: { "modern-luxury": 2 } },
    { label: "Whites with marble veining", weights: { "classic-elegance": 2, "contemporary-calm": 1 } },
    { label: "Deep colour and pattern", weights: { "bold-statement": 2 } } ] },
  { q: "Which texture would you touch first?", options: [
    { label: "Raw linen and pale oak", weights: { "scandinavian-serenity": 2, "warm-minimal": 1 } },
    { label: "Polished marble", weights: { "classic-elegance": 2, "modern-luxury": 1 } },
    { label: "Velvet and brass", weights: { "bold-statement": 2, "modern-luxury": 1 } },
    { label: "Smooth plaster", weights: { "contemporary-calm": 2, "warm-minimal": 1 } } ] },
  { q: "Warm or cool spaces?", options: [
    { label: "Warm — golden light, timber", weights: { "warm-minimal": 2, "classic-elegance": 1 } },
    { label: "Cool — stone, daylight, air", weights: { "contemporary-calm": 2, "scandinavian-serenity": 1 } },
    { label: "Dramatic — dark and moody", weights: { "modern-luxury": 2, "bold-statement": 1 } } ] },
  { q: "Minimal or layered?", options: [
    { label: "Minimal — every object earns its place", weights: { "warm-minimal": 2, "contemporary-calm": 1 } },
    { label: "Layered — collected, personal, full", weights: { "classic-elegance": 2, "bold-statement": 1 } },
    { label: "Somewhere between", weights: { "contemporary-calm": 2, "scandinavian-serenity": 1 } } ] },
  { q: "And your budget mindset?", options: [
    { label: "Invest in fewer, exceptional pieces", weights: { "modern-luxury": 2, "classic-elegance": 1 } },
    { label: "Balanced — smart where it matters", weights: { "contemporary-calm": 2, "warm-minimal": 1 } },
    { label: "Efficient and beautiful", weights: { "scandinavian-serenity": 2 } } ] }
];

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>({ "modern-luxury": 0, "warm-minimal": 0, "contemporary-calm": 0, "classic-elegance": 0, "scandinavian-serenity": 0, "bold-statement": 0 });
  const done = step >= questions.length;
  const result = done ? (Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0] as ResultKey) : null;

  const answer = (weights: Partial<Record<ResultKey, number>>) => {
    setScores(prev => {
      const next = { ...prev };
      for (const [k, v] of Object.entries(weights)) next[k as ResultKey] += v as number;
      return next;
    });
    setStep(s => s + 1);
  };

  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <div className="mb-10 h-px w-full bg-white/10">
        <motion.div className="h-px bg-champagne" animate={{ width: `${(Math.min(step, questions.length) / questions.length) * 100}%` }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
      </div>
      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div key={step} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <p className="eyebrow mb-4">Question {step + 1} of {questions.length}</p>
            <h2 className="display text-3xl md:text-5xl text-ivory">{questions[step].q}</h2>
            <div className="mt-10 grid gap-4">
              {questions[step].options.map(o => (
                <button key={o.label} onClick={() => answer(o.weights)}
                  className="group rounded-xl border hairline bg-charcoal/40 px-7 py-5 text-left text-lg text-gray-200 transition-all duration-500 ease-luxe hover:border-champagne/50 hover:bg-charcoal">
                  <span className="transition-colors group-hover:text-champagne">{o.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div key="result" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="text-center">
            <p className="eyebrow mb-5">Your style</p>
            <h2 className="display text-5xl md:text-7xl text-champagne">{quizResults[result!].name}</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-300">{quizResults[result!].desc}</p>
            <div className="mt-12 grid gap-4 text-left sm:grid-cols-3">
              {quizResults[result!].services.map(slug => {
                const s = services.find(x => x.slug === slug)!;
                return (
                  <Link key={slug} href={`/services/${slug}`} className="rounded-xl border hairline bg-charcoal/40 p-6 transition-colors hover:border-champagne/40">
                    <p className="font-serif text-lg text-ivory">{s.name}</p>
                    <p className="mt-2 text-xs text-gray-400">{s.short}</p>
                  </Link>
                );
              })}
            </div>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <MagneticButton href="/consultation">Book a Consultation</MagneticButton>
              <MagneticButton variant="ghost" onClick={() => { setStep(0); setScores({ "modern-luxury": 0, "warm-minimal": 0, "contemporary-calm": 0, "classic-elegance": 0, "scandinavian-serenity": 0, "bold-statement": 0 }); }}>
                Retake Quiz
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
