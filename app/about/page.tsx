import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import CTASection from "@/components/layout/CTASection";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Swatch from "@/components/ui/Swatch";

export const metadata: Metadata = {
  title: "About the Studio",
  description: "The story, philosophy and people behind AURA Interiors — a luxury interior design studio delivering across India since 2014."
};

const team = [
  { name: "Meera Krishnan", role: "Founder & Principal Designer", swatch: "mat-plaster" },
  { name: "Arjun Nair", role: "Director of Projects", swatch: "mat-walnut" },
  { name: "Devika Shah", role: "Head of Materials & Colour", swatch: "mat-travertine" },
  { name: "Rahul Menon", role: "Head of Workshop", swatch: "mat-leather" }
];

const values = [
  { t: "Every project begins with listening", d: "We spend the first weeks asking questions, not drawing. The brief is the design." },
  { t: "Function, beauty, precision — in balance", d: "A beautiful drawer that jams is a failure. A perfect mechanism in an ugly room is one too." },
  { t: "Material honesty", d: "Stone that is stone, timber that is timber. We specify what ages well and repair beautifully." },
  { t: "One accountable team", d: "Design, workshop and site under one contract — so there is never anyone else to call." }
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="The Studio" scene="scene-living"
        title="We design spaces that feel personal, timeless, and deeply considered."
        sub="Founded in 2014, AURA is a full-service interior design studio with its own workshop, delivering homes and workplaces across six Indian cities." />

      <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <div className="grid items-start gap-16 lg:grid-cols-2">
          <SectionHeading eyebrow="Founder's note" title="It started with one apartment and a promise" />
          <Reveal className="space-y-6 text-lg leading-relaxed text-gray-300">
            <p>AURA began in a 900 sq ft Bengaluru apartment — my own. I had hired three contractors, lost eight months and most of my patience, and finished the job myself with a carpenter named Suresh who still runs our workshop today.</p>
            <p>The promise we made then hasn&apos;t changed: a client should never manage their own project. One team, one timeline, one number to call. Twelve years and 480 homes later, that discipline — not any style — is what defines us.</p>
            <p>Our work balances function, beauty, and precision. Style is the client&apos;s; rigour is ours.</p>
            <p className="font-serif text-2xl text-champagne">— Meera Krishnan, Founder</p>
          </Reveal>
        </div>
      </section>

      <section className="border-y hairline bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <SectionHeading eyebrow="Philosophy" title="Four beliefs we build by" />
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.06} className="border-l border-champagne/40 pl-8">
                <h3 className="font-serif text-2xl text-ivory">{v.t}</h3>
                <p className="mt-3 text-gray-400 leading-relaxed">{v.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <SectionHeading eyebrow="People" title="A studio of designers, engineers and makers"
          sub="Forty-two people across design, project management and our own furniture workshop." />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.07}>
              <Swatch label={m.name} className={`${m.swatch} aspect-[3/4] rounded-xl`} />
              <h3 className="mt-5 font-serif text-xl text-ivory">{m.name}</h3>
              <p className="mt-1 text-sm text-gray-400">{m.role}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t hairline bg-coal">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <SectionHeading eyebrow="Craft & sustainability" title="Built to be inherited, not replaced"
              sub="FSC-certified timbers, low-VOC finishes, and joinery designed for repair. The most sustainable furniture is the piece you never throw away." />
            <Reveal>
              <div className="grid grid-cols-2 gap-4">
                {["mat-walnut","mat-marble","mat-brass","mat-linen"].map(m => (
                  <Swatch key={m} className={`${m} aspect-square rounded-xl`} />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
