import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import CTASection from "@/components/layout/CTASection";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import Swatch from "@/components/ui/Swatch";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials, stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "Client Testimonials",
  description: "What clients say about designing and building their homes with AURA Interiors — 480+ delivered projects across India."
};

export default function Testimonials() {
  return (
    <>
      <PageHero eyebrow="Testimonials" scene="scene-suite" title="In their words, not ours"
        sub="Every quote below is from a delivered project — names and locations included, because we stand behind the work." />
      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <Reveal className="grid grid-cols-2 gap-6 rounded-xl border hairline bg-charcoal/40 p-10 sm:grid-cols-4">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <p className="display text-4xl text-champagne">{s.value}</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-gray-400">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 0.07}>
              <TiltCard className="h-full">
                <figure className="glass flex h-full flex-col rounded-xl p-8">
                  <div className="text-champagne" aria-label={`${t.stars} star rating`}>{"★".repeat(t.stars)}</div>
                  <blockquote className="mt-5 flex-1 font-serif text-lg leading-relaxed text-ivory">“{t.text}”</blockquote>
                  <figcaption className="mt-6 border-t hairline pt-5">
                    <p className="text-sm text-ivory">{t.name}</p>
                    <p className="mt-1 text-xs text-gray-400">{t.project}</p>
                  </figcaption>
                </figure>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="border-t hairline bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <SectionHeading eyebrow="Video stories" title="Hear it from the homeowners" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {["scene-living","scene-kitchen","scene-night"].map((s, i) => (
              <Reveal key={s} delay={i * 0.06}>
                <div className="group relative cursor-pointer overflow-hidden rounded-xl">
                  <Swatch label="Video testimonial" className={`${s} aspect-video transition-transform duration-700 ease-luxe group-hover:scale-[1.04]`} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-onyx/50 text-ivory backdrop-blur transition-all duration-500 group-hover:border-champagne group-hover:text-champagne">▶</span>
                  </div>
                </div>
                <p className="mt-3 text-sm text-gray-400">Homeowner story {String(i + 1).padStart(2, "0")} — replace with hosted video</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Add your home to this page" />
    </>
  );
}
