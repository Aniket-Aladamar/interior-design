import type { Metadata } from "next";
import CinematicHero from "@/components/home/CinematicHero";
import { LogoStrip, ServicesPreview, FeaturedProjects, ProcessPreview, TestimonialsPreview } from "@/components/home/HomeSections";
import CTASection from "@/components/layout/CTASection";

export const metadata: Metadata = {
  title: "AURA Interiors — Luxury Interior Design Studio",
  description: "Walk through an AURA residence. Luxury interior design and turnkey execution for homes, villas and offices across India."
};

export default function Home() {
  return (
    <>
      <CinematicHero />
      <LogoStrip />
      <ServicesPreview />
      <FeaturedProjects />
      <ProcessPreview />
      <TestimonialsPreview />
      <CTASection />
    </>
  );
}
