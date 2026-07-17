import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, sub, align = "left" }:
  { eyebrow: string; title: string; sub?: string; align?: "left" | "center" }) {
  return (
    <Reveal className={align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}>
      <p className="eyebrow mb-5">{eyebrow}</p>
      <h2 className="display text-4xl md:text-5xl lg:text-6xl text-ivory">{title}</h2>
      {sub && <p className="mt-6 text-base md:text-lg leading-relaxed text-gray-300">{sub}</p>}
    </Reveal>
  );
}
