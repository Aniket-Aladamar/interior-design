import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { posts } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import Swatch from "@/components/ui/Swatch";
import CTASection from "@/components/layout/CTASection";

export function generateStaticParams() {
  return posts.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find(x => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find(x => x.slug === slug);
  if (!p) notFound();
  const related = posts.filter(x => x.slug !== p.slug).slice(0, 3);
  return (
    <>
      <article>
        <section className="scene-living grain relative overflow-hidden">
          <div className="mx-auto max-w-4xl px-6 pb-20 pt-44 lg:pt-56">
            <Reveal>
              <p className="eyebrow mb-6">{p.category} · {p.read} read</p>
              <h1 className="display text-4xl md:text-6xl text-ivory">{p.title}</h1>
              <p className="mt-8 text-sm text-gray-400">By {p.author} — AURA Interiors Studio</p>
            </Reveal>
          </div>
        </section>
        <div className="mx-auto max-w-4xl px-6 py-20">
          <Swatch label={p.title} className="scene-kitchen mb-14 aspect-[21/9] rounded-xl" />
          <div className="space-y-8 text-lg leading-[1.9] text-gray-300">
            {p.body.map((para, i) => (
              <div key={i}>
                <p>{para}</p>
                {i === 0 && (
                  <blockquote className="my-12 border-l-2 border-champagne pl-8 font-serif text-2xl md:text-3xl leading-relaxed text-ivory">
                    {p.pull}
                  </blockquote>
                )}
              </div>
            ))}
          </div>
        </div>
      </article>
      <section className="border-t hairline bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <p className="eyebrow mb-8">Continue reading</p>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map(r => (
              <Link key={r.slug} href={`/blog/${r.slug}`} className="group rounded-xl border hairline bg-charcoal/40 p-7 transition-colors hover:border-champagne/30">
                <p className="eyebrow mb-3">{r.category}</p>
                <h3 className="font-serif text-xl text-ivory group-hover:text-champagne transition-colors">{r.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Ready to move from reading to designing?" />
    </>
  );
}
