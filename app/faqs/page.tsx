import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import CTASection from "@/components/layout/CTASection";
import Accordion from "@/components/ui/Accordion";
import { faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Timelines, budgets, process, materials, warranties — everything clients ask before designing a home with AURA Interiors."
};

export default function FAQs() {
  return (
    <>
      <PageHero eyebrow="FAQs" scene="scene-kitchen" title="Ask us anything. Start here."
        sub="Straight answers to the questions every client asks — and a consultation for the ones only your home can answer." />
      <section className="mx-auto max-w-4xl px-6 py-24 lg:px-10">
        <Accordion items={faqs} />
      </section>
      <CTASection title="Still have a question?" sub="Bring it to a consultation — or WhatsApp the studio and a designer will answer directly." />
    </>
  );
}
