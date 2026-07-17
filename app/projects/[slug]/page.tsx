import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/lib/data";
import CTASection from "@/components/layout/CTASection";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Swatch from "@/components/ui/Swatch";
import BeforeAfter from "./BeforeAfter";

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find(x => x.slug === slug);
  if (!p) return {};
  return { title: `${p.name} — ${p.type} Interior Design, ${p.location}`, description: p.brief };
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find(x => x.slug === slug);
  if (!p) notFound();
  const related = projects.filter(x => x.slug !== p.slug).slice(0, 2);
  return (
    <>
      <section className={`relative overflow-hidden ${p.swatch} grain`}>
        <div className="mx-auto flex min-h-[80vh] max-w-7xl flex-col justify-end px-6 pb-20 pt-44 lg:px-10">
          <Reveal>
            <p className="eyebrow mb-5">{p.style} · {p.type} · {p.location} · {p.area}</p>
            <h1 className="display max-w-4xl text-5xl md:text-7xl text-ivory">{p.name}</h1>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-14">
            <Reveal>
              <p className="eyebrow mb-4">The brief</p>
              <p className="font-serif text-2xl md:text-3xl leading-relaxed text-ivory">{p.brief}</p>
            </Reveal>
            <Reveal>
              <p className="eyebrow mb-4">The concept</p>
              <p className="text-lg leading-relaxed text-gray-300">{p.concept}</p>
            </Reveal>
          </div>
          <Reveal>
            <div className="glass rounded-xl p-8">
              <p className="eyebrow mb-6">Project specifications</p>
              <dl className="space-y-4 text-sm">
                {[["Type", p.type], ["Location", p.location], ["Area", p.area], ["Style", p.style], ["Scope", "Turnkey design & build"]].map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b hairline pb-4"><dt className="text-gray-400">{k}</dt><dd className="text-ivory">{v}</dd></div>
                ))}
              </dl>
              <p className="eyebrow mb-4 mt-8">Materials & finishes</p>
              <ul className="space-y-2">{p.materials.map(m => <li key={m} className="font-serif text-lg text-ivory">{m}</li>)}</ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y hairline bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <SectionHeading eyebrow="Before & after" title="Drag to compare" />
          <div className="mt-12"><BeforeAfter after={p.swatch} /></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading eyebrow="Room by room" title="Inside the home" />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {p.rooms.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.06}>
              <div className="overflow-hidden rounded-xl border hairline bg-charcoal/50">
                <Swatch label={r.name} className={`${p.swatch} aspect-[16/9]`} />
                <div className="p-7">
                  <h3 className="font-serif text-2xl text-ivory">{r.name}</h3>
                  <p className="mt-2 text-gray-400 leading-relaxed">{r.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t hairline bg-coal">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center lg:px-10">
          <Reveal>
            <p className="font-serif text-3xl md:text-4xl leading-relaxed text-ivory">“{p.quote.text}”</p>
            <p className="eyebrow mt-8">{p.quote.author}</p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading eyebrow="Related work" title="More from the portfolio" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {related.map(r => (
            <Link key={r.slug} href={`/projects/${r.slug}`} className="group relative block overflow-hidden rounded-xl">
              <Swatch label={r.name} className={`${r.swatch} aspect-[16/9] transition-transform duration-700 ease-luxe group-hover:scale-[1.04]`} />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 to-transparent p-7">
                <h3 className="display text-2xl text-ivory">{r.name}</h3>
                <p className="mt-1 text-sm text-gray-300">{r.style} · {r.location}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTASection title="Your home could be the next case study" />
    </>
  );
}
