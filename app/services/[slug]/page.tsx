import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { services, faqs } from "@/lib/data";
import PageHero from "@/components/layout/PageHero";
import CTASection from "@/components/layout/CTASection";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Swatch from "@/components/ui/Swatch";
import Accordion from "@/components/ui/Accordion";

export function generateStaticParams() {
  return services.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find(x => x.slug === slug);
  if (!s) return {};
  return { title: `${s.name} — Design & Turnkey Execution`, description: s.short };
}

const steps = ["Briefing & site study", "Concept & 3D views", "Working drawings & BOQ", "Workshop & site build", "Styling & handover"];

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find(x => x.slug === slug);
  if (!s) notFound();
  const scenes = ["scene-living", "scene-kitchen", "scene-suite", "scene-spa"];
  const scene = scenes[services.indexOf(s) % scenes.length];
  return (
    <>
      <PageHero eyebrow={`Services — ${s.category}`} scene={scene} title={s.name} sub={s.short} />

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading eyebrow="Overview" title="How we approach it" />
            <Reveal className="mt-8 text-lg leading-relaxed text-gray-300"><p>{s.overview}</p></Reveal>
            <Reveal className="mt-12">
              <p className="eyebrow mb-6">What&apos;s included</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {s.included.map(i => (
                  <li key={i} className="flex items-start gap-3 text-gray-300"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-champagne" />{i}</li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal>
            <Swatch label={s.name} className={`${s.swatch} aspect-[4/5] rounded-xl`} />
            <div className="glass mt-6 rounded-xl p-7">
              <p className="eyebrow mb-4">Signature materials</p>
              <ul className="space-y-2">
                {s.materials.map(m => <li key={m} className="font-serif text-lg text-ivory">{m}</li>)}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y hairline bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <SectionHeading eyebrow="Process" title="Five stages, weekly reports" />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-xl border hairline bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((st, i) => (
              <li key={st} className="bg-onyx p-7">
                <p className="font-serif text-3xl text-champagne/60">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-3 text-sm text-gray-300">{st}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading eyebrow="Before & after" title="The difference, side by side" />
        <Reveal className="mt-14 grid gap-6 md:grid-cols-2">
          <div>
            <Swatch label="Before" className="scene-arrival aspect-[16/10] rounded-xl opacity-60" />
            <p className="eyebrow mt-4">Before — as found</p>
          </div>
          <div>
            <Swatch label="After" className={`${s.swatch} aspect-[16/10] rounded-xl`} />
            <p className="eyebrow mt-4">After — as delivered</p>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-28 lg:px-10">
        <SectionHeading eyebrow="Common questions" title="Before you ask" />
        <div className="mt-12"><Accordion items={faqs.slice(0, 4)} /></div>
        <p className="mt-8 text-sm text-gray-400">More answers on our <Link href="/faqs" className="text-champagne hover:underline">FAQ page</Link>, or estimate your project with the <Link href="/cost-calculator" className="text-champagne hover:underline">cost calculator</Link>.</p>
      </section>

      <CTASection title={`Design your ${s.name.toLowerCase()} with us`} />
    </>
  );
}
