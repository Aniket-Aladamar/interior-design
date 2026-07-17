import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import ConsultationForm from "./ConsultationForm";

export const metadata: Metadata = {
  title: "Book a Design Consultation",
  description: "Book a one-hour consultation with a senior AURA designer — layout advice, budget clarity and a plan for your home. No obligation."
};

const benefits = [
  { t: "A senior designer, not a salesperson", d: "Your hour is with someone who has delivered fifty homes." },
  { t: "Real answers on budget", d: "Leave with an honest range and where every rupee goes." },
  { t: "Your layout, reviewed live", d: "Bring your floor plan — we'll mark it up together." }
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Consultation" scene="scene-night"
        title="One hour that changes how you see your home"
        sub="Tell us about your project. We'll match you with the right senior designer and confirm a time within one working day." />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-8">
            {benefits.map((b, i) => (
              <Reveal key={b.t} delay={i * 0.07} className="border-l border-champagne/40 pl-7">
                <h2 className="font-serif text-2xl text-ivory">{b.t}</h2>
                <p className="mt-2 text-gray-400">{b.d}</p>
              </Reveal>
            ))}
            <Reveal delay={0.25} className="glass rounded-xl p-7">
              <p className="eyebrow mb-3">Prefer WhatsApp?</p>
              <p className="text-gray-300">Message us directly and a designer will reply within business hours.</p>
              <a href="https://wa.me/919845000000" className="mt-4 inline-block text-[12px] uppercase tracking-[0.16em] text-champagne hover:underline">
                Chat on WhatsApp →
              </a>
            </Reveal>
          </div>
          <Reveal><ConsultationForm /></Reveal>
        </div>
      </section>
    </>
  );
}
