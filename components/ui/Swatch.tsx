/**
 * Visual block used across the site. Resolves a photo from the mat-* / scene-*
 * token in className (see lib/images.ts); the gradient class stays underneath
 * as an elegant loading state / fallback if an image ever fails.
 */
import { imageForClass } from "@/lib/images";

export default function Swatch({ className = "", label }: { className?: string; label?: string }) {
  const src = imageForClass(className);
  return (
    <div className={`relative overflow-hidden grain ${className}`}>
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={label ?? "Interior detail"} loading="lazy"
          className="absolute inset-0 h-full w-full object-cover" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/5" />
    </div>
  );
}
