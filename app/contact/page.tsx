import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import ConsultationForm from "@/app/consultation/ConsultationForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach the AURA Interiors studio — phone, email, WhatsApp, or visit us in Indiranagar, Bengaluru. Open Monday to Saturday."
};

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" scene="scene-arrival" title="We'd love to hear about your space"
        sub="Write, call, or walk into the studio — the coffee is good and the material library is better." />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="space-y-10">
            <div>
              <p className="eyebrow mb-4">Studio</p>
              <p className="font-serif text-2xl text-ivory leading-relaxed">100 Feet Road, Indiranagar<br />Bengaluru 560038, India</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <div><p className="eyebrow mb-3">Phone</p><a href="tel:+919845000000" className="text-lg text-gray-300 hover:text-champagne transition-colors">+91 98450 00000</a></div>
              <div><p className="eyebrow mb-3">Email</p><a href="mailto:hello@aurainteriors.in" className="text-lg text-gray-300 hover:text-champagne transition-colors">hello@aurainteriors.in</a></div>
              <div><p className="eyebrow mb-3">WhatsApp</p><a href="https://wa.me/919845000000" className="text-lg text-gray-300 hover:text-champagne transition-colors">Message the studio</a></div>
              <div><p className="eyebrow mb-3">Hours</p><p className="text-lg text-gray-300">Mon–Sat, 10:00–19:00</p></div>
            </div>
            <div>
              <p className="eyebrow mb-3">Social</p>
              <div className="flex gap-6 text-gray-300">
                {["Instagram","Pinterest","LinkedIn","YouTube"].map(s => <a key={s} href="#" className="hover:text-champagne transition-colors">{s}</a>)}
              </div>
            </div>
            <div className="scene-night grain relative flex aspect-[16/9] items-center justify-center rounded-xl border hairline">
              <p className="eyebrow">Map embed — studio location</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}><ConsultationForm /></Reveal>
        </div>
      </section>
    </>
  );
}
