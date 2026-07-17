import MagneticButton from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <section className="scene-night grain relative flex min-h-screen items-center justify-center overflow-hidden px-6 text-center">
      <div>
        <p className="eyebrow mb-6">404 — Off the floor plan</p>
        <h1 className="display text-6xl md:text-8xl text-ivory">This room doesn&apos;t exist.</h1>
        <p className="mx-auto mt-6 max-w-md text-gray-300">The page you&apos;re looking for was never drawn. Let us walk you back to somewhere beautiful.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <MagneticButton href="/">Return Home</MagneticButton>
          <MagneticButton href="/portfolio" variant="ghost">View Portfolio</MagneticButton>
        </div>
      </div>
    </section>
  );
}
