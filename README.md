# AURA INTERIORS — Luxury Interior Design Website

A production-ready Next.js 15 site: cinematic scroll-driven WebGL home page, 20+ pages, cost calculator, style quiz, consultation booking, city landing pages, blog, and full SEO.

## Stack
Next.js 15 (App Router) · React 18 · TypeScript · Tailwind CSS · Framer Motion · Lenis smooth scroll · React Three Fiber / drei / postprocessing · React Hook Form + Zod · GSAP available.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Structure
```
app/
  page.tsx                  Home — 700vh cinematic scroll journey (7 scenes)
  about/ services/ services/[slug]/ portfolio/ projects/[slug]/
  design-ideas/ cost-calculator/ style-quiz/ consultation/ contact/
  blog/ blog/[slug]/ [city]/ testimonials/ faqs/ careers/ privacy/ terms/
  sitemap.ts robots.ts not-found.tsx
components/
  three/CinematicScene.tsx  R3F scene: camera rig, 7 lighting states, material samples, particles, post FX
  home/CinematicHero.tsx    Scroll container, glass scene panels, hotspots, WebGL fallback
  home/HomeSections.tsx     Logo strip, services, projects, process, testimonials
  layout/  Navbar, Footer, PageHero, CTASection
  ui/      MagneticButton, TiltCard, Reveal, Accordion, Swatch, SectionHeading
  providers/ SmoothScroll (Lenis), Cursor
lib/data.ts                 All content: services, projects, cities, posts, testimonials, FAQs, quiz results
```

## Replacing placeholder visuals
No stock photography ships with this repo. Visuals are procedural:
1. **`components/ui/Swatch.tsx`** renders CSS-gradient "materials" (`mat-*`) and "rooms" (`scene-*`, defined in `app/globals.css`). Swap by replacing `<Swatch>` with `next/image` — every usage already carries an aspect ratio and label.
2. **The 3D home hero** (`CinematicScene.tsx`) is a fully procedural abstract villa. Options to upgrade:
   - Replace the `Residence` group with a GLB (`useGLTF`) of a real interior.
   - Or replace the whole canvas with a pre-rendered image-sequence scrubbed on scroll (keep `CinematicHero`'s scroll progress, draw frames to a canvas).
3. WhatsApp number, phone, email, and address are placeholders — search for `919845000000` and `aurainteriors.in`.

## Wiring the forms
`app/consultation/ConsultationForm.tsx` validates with Zod and currently simulates submission. Point `onSubmit` at an API route (`app/api/leads/route.ts`) or your CRM webhook.

## Performance notes
- The WebGL scene lazy-loads client-side only, drops post-processing/shadows on low-power devices, and falls back to gradient scenes when WebGL is unavailable or reduced-motion is set.
- Lenis is disabled for reduced-motion users; all animations respect `prefers-reduced-motion`.

## SEO
Per-page metadata via the App Router metadata API, OG tags in `app/layout.tsx`, `sitemap.ts` + `robots.ts` generated from the content layer. City pages live at the root (e.g. `/interior-designers-bangalore`) for search intent.
