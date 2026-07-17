"use client";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

const propertyTypes = [
  { name: "Apartment", mult: 1 }, { name: "Villa", mult: 1.35 }, { name: "Penthouse", mult: 1.5 }, { name: "Office", mult: 0.9 }
];
const styles = [
  { name: "Warm Minimal", mult: 1 }, { name: "Contemporary", mult: 1.1 }, { name: "Modern Luxury", mult: 1.4 }, { name: "Classic Elegance", mult: 1.5 }
];
const scopes = [
  { name: "Full turnkey", mult: 1, note: "Civil + interiors + styling" },
  { name: "Interiors only", mult: 0.75, note: "Joinery, finishes, furniture" },
  { name: "Design only", mult: 0.12, note: "Drawings + BOQ + supervision" }
];

function useCountUp(target: number) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf = 0; const start = performance.now(); const from = v;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 900);
      const e = 1 - Math.pow(1 - p, 3);
      setV(Math.round(from + (target - from) * e));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);
  return v;
}

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)} Cr` : `₹${(n / 100000).toFixed(1)} L`;

export default function Calculator() {
  const [size, setSize] = useState(1800);
  const [rooms, setRooms] = useState(3);
  const [ptype, setPtype] = useState(0);
  const [style, setStyle] = useState(0);
  const [scope, setScope] = useState(0);

  const { low, high, months, pkg } = useMemo(() => {
    const base = size * 2400;
    const roomAdj = 1 + (rooms - 3) * 0.04;
    const est = base * roomAdj * propertyTypes[ptype].mult * styles[style].mult * scopes[scope].mult;
    const months = Math.max(2, Math.round((size / 900) * scopes[scope].mult * 2.6));
    const pkg = scope === 2 ? "Design Studio Package" : est > 8000000 ? "AURA Signature (dedicated senior designer)" : est > 4000000 ? "AURA Premium" : "AURA Essential";
    return { low: est * 0.85, high: est * 1.15, months, pkg };
  }, [size, rooms, ptype, style, scope]);

  const lowV = useCountUp(Math.round(low));
  const highV = useCountUp(Math.round(high));

  const Chip = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) => (
    <button onClick={onClick} aria-pressed={active}
      className={`rounded-full border px-5 py-2.5 text-sm transition-all duration-500 ease-luxe ${active ? "border-champagne bg-champagne text-onyx" : "border-white/20 text-gray-300 hover:border-champagne/60"}`}>
      {children}
    </button>
  );

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-12 rounded-xl border hairline bg-charcoal/40 p-8 md:p-10">
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="size" className="eyebrow">Property size</label>
              <span className="font-serif text-2xl text-champagne">{size.toLocaleString()} sq ft</span>
            </div>
            <input id="size" type="range" min={500} max={10000} step={100} value={size} onChange={e => setSize(+e.target.value)}
              className="mt-5 w-full accent-[#C9A876]" />
          </div>
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="rooms" className="eyebrow">Rooms to design</label>
              <span className="font-serif text-2xl text-champagne">{rooms}</span>
            </div>
            <input id="rooms" type="range" min={1} max={12} value={rooms} onChange={e => setRooms(+e.target.value)}
              className="mt-5 w-full accent-[#C9A876]" />
          </div>
          <fieldset>
            <legend className="eyebrow mb-4">Property type</legend>
            <div className="flex flex-wrap gap-3">{propertyTypes.map((p, i) => <Chip key={p.name} active={ptype === i} onClick={() => setPtype(i)}>{p.name}</Chip>)}</div>
          </fieldset>
          <fieldset>
            <legend className="eyebrow mb-4">Style preference</legend>
            <div className="flex flex-wrap gap-3">{styles.map((s, i) => <Chip key={s.name} active={style === i} onClick={() => setStyle(i)}>{s.name}</Chip>)}</div>
          </fieldset>
          <fieldset>
            <legend className="eyebrow mb-4">Scope</legend>
            <div className="flex flex-wrap gap-3">{scopes.map((s, i) => <Chip key={s.name} active={scope === i} onClick={() => setScope(i)}>{s.name}</Chip>)}</div>
            <p className="mt-3 text-sm text-gray-400">{scopes[scope].note}</p>
          </fieldset>
        </div>

        <motion.aside layout className="glass h-fit rounded-xl p-8 md:p-10 lg:sticky lg:top-28">
          <p className="eyebrow mb-6">Your estimate</p>
          <p className="display text-4xl md:text-5xl text-ivory">{fmt(lowV)} <span className="text-gray-400">–</span> {fmt(highV)}</p>
          <dl className="mt-8 space-y-4 border-t hairline pt-8 text-sm">
            <div className="flex justify-between"><dt className="text-gray-400">Approximate timeline</dt><dd className="text-ivory">{months} months</dd></div>
            <div className="flex justify-between gap-6"><dt className="text-gray-400">Recommended package</dt><dd className="text-right text-champagne">{pkg}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-400">Payment structure</dt><dd className="text-ivory">Milestone-linked</dd></div>
          </dl>
          <p className="mt-6 text-xs leading-relaxed text-gray-500">Indicative range based on delivered AURA projects at current material rates. Your proposal is itemised line by line after a site visit.</p>
          <div className="mt-8">
            <MagneticButton href="/consultation" className="w-full justify-center">Get an Exact Quote</MagneticButton>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
