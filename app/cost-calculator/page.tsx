import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Interior Design Cost Calculator",
  description: "Estimate your interior design project cost in 60 seconds — by size, rooms, style and scope. Instant range, timeline and recommended package."
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Cost Calculator" scene="scene-kitchen"
        title="Know your number before you begin"
        sub="Sixty seconds, six choices, an honest range. Every estimate is based on our actual delivered projects." />
      <Calculator />
    </>
  );
}
