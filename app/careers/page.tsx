import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join AURA Interiors — designers, project managers and makers building India's most considered homes."
};

const roles = [
  { title: "Senior Interior Designer", loc: "Bengaluru", type: "Full-time" },
  { title: "Project Manager — Turnkey", loc: "Mumbai", type: "Full-time" },
  { title: "3D Visualiser", loc: "Bengaluru / Remote", type: "Full-time" },
  { title: "Junior Designer", loc: "Hyderabad", type: "Full-time" },
  { title: "Workshop Supervisor — Joinery", loc: "Bengaluru", type: "Full-time" }
];

const culture = [
  { t: "Craft over churn", d: "Designers here carry four projects, not fourteen. Depth is the job." },
  { t: "Site is sacred", d: "Everyone — including the founder — spends time on site every month." },
  { t: "Teach and be taught", d: "Weekly studio crits, a materials library budget, and a workshop you can prototype in." }
];

export default function Careers() {
  return (
    <>
      <PageHero eyebrow="Careers" scene="scene-arrival" title="Do the best work of your career, in rooms people live in"
        sub="We're a 42-person studio of designers, engineers and makers. We hire slowly, pay fairly, and keep project loads humane." />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading eyebrow="How we work" title="The culture, honestly" />
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {culture.map((c, i) => (
            <Reveal key={c.t} delay={i * 0.07} className="border-l border-champagne/40 pl-7">
              <h3 className="font-serif text-2xl text-ivory">{c.t}</h3>
              <p className="mt-3 text-gray-400 leading-relaxed">{c.d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="border-t hairline bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <SectionHeading eyebrow="Open roles" title="Current openings" />
          <div className="mt-12 divide-y divide-white/10 border-y hairline">
            {roles.map(r => (
              <Reveal key={r.title} className="flex flex-wrap items-center justify-between gap-4 py-7">
                <div>
                  <h3 className="font-serif text-2xl text-ivory">{r.title}</h3>
                  <p className="mt-1 text-sm text-gray-400">{r.loc} · {r.type}</p>
                </div>
                <a href="mailto:careers@aurainteriors.in" className="text-[12px] uppercase tracking-[0.16em] text-champagne hover:underline">Apply →</a>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 text-center">
            <p className="text-gray-300">Don&apos;t see your role? Exceptional people always have a desk here.</p>
            <div className="mt-6 inline-block"><MagneticButton href="mailto:careers@aurainteriors.in">Send an Open Application</MagneticButton></div>
          </div>
        </div>
      </section>
    </>
  );
}
