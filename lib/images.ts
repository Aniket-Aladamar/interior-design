/**
 * Central image map. Every visual on the site resolves through here,
 * so swapping in your own photography is a one-file job.
 * Images are royalty-free Unsplash photos, hotlinked with size params.
 */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/** Full-screen scenes for the home hero + page heroes (keys match scene-* classes). */
export const sceneImages: Record<string, string> = {
  "scene-arrival": u("1600585154340-be6161a56a0c", 2000), // villa exterior, golden hour
  "scene-living":  u("1618221195710-dd6b41faaea6", 2000), // warm luxury living room
  "scene-kitchen": u("1600566753086-00f18fb6b3ea", 2000), // stone + timber kitchen
  "scene-suite":   u("1615874959474-d609969a20ed", 2000), // calm master bedroom
  "scene-spa":     u("1552321554-5fefe8c9ef14", 2000),    // spa bathroom
  "scene-night":   u("1512917774080-9991f1c4c750", 2000)  // residence at night
};

/** Detail / material shots (keys match mat-* classes). */
export const materialImages: Record<string, string> = {
  "mat-marble":     u("1615971677499-5467cbab01c0"), // marble veining
  "mat-walnut":     u("1533090161767-e6ffed986c88"), // walnut + warm wood
  "mat-brass":      u("1513694203232-719a280e022f"), // brass lamp, warm light
  "mat-travertine": u("1584622650111-993a426fbf0a"), // stone bathroom
  "mat-leather":    u("1555041469-a586c61ea9bc"),    // leather sofa
  "mat-linen":      u("1522771739844-6a9f6d5f14af"), // soft linen bedroom
  "mat-stoneblue":  u("1507089947368-19c1da9775ae"), // sculptural minimal chair
  "mat-plaster":    u("1493809842364-78817add7ffb")  // bright plaster living room
};

/** The seven hero scenes for the cinematic scroll journey, in order. */
export const heroScenes: string[] = [
  sceneImages["scene-arrival"],
  sceneImages["scene-living"],
  sceneImages["scene-kitchen"],
  u("1617806118233-18e1de247200", 2000), // dining room
  sceneImages["scene-suite"],
  sceneImages["scene-spa"],
  sceneImages["scene-night"]
];

/** Resolve an image from a Swatch className containing a mat-* or scene-* token. */
export function imageForClass(className: string): string | undefined {
  const token = className.split(/\s+/).find(c => c.startsWith("mat-") || c.startsWith("scene-"));
  if (!token) return undefined;
  return materialImages[token] ?? sceneImages[token];
}
