import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import CTASection from "@/components/layout/CTASection";
import ServiceGrid from "./ServiceGrid";

export const metadata: Metadata = {
  title: "Interior Design Services",
  description: "Residential, villa, apartment, kitchen, bathroom, office and commercial interior design — with turnkey execution and a 10-year joinery warranty."
};

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" scene="scene-kitchen"
        title="Twelve disciplines. One standard."
        sub="From full villas to a single perfect kitchen — every service runs through the same design rigour, our own workshop, and one accountable contract." />
      <ServiceGrid />
      <CTASection />
    </>
  );
}
