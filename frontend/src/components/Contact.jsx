import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { CheckCircle2, MapPin, Phone, Mail, Clock, Loader2 } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { COMPANY, SERVICES } from "../data/content";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const EMPTY = { full_name: "", company_name: "", email: "", phone: "", service_interest: "", facility_location: "", message: "" };
const OPTIONS = [...SERVICES.map((s) => s.title), "Multiple services"];

const Field = ({ label, children }) => (
  <label className="block">
    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">{label}</span>
    {children}
  </label>
);
const inputCls = "mt-2 w-full border-b border-white/20 bg-transparent py-3 text-base text-white outline-none transition-colors placeholder:text-zinc-500 focus:border-[#FF5C00]";

const DETAILS = [
  [MapPin, "Office", COMPANY.address],
  [Phone, "Mobile", COMPANY.phone],
  [Mail, "Email", COMPANY.email],
  [Clock, "Hours", COMPANY.hours],
];

export const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await axios.post(`${API}/inquiries`, form);
      setDone(true);
      setForm(EMPTY);
      toast.success("Thank you! We'll get back to you shortly.");
    } catch (err) {
      toast.error("Could not send. Please check your details and try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="contact" data-testid="contact-section" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:py-36">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>05 — Contact</Eyebrow>
            <h2 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-7xl">Let's insulate <span className="text-[#FF5C00]">your next project.</span></h2>
          </Reveal>
          <div className="mt-12 space-y-6">
            {DETAILS.map(([Icon, k, v]) => (
              <Reveal key={k}>
                <div className="flex gap-4" data-testid={`contact-detail-${k.toLowerCase()}`}>
                  <Icon size={18} className="mt-1 text-[#FF5C00]" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">{k}</div>
                    <div className="mt-1 text-base text-white">{v}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="lg:col-span-7">
          <Reveal>
            {done ? (
              <div data-testid="contact-success-alert" className="flex min-h-[420px] flex-col items-start justify-center border border-white/10 bg-[#14171E] p-10">
                <CheckCircle2 size={44} className="text-[#FF5C00]" />
                <h3 className="mt-6 font-display text-4xl font-bold uppercase">Enquiry received.</h3>
                <p className="mt-3 text-zinc-300">Our team will call you back to plan a site visit.</p>
                <button onClick={() => setDone(false)} data-testid="contact-send-another" className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-[#FF5C00]">Send another →</button>
              </div>
            ) : (
              <form onSubmit={submit} data-testid="contact-form-container" className="grid gap-8 border border-white/10 bg-[#14171E] p-6 sm:grid-cols-2 sm:p-10">
                <Field label="Your name *"><input required minLength={2} value={form.full_name} onChange={set("full_name")} className={inputCls} data-testid="contact-input-name" /></Field>
                <Field label="Company *"><input required value={form.company_name} onChange={set("company_name")} className={inputCls} data-testid="contact-input-company" /></Field>
                <Field label="Email *"><input required type="email" value={form.email} onChange={set("email")} className={inputCls} data-testid="contact-input-email" /></Field>
                <Field label="Mobile *"><input required minLength={6} type="tel" value={form.phone} onChange={set("phone")} className={inputCls} data-testid="contact-input-phone" /></Field>
                <Field label="Service *">
                  <select required value={form.service_interest} onChange={set("service_interest")} className={`${inputCls} [&>option]:bg-[#14171E]`} data-testid="contact-select-service">
                    <option value="">Select a service</option>
                    {OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </Field>
                <Field label="Site location"><input value={form.facility_location} onChange={set("facility_location")} className={inputCls} data-testid="contact-input-location" /></Field>
                <div className="sm:col-span-2">
                  <Field label="Project details *"><textarea required minLength={5} rows={4} value={form.message} onChange={set("message")} className={`${inputCls} resize-none`} data-testid="contact-input-message" /></Field>
                </div>
                <button type="submit" disabled={busy} data-testid="contact-submit-button"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#FF5C00] px-8 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:col-span-2 sm:justify-self-start">
                  {busy && <Loader2 size={16} className="animate-spin" />} Send enquiry
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
};
