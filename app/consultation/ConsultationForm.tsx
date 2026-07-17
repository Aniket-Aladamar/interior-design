"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import MagneticButton from "@/components/ui/MagneticButton";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email"),
  city: z.string().min(1, "Please choose a city"),
  propertyType: z.string().min(1, "Please choose a property type"),
  budget: z.string().min(1, "Please choose a budget range"),
  timeline: z.string().min(1, "Please choose a timeline"),
  message: z.string().optional()
});
type FormData = z.infer<typeof schema>;

const field = "w-full rounded-lg border border-white/15 bg-onyx/60 px-5 py-4 text-ivory placeholder:text-gray-500 transition-colors duration-300 focus:border-champagne/70 focus:outline-none";
const label = "mb-2 block text-[11px] uppercase tracking-[0.18em] text-gray-400";

export default function ConsultationForm() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    // Wire to your CRM / API route (e.g. POST /api/leads). Simulated here.
    await new Promise(r => setTimeout(r, 900));
    console.info("Lead captured", data);
    setSent(true);
  };

  if (sent) return (
    <div className="glass rounded-xl p-10 text-center">
      <p className="display text-4xl text-champagne">Request received.</p>
      <p className="mt-4 text-gray-300">A senior designer will call you within one working day to confirm your consultation.</p>
    </div>
  );

  const err = (k: keyof FormData) => errors[k] && <p role="alert" className="mt-1.5 text-xs text-red-300">{errors[k]?.message}</p>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="glass rounded-xl p-8 md:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <div><label htmlFor="name" className={label}>Name</label><input id="name" {...register("name")} className={field} placeholder="Your full name" />{err("name")}</div>
        <div><label htmlFor="phone" className={label}>Phone</label><input id="phone" type="tel" {...register("phone")} className={field} placeholder="+91" />{err("phone")}</div>
        <div className="sm:col-span-2"><label htmlFor="email" className={label}>Email</label><input id="email" type="email" {...register("email")} className={field} placeholder="you@example.com" />{err("email")}</div>
        <div>
          <label htmlFor="city" className={label}>City</label>
          <select id="city" {...register("city")} className={field} defaultValue="">
            <option value="" disabled>Select city</option>
            {["Bengaluru","Mumbai","Delhi NCR","Hyderabad","Chennai","Pune","Other"].map(c => <option key={c}>{c}</option>)}
          </select>{err("city")}
        </div>
        <div>
          <label htmlFor="propertyType" className={label}>Property type</label>
          <select id="propertyType" {...register("propertyType")} className={field} defaultValue="">
            <option value="" disabled>Select type</option>
            {["Apartment","Villa","Penthouse","Office","Commercial"].map(c => <option key={c}>{c}</option>)}
          </select>{err("propertyType")}
        </div>
        <div>
          <label htmlFor="budget" className={label}>Budget</label>
          <select id="budget" {...register("budget")} className={field} defaultValue="">
            <option value="" disabled>Select range</option>
            {["₹15–30 L","₹30–60 L","₹60 L–1 Cr","₹1 Cr+"].map(c => <option key={c}>{c}</option>)}
          </select>{err("budget")}
        </div>
        <div>
          <label htmlFor="timeline" className={label}>Timeline</label>
          <select id="timeline" {...register("timeline")} className={field} defaultValue="">
            <option value="" disabled>When do you want to start?</option>
            {["Immediately","In 1–3 months","In 3–6 months","Exploring"].map(c => <option key={c}>{c}</option>)}
          </select>{err("timeline")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>About your project <span className="text-gray-600">(optional)</span></label>
          <textarea id="message" rows={4} {...register("message")} className={field} placeholder="Tell us anything useful — possession date, floor plan status, rooms that matter most…" />
        </div>
      </div>
      <div className="mt-8">
        <MagneticButton type="submit" className="w-full justify-center">{isSubmitting ? "Sending…" : "Request Consultation"}</MagneticButton>
      </div>
      <p className="mt-4 text-center text-xs text-gray-500">We reply within one working day. Your details are never shared.</p>
    </form>
  );
}
