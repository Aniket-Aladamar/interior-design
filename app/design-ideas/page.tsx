import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import CTASection from "@/components/layout/CTASection";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Swatch from "@/components/ui/Swatch";
import { posts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Design Ideas & Inspiration",
  description: "Style collections, material palettes and room inspiration from the AURA Interiors studio — a moodboard to explore before you begin."
};

const collections = [
  { name: "Modern Luxury", tag: "Stone · Bronze · Drama", swatch: "scene-night" },
  { name: "Warm Minimal", tag: "Oak · Plaster · Linen", swatch: "scene-living" },
  { name: "Contemporary Calm", tag: "Balance · Daylight · Comfort", swatch: "scene-kitchen" },
  { name: "Classic Elegance", tag: "Marble · Mouldings · Craft", swatch: "scene-suite" },
  { name: "Scandinavian Serenity", tag: "Ash · Wool · Hygge", swatch: "scene-arrival" },
  { name: "Spa Sanctuary", tag: "Stone · Steam · Stillness", swatch: "scene-spa" }
];

const palettes = [
  { name: "Golden Hour", chips: ["#C9A876", "#8A7C66", "#F4EFE6", "#1D1A15"] },
  { name: "Forest Study", chips: ["#2E3B32", "#8A7C66", "#D9D2C4", "#14120E"] },
  { name: "Sea & Stone", chips: ["#3C4448", "#A79E8E", "#E9E2D4", "#0B0A08"] },
  { name: "Clay & Cream", chips: ["#9C6B4F", "#C4B79F", "#F4EFE6", "#1D1A15"] }
];

const materials = [
  { name: "Calacatta Marble", swatch: "mat-marble" }, { name: "American Walnut", swatch: "mat-walnut" },
  { name: "Brushed Brass", swatch: "mat-brass" }, { name: "Roman Travertine", swatch: "mat-travertine" },
  { name: "Saddle Leather", swatch: "mat-leather" }, { name: "Belgian Linen", swatch: "mat-linen" },
  { name: "Slate & Basalt", swatch: "mat-stoneblue" }, { name: "Lime Plaster", swatch: "mat-plaster" }
];

export default function Ideas() {
  return (
    <>
      <PageHero eyebrow="Design Ideas" scene="scene-living"
        title="A moodboard to get lost in"
        sub="Style collections, palettes and materials from the studio — explore before you decide, or bring us what you love." />

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading eyebrow="Style collections" title="Six directions we return to" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.05}>
              <Link href="/style-quiz" className="group relative block overflow-hidden rounded-xl">
                <Swatch label={c.name} className={`${c.swatch} aspect-[4/5] transition-transform duration-700 ease-luxe group-hover:scale-[1.05]`} />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 to-transparent p-7">
                  <h3 className="display text-2xl text-ivory">{c.name}</h3>
                  <p className="eyebrow mt-2">{c.tag}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y hairline bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <SectionHeading eyebrow="Trending palettes" title="Colour, held in balance" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {palettes.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.05} className="rounded-xl border hairline bg-charcoal/50 p-6">
                <div className="flex overflow-hidden rounded-lg">
                  {p.chips.map(c => <span key={c} className="h-20 flex-1" style={{ background: c }} />)}
                </div>
                <p className="mt-4 font-serif text-lg text-ivory">{p.name}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading eyebrow="Material library" title="Surfaces worth touching" />
        <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-4">
          {materials.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.04} className="group">
              <Swatch label={m.name} className={`${m.swatch} aspect-square rounded-xl transition-transform duration-700 ease-luxe group-hover:scale-[1.03]`} />
              <p className="mt-3 text-sm text-gray-300">{m.name}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t hairline bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <SectionHeading eyebrow="From the journal" title="Reading for the road" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {posts.slice(0, 3).map(p => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group rounded-xl border hairline bg-charcoal/50 p-7 transition-colors duration-500 hover:border-champagne/30">
                <p className="eyebrow mb-3">{p.category} · {p.read}</p>
                <h3 className="font-serif text-xl text-ivory group-hover:text-champagne transition-colors">{p.title}</h3>
                <p className="mt-3 text-sm text-gray-400">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Found a direction you love?" sub="Take the style quiz to refine it, or bring it straight to a consultation." />
    </>
  );
}
