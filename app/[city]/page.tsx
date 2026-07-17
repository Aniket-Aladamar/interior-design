import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { cities, services, projects, testimonials, faqs } from "@/lib/data";
import PageHero from "@/components/layout/PageHero";
import CTASection from "@/components/layout/CTASection";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Swatch from "@/components/ui/Swatch";
import Accordion from "@/components/ui/Accordion";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map(c => ({ city: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const c = cities.find(x => x.slug === city);
  if (!c) return {};
  return {
    title: `Interior Designers in ${c.city} — Luxury Homes & Turnkey Execution`,
    description: `AURA Interiors in ${c.city}: luxury residential and commercial interior design with turnkey execution across ${c.areas.slice(0, 3).join(", ")} and beyond.`
  };
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const c = cities.find(x => x.slug === city);
  if (!c) notFound();
  const localProjects = projects.filter(p => p.location.includes(c.city)).slice(0, 2);
  const shownProjects = localProjects.length ? localProjects : projects.slice(0, 2);
  return (
    <>
      <PageHero eyebrow={`${c.city}, ${c.state}`} scene="scene-living"
        title={`Interior designers in ${c.city}`} sub={c.note} />

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2">
          <SectionHeading eyebrow={`Why AURA in ${c.city}`} title="A local studio with a national workshop"
            sub={`Our ${c.city} team handles design, site supervision and handover locally, while joinery is built in our central workshop and installed by our own crews. You get city-specific knowledge — approvals, building rules, climate detailing — with one accountable contract.`} />
          <Reveal className="glass h-fit rounded-xl p-8">
            <p className="eyebrow mb-5">Neighbourhoods we serve</p>
            <ul className="flex flex-wrap gap-3">
              {c.areas.map(a => <li key={a} className="rounded-full border border-white/15 px-5 py-2 text-sm text-gray-300">{a}</li>)}
            </ul>
            <p className="mt-6 text-sm text-gray-400">…and everywhere in between. Site visits across {c.city} are free.</p>
          </Reveal>
        </div>
      </section>

      <section className="border-y hairline bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <SectionHeading eyebrow="Services" title={`What we design in ${c.city}`} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map(s => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group rounded-xl border hairline bg-charcoal/50 p-7 transition-colors hover:border-champagne/30">
                <h3 className="font-serif text-xl text-ivory group-hover:text-champagne transition-colors">{s.name}</h3>
                <p className="mt-2 text-sm text-gray-400">{s.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading eyebrow="Recent work" title={`Projects near you`} />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {shownProjects.map(p => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="group relative block overflow-hidden rounded-xl">
              <Swatch label={p.name} className={`${p.swatch} aspect-[16/9] transition-transform duration-700 ease-luxe group-hover:scale-[1.04]`} />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 to-transparent p-7">
                <h3 className="display text-2xl text-ivory">{p.name}</h3>
                <p className="mt-1 text-sm text-gray-300">{p.style} · {p.location}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y hairline bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <SectionHeading eyebrow="Client voices" title={`Trusted across ${c.city}`} />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {testimonials.slice(0, 2).map(t => (
              <figure key={t.name} className="glass rounded-xl p-8">
                <div className="text-champagne">{"★".repeat(t.stars)}</div>
                <blockquote className="mt-4 font-serif text-lg text-ivory leading-relaxed">“{t.text}”</blockquote>
                <figcaption className="mt-5 text-sm text-gray-400">{t.name} — {t.project}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24 lg:px-10">
        <SectionHeading eyebrow="FAQs" title={`Designing a home in ${c.city}`} />
        <div className="mt-12"><Accordion items={faqs.slice(0, 5)} /></div>
      </section>

      <CTASection title={`Book a free consultation in ${c.city}`} sub={`A senior designer from our ${c.city} studio will visit your site, review your floor plan, and give you an honest budget and timeline.`} />
    </>
  );
}
