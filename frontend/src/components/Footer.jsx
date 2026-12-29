import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { COMPANY, SERVICES } from "../data/content";

export const Footer = () => (
  <footer data-testid="footer-container" className="relative overflow-hidden border-t border-white/10 bg-[#08090B]">
    <div className="mx-auto max-w-[1400px] px-5 pt-16 sm:px-8">
      <div className="grid gap-10 md:grid-cols-3">
        <div><Logo /><p className="mt-4 max-w-xs text-sm text-zinc-400">{COMPANY.tagline}</p></div>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">Services</div>
          <ul className="mt-4 space-y-2 text-sm text-zinc-300">{SERVICES.map((s) => <li key={s.id}>{s.title}</li>)}</ul>
        </div>
        <div className="text-sm text-zinc-300">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">Reach us</div>
          <p className="mt-4">{COMPANY.address}</p>
          <p className="mt-2">{COMPANY.phone}</p>
          <p className="mt-2">{COMPANY.email}</p>
          <Link to="/brochure" data-testid="footer-brochure-link" className="mt-4 inline-block text-[#FF5C00]">Company brochure →</Link>
        </div>
      </div>
      <div className="mt-16 select-none font-display text-[22vw] font-black uppercase leading-[0.78] tracking-tighter text-white/[0.06] lg:text-[17rem]">NIW</div>
      <div className="flex flex-col justify-between gap-2 border-t border-white/10 py-6 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 sm:flex-row">
        <span>© 2026 National Industrial Works</span>
        <Link to="/admin" data-testid="footer-admin-link" className="hover:text-zinc-300">Staff login</Link>
      </div>
    </div>
  </footer>
);
