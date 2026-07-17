import Reveal from "@/components/ui/Reveal";
import { sceneImages } from "@/lib/images";

export default function PageHero({ eyebrow, title, sub, scene = "scene-arrival" }:
  { eyebrow: string; title: string; sub?: string; scene?: string }) {
  const src = sceneImages[scene];
  return (
    <section className={`relative overflow-hidden ${scene} grain`}>
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" aria-hidden loading="eager"
          className="absolute inset-0 h-full w-full object-cover opacity-50" />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-onyx/60 via-onyx/70 to-onyx" />
      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-44 lg:px-10 lg:pb-32 lg:pt-56">
        <Reveal>
          <p className="eyebrow mb-6">{eyebrow}</p>
          <h1 className="display max-w-4xl text-5xl md:text-6xl lg:text-7xl text-ivory">{title}</h1>
          {sub && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-gray-300">{sub}</p>}
        </Reveal>
      </div>
    </section>
  );
}
