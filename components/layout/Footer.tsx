import Link from "next/link";
import { cities } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t hairline bg-coal">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-3xl tracking-[0.3em] text-ivory">AURA<span className="text-champagne">.</span></p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-gray-400">
              Luxury interiors crafted around life. Full-service design and turnkey execution across India.
            </p>
            <p className="mt-6 text-sm text-gray-400">hello@aurainteriors.in<br />+91 98450 00000</p>
          </div>
          <div>
            <p className="eyebrow mb-6">Explore</p>
            <ul className="space-y-3 text-sm text-gray-400">
              {[["Portfolio","/portfolio"],["Services","/services"],["Design Ideas","/design-ideas"],["Journal","/blog"],["Testimonials","/testimonials"],["Careers","/careers"]].map(([l,h]) => (
                <li key={h}><Link href={h} className="transition-colors hover:text-champagne">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-6">Plan</p>
            <ul className="space-y-3 text-sm text-gray-400">
              {[["Cost Calculator","/cost-calculator"],["Style Quiz","/style-quiz"],["Book Consultation","/consultation"],["FAQs","/faqs"],["Contact","/contact"]].map(([l,h]) => (
                <li key={h}><Link href={h} className="transition-colors hover:text-champagne">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-6">Studios</p>
            <ul className="space-y-3 text-sm text-gray-400">
              {cities.map(c => (
                <li key={c.slug}><Link href={`/${c.slug}`} className="transition-colors hover:text-champagne">Interior Designers in {c.city}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t hairline pt-8 text-xs text-gray-500 md:flex-row">
          <p>© {new Date().getFullYear()} AURA Interiors. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-champagne transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-champagne transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
