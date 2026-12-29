import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Logo } from "../components/Logo";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Admin() {
  const [key, setKey] = useState(sessionStorage.getItem("niw_admin") || "");
  const [items, setItems] = useState(null);
  const [leads, setLeads] = useState([]);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const load = async (e) => {
    e?.preventDefault();
    setBusy(true);
    setErr("");
    try {
      const res = await axios.get(`${API}/inquiries`, { headers: { "X-Admin-Key": key } });
      const br = await axios.get(`${API}/brochure-requests`, { headers: { "X-Admin-Key": key } });
      setLeads(Array.isArray(br.data) ? br.data : []);
      setItems(Array.isArray(res.data) ? res.data : []);
      sessionStorage.setItem("niw_admin", key);
    } catch {
      setErr("Wrong passcode.");
      setItems(null);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#08090B] px-5 py-8 sm:px-10" data-testid="admin-page">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between">
          <Logo />
          <Link to="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-zinc-300" data-testid="admin-back-link"><ArrowLeft size={14} /> Website</Link>
        </div>
        <h1 className="mt-12 font-display text-5xl font-black uppercase">Enquiries inbox</h1>
        {items === null ? (
          <form onSubmit={load} className="mt-8 flex max-w-md flex-col gap-4" data-testid="admin-login-form">
            <input type="password" value={key} onChange={(e) => setKey(e.target.value)} placeholder="Passcode"
              className="border-b border-white/20 bg-transparent py-3 text-white outline-none focus:border-[#FF5C00]" data-testid="admin-passcode-input" />
            {err && <p className="text-sm text-red-400" data-testid="admin-error">{err}</p>}
            <button className="inline-flex w-fit items-center gap-2 rounded-full bg-[#FF5C00] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-black" data-testid="admin-login-button">
              {busy && <Loader2 size={14} className="animate-spin" />} Open inbox
            </button>
          </form>
        ) : (
          <div className="mt-8 space-y-4" data-testid="admin-inquiry-list">
            <h2 className="font-display text-3xl font-bold uppercase text-[#FF5C00]">Brochure downloads ({leads.length})</h2>
            {leads.length === 0 && <p className="text-zinc-400">No brochure downloads yet.</p>}
            {leads.map((q) => (
              <div key={q.id} className="border border-white/10 bg-[#14171E] p-6" data-testid={`admin-lead-${q.id}`}>
                <div className="flex flex-wrap justify-between gap-2">
                  <div className="font-display text-2xl font-bold uppercase">{q.full_name} · <span className="text-zinc-400">{q.company_name}</span></div>
                  <div className="font-mono text-xs text-zinc-400">{new Date(q.created_at).toLocaleString()}</div>
                </div>
                <div className="mt-2 font-mono text-xs uppercase tracking-wider text-[#FF5C00]">{q.service_interest} · {q.facility_location}</div>
                <div className="mt-3 text-sm text-zinc-400">{q.email} · {q.phone} · email alert: {q.email_status}</div>
              </div>
            ))}
            <h2 className="pt-6 font-display text-3xl font-bold uppercase text-[#FF5C00]">Enquiries ({items.length})</h2>
            {items.length === 0 && <p className="text-zinc-400">No enquiries yet.</p>}
            {items.map((q) => (
              <div key={q.id} className="border border-white/10 bg-[#14171E] p-6" data-testid={`admin-inquiry-${q.id}`}>
                <div className="flex flex-wrap justify-between gap-2">
                  <div className="font-display text-2xl font-bold uppercase">{q.full_name} · <span className="text-zinc-400">{q.company_name}</span></div>
                  <div className="font-mono text-xs text-zinc-400">{new Date(q.created_at).toLocaleString()}</div>
                </div>
                <div className="mt-2 font-mono text-xs uppercase tracking-wider text-[#FF5C00]">{q.service_interest}{q.facility_location ? ` · ${q.facility_location}` : ""}</div>
                <p className="mt-3 text-sm text-zinc-300">{q.message}</p>
                <div className="mt-3 text-sm text-zinc-400">{q.email} · {q.phone}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
