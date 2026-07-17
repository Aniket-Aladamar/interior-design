import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";

export const metadata: Metadata = { title: "Privacy Policy", description: "How AURA Interiors collects, uses and protects your information." };

const sections = [
  ["Information we collect", "When you enquire, book a consultation or use our calculators, we collect the details you provide: name, contact information, city, property details and project preferences. Our website also collects standard analytics data such as pages visited and device type."],
  ["How we use it", "We use your information to respond to enquiries, prepare proposals, schedule consultations and manage projects. With your consent, we may send occasional studio updates. We never sell your data."],
  ["Sharing", "Project data is shared only with the vendors and craftspeople delivering your project, under confidentiality obligations. Analytics providers process anonymised usage data on our behalf."],
  ["Retention & security", "Lead data is retained for 24 months from last contact; project records for the duration of your warranty. Data is stored on access-controlled systems within reputable cloud providers."],
  ["Your rights", "You may request a copy, correction or deletion of your personal data at any time by writing to privacy@aurainteriors.in. We respond within 30 days."]
];

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" scene="scene-arrival" title="Privacy Policy" sub="Last updated: July 2026" />
      <section className="mx-auto max-w-3xl px-6 py-20 space-y-12">
        {sections.map(([t, b]) => (
          <div key={t}>
            <h2 className="font-serif text-2xl text-ivory">{t}</h2>
            <p className="mt-3 leading-relaxed text-gray-300">{b}</p>
          </div>
        ))}
      </section>
    </>
  );
}
