import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import Swatch from "@/components/ui/Swatch";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import { services, projects, testimonials } from "@/lib/data";

const press = ["Architectural Digest", "Elle Decor", "AD India", "Design Anthology", "Dezeen", "Livingetc"];

export function LogoStrip() {
  return (
    <section className="border-y hairline bg-coal py-10">
      <Reveal className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-14 gap-y-5 px-6">
        <span className="eyebrow">Featured in</span>
        {press.map(p => <span key={p} className="font-serif text-lg text-gray-500">{p}</span>)}
      </Reveal>
    </section>
  );
}

export function ServicesPreview() {
  const featured = services.slice(0, 4);
  return (
    <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <SectionHeading eyebrow="What we do" title="Every room, one standard"
          sub="Twelve disciplines under one roof — from full villas to a single, perfect kitchen." />
        <MagneticButton href="/services" variant="ghost">All Services</MagneticButton>
      </div>
      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((s, i) => (
          <Reveal key={s.slug} delay={i * 0.08}>
            <TiltCard>
              <Link href={`/services/${s.slug}`} className="group block overflow-hidden rounded-xl border hairline bg-charcoal/60">
                <div className="overflow-hidden">
                  <Swatch label={s.name} className={`${s.swatch} aspect-[4/3] transition-transform duration-700 ease-luxe group-hover:scale-[1.05]`} />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl text-ivory">{s.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">{s.short}</p>
                  <span className="mt-4 inline-block h-px w-8 bg-champagne transition-all duration-500 ease-luxe group-hover:w-16" />
                </div>
              </Link>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function FeaturedProjects() {
  const featured = projects.slice(0, 3);
  return (
    <section className="border-t hairline bg-coal">
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading eyebrow="Selected work" title="Homes we're proud to sign" />
          <MagneticButton href="/portfolio" variant="ghost">Full Portfolio</MagneticButton>
        </div>
        <div className="mt-16 space-y-6">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <Link href={`/projects/${p.slug}`} className="group grid items-center gap-8 rounded-xl border hairline bg-charcoal/40 p-5 transition-colors duration-500 hover:border-champagne/30 md:grid-cols-[1.2fr_1fr] md:p-6">
                <div className="overflow-hidden rounded-lg">
                  <Swatch label={p.name} className={`${p.swatch} aspect-[16/9] transition-transform duration-700 ease-luxe group-hover:scale-[1.04]`} />
                </div>
                <div>
                  <p className="eyebrow mb-3">{p.style} · {p.type} · {p.location}</p>
                  <h3 className="display text-3xl text-ivory md:text-4xl">{p.name}</h3>
                  <p className="mt-4 text-gray-300 leading-relaxed">{p.brief}</p>
                  <p className="mt-5 text-[12px] uppercase tracking-[0.16em] text-champagne">View case study →</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const process = [
  { n: "Listen", d: "A conversation about how you live — then a measured site study." },
  { n: "Concept", d: "Moodboards, layouts and 3D views until the direction feels inevitable." },
  { n: "Detail", d: "Working drawings, a material board you can touch, an itemised BOQ." },
  { n: "Build", d: "Workshop production and site execution with weekly photo reports." },
  { n: "Handover", d: "Deep clean, styling, warranty file — and the keys back in your hand." }
];

export function ProcessPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <SectionHeading eyebrow="How it works" title="Five stages. One accountable team."
        sub="Every project runs the same disciplined route from first conversation to handover day." />
      <div className="mt-16 grid gap-px overflow-hidden rounded-xl border hairline bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
        {process.map((p, i) => (
          <Reveal key={p.n} delay={i * 0.06} className="bg-onyx p-7">
            <p className="font-serif text-4xl text-champagne/60">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-4 font-serif text-xl text-ivory">{p.n}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-400">{p.d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function TestimonialsPreview() {
  return (
    <section className="border-t hairline bg-coal">
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <SectionHeading align="center" eyebrow="Client voices" title="Trusted with 480 homes and counting" />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.slice(0, 3).map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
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
        <div className="mt-12 text-center">
          <MagneticButton href="/testimonials" variant="ghost">All Testimonials</MagneticButton>
        </div>
      </div>
    </section>
  );
}
