import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";

export const metadata: Metadata = { title: "Terms of Service", description: "Terms governing the use of the AURA Interiors website and services." };

const sections = [
  ["Use of this website", "Content on this site — text, images, estimates and tools — is provided for information. Calculator outputs are indicative ranges, not quotations; binding pricing is issued only in a signed proposal."],
  ["Intellectual property", "All designs, drawings, photography and written content are the property of AURA Interiors and may not be reproduced without written permission. Project designs remain our IP until full payment, after which usage rights transfer to the client as per the service agreement."],
  ["Engagements", "Design and build services are governed by individual service agreements which supersede these website terms. Milestone payments, timelines, warranties and change-order processes are defined there."],
  ["Warranties", "Modular joinery carries a 10-year warranty and site-built woodwork a 5-year warranty, subject to the conditions in your service agreement. Third-party hardware and appliances carry manufacturer warranties."],
  ["Liability", "To the extent permitted by law, AURA Interiors is not liable for indirect losses arising from use of this website. Nothing here limits liability that cannot be limited under Indian law. These terms are governed by the laws of India, with courts in Bengaluru having jurisdiction."]
];

export default function Terms() {
  return (
    <>
      <PageHero eyebrow="Legal" scene="scene-arrival" title="Terms of Service" sub="Last updated: July 2026" />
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
