import MagneticButton from "@/components/ui/MagneticButton";
import Reveal from "@/components/ui/Reveal";

export default function CTASection({ title = "Begin with a conversation", sub = "A one-hour consultation with a senior designer. No obligation — just an honest look at what your space could become." }:
  { title?: string; sub?: string }) {
  return (
    <section className="relative overflow-hidden scene-night grain">
      <div className="mx-auto max-w-4xl px-6 py-28 text-center lg:py-36">
        <Reveal>
          <p className="eyebrow mb-6">Consultation</p>
          <h2 className="display text-4xl md:text-6xl text-ivory">{title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-gray-300 leading-relaxed">{sub}</p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
            <MagneticButton href="/consultation">Book Consultation</MagneticButton>
            <MagneticButton href="/cost-calculator" variant="ghost">Estimate Your Project</MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
