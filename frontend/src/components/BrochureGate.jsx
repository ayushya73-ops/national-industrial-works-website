import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Download, Loader2, Lock } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { SERVICES } from "../data/content";

const API = process.env.REACT_APP_BACKEND_URL;
const KEY = "niw_brochure_unlocked";
const URL_KEY = "niw_brochure_url";
const EMPTY = { full_name: "", phone: "", company_name: "", email: "", service_interest: "", facility_location: "" };
const OPTIONS = [...SERVICES.map((s) => s.title), "Multiple services"];
const FIELDS = [
  ["full_name", "Your name", "text"],
  ["phone", "Mobile number", "tel"],
  ["company_name", "Company name", "text"],
  ["email", "Email ID", "email"],
];

export const isBrochureUnlocked = () => localStorage.getItem(KEY) === "1";

export const downloadBrochure = () => {
  const url = localStorage.getItem(URL_KEY);
  if (!url) return false;
  const a = document.createElement("a");
  a.href = `${API}${url}`;
  a.download = "NIW-Company-Brochure.pdf";
  document.body.appendChild(a);
  a.click();
  a.remove();
  return true;
};

const inputCls = "mt-1.5 w-full border-b border-white/20 bg-transparent py-2.5 text-base text-white outline-none transition-colors focus:border-[#FF5C00]";

export const BrochureForm = ({ onDone }) => {
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await axios.post(`${API}/api/brochure-requests`, form);
      localStorage.setItem(KEY, "1");
      localStorage.setItem(URL_KEY, res.data?.download_url ?? "");
      downloadBrochure();
      toast.success("Thank you! Your brochure is downloading.");
      onDone?.();
    } catch (err) {
      toast.error(err?.response?.status === 429 ? "Too many requests, please try again later." : "Please check your details and try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} data-testid="brochure-gate-form" className="grid gap-5 sm:grid-cols-2">
      {FIELDS.map(([k, label, type]) => (
        <label key={k} className="block">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">{label} *</span>
          <input required minLength={k === "phone" ? 6 : 1} type={type} value={form[k]} onChange={set(k)} className={inputCls} data-testid={`brochure-input-${k}`} />
        </label>
      ))}
      <label className="block">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">Required service *</span>
        <select required value={form.service_interest} onChange={set("service_interest")} className={`${inputCls} [&>option]:bg-[#14171E]`} data-testid="brochure-select-service">
          <option value="">Select a service</option>
          {OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">Site location *</span>
        <input required minLength={2} value={form.facility_location} onChange={set("facility_location")} className={inputCls} data-testid="brochure-input-facility_location" />
      </label>
      <button type="submit" disabled={busy} data-testid="brochure-gate-submit"
        className="inline-flex items-center justify-center gap-3 rounded-full bg-[#FF5C00] px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:col-span-2 sm:justify-self-start">
        {busy ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />} Download brochure
      </button>
    </form>
  );
};

export const GateIntro = () => (
  <div>
    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-[#FF5C00]"><Lock size={13} /> Company brochure</div>
    <h3 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] text-white">Get the full brochure</h3>
    <p className="mt-2 text-sm text-zinc-400">Fill in your details to download our 4-page company profile. All fields are required.</p>
  </div>
);

export const BrochureGateDialog = ({ open, onOpenChange }) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent data-testid="brochure-gate-dialog" className="max-h-[92vh] max-w-2xl overflow-y-auto border-white/10 bg-[#14171E] p-6 text-white sm:p-10">
      <DialogTitle className="sr-only">Download brochure</DialogTitle>
      <DialogDescription className="sr-only">Fill in your details to download the brochure</DialogDescription>
      <GateIntro />
      <div className="mt-8"><BrochureForm onDone={() => onOpenChange(false)} /></div>
    </DialogContent>
  </Dialog>
);
