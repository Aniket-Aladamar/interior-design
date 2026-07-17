import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Quiz from "./Quiz";

export const metadata: Metadata = {
  title: "Style Quiz — Discover Your Interior Style",
  description: "Six questions to name your interior style — from Modern Luxury to Scandinavian Serenity — with services matched to the result."
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Style Quiz" scene="scene-suite"
        title="Six questions. One honest answer about your taste."
        sub="No email wall, no wrong answers — a genuinely useful starting point for your first consultation." />
      <Quiz />
    </>
  );
}
