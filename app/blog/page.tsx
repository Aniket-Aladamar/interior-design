import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import Swatch from "@/components/ui/Swatch";
import { posts } from "@/lib/data";
import CTASection from "@/components/layout/CTASection";

export const metadata: Metadata = {
  title: "Journal — Interior Design Ideas, Guides & Trends",
  description: "Material guides, space planning frameworks, kitchen ideas and colour psychology from the AURA Interiors studio."
};

export default function Blog() {
  const [featured, ...rest] = posts;
  return (
    <>
      <PageHero eyebrow="The Journal" scene="scene-arrival" title="Notes from the studio"
        sub="What we've learned from 480 homes — written plainly, argued honestly." />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <Reveal>
          <Link href={`/blog/${featured.slug}`} className="group grid items-center gap-10 rounded-xl border hairline bg-charcoal/40 p-6 md:grid-cols-2 md:p-8">
            <div className="overflow-hidden rounded-lg">
              <Swatch label={featured.title} className="scene-living aspect-[16/10] transition-transform duration-700 ease-luxe group-hover:scale-[1.04]" />
            </div>
            <div>
              <p className="eyebrow mb-4">Featured · {featured.category} · {featured.read}</p>
              <h2 className="display text-3xl md:text-4xl text-ivory group-hover:text-champagne transition-colors">{featured.title}</h2>
              <p className="mt-5 text-gray-300 leading-relaxed">{featured.excerpt}</p>
              <p className="mt-6 text-sm text-gray-400">By {featured.author}</p>
            </div>
          </Link>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col rounded-xl border hairline bg-charcoal/40 p-7 transition-colors duration-500 hover:border-champagne/30">
                <p className="eyebrow mb-4">{p.category} · {p.read}</p>
                <h3 className="font-serif text-2xl text-ivory group-hover:text-champagne transition-colors">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">{p.excerpt}</p>
                <p className="mt-6 text-sm text-gray-500">By {p.author}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
