import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { scrollToId } from "./Reveal";

const NAV = [
  ["about", "About"],
  ["services", "Services"],
  ["clients", "Clients"],
  ["industries", "Industries"],
  ["process", "Process"],
  ["contact", "Contact"],
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const go = (id) => {
    setOpen(false);
    if (pathname !== "/") { navigate(`/#${id}`); return; }
    scrollToId(id);
  };
  return (
    <header data-testid="site-header" className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#08090B]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-3 sm:px-8">
        <button onClick={() => go("top")} data-testid="header-logo-btn" aria-label="Back to top"><Logo /></button>
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map(([id, label]) => (
            <button key={id} onClick={() => go(id)} data-testid={`nav-${id}-link`}
              className="group relative font-mono text-xs uppercase tracking-[0.2em] text-zinc-300 transition-colors hover:text-white">
              {label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#FF5C00] transition-[width] duration-300 group-hover:w-full" />
            </button>
          ))}
          <Link to="/why-insulation" data-testid="nav-why-link"
            className={`font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:text-white ${pathname === "/why-insulation" ? "text-[#FF5C00]" : "text-[#E5A93C]"}`}>
            Why Insulate?
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/brochure" data-testid="nav-brochure-link"
            className="hidden items-center gap-2 rounded-full bg-[#FF5C00] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-black transition-transform hover:-translate-y-0.5 sm:flex">
            Brochure <ArrowUpRight size={14} />
          </Link>
          <button className="lg:hidden" onClick={() => setOpen(!open)} data-testid="mobile-menu-toggle" aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-[#08090B] px-5 py-6 lg:hidden" data-testid="mobile-menu">
          {NAV.map(([id, label]) => (
            <button key={id} onClick={() => go(id)} data-testid={`mobile-nav-${id}-link`}
              className="block w-full py-3 text-left font-display text-3xl font-bold uppercase">{label}</button>
          ))}
          <Link to="/why-insulation" onClick={() => setOpen(false)} data-testid="mobile-nav-why-link" className="block w-full py-3 text-left font-display text-3xl font-bold uppercase text-[#E5A93C]">Why Insulate?</Link>
          <Link to="/brochure" data-testid="mobile-nav-brochure-link" className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#FF5C00] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-black">
            View Brochure <ArrowUpRight size={14} />
          </Link>
        </div>
      )}
    </header>
  );
};
