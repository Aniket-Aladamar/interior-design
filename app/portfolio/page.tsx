import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import CTASection from "@/components/layout/CTASection";
import ProjectGrid from "./ProjectGrid";

export const metadata: Metadata = {
  title: "Portfolio — Luxury Interior Design Projects",
  description: "Selected residences, villas and workplaces by AURA Interiors across Bengaluru, Mumbai, Delhi, Hyderabad and Pune."
};

export default function Portfolio() {
  return (
    <>
      <PageHero eyebrow="Portfolio" scene="scene-suite"
        title="Work we sign our name to"
        sub="Each project is a case study — brief, concept, materials and the rooms themselves." />
      <ProjectGrid />
      <CTASection />
    </>
  );
}
