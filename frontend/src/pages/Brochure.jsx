import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Download } from "lucide-react";
import { LogoMark } from "../components/Logo";
import { BrochureForm, GateIntro, isBrochureUnlocked, downloadBrochure } from "../components/BrochureGate";
import { COMPANY, SERVICES, INDUSTRIES, PROCESS, VALUES, CLIENTS, STATS } from "../data/content";

const W = 794;
const H = 1123;

const useFitScale = () => {
  const [s, setS] = useState(1);
  useEffect(() => {
    const fit = () => setS(Math.min(1, (window.innerWidth - 24) / W));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return s;
};

const Page = ({ children, scale, dark = true, testId }) => (
  <div className="print-reset mx-auto mb-8" style={{ width: W * scale, height: H * scale }}>
    <div data-testid={testId}
      className={`a4-page relative overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.5)] ${dark ? "bg-[#08090B] text-white" : "bg-[#F4F5F7] text-[#08090B]"}`}
      style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: "top left" }}>
      {children}
    </div>
  </div>
);

const PageFoot = ({ n, dark = true }) => (
  <div className={`absolute inset-x-12 bottom-8 flex justify-between font-mono text-[10px] uppercase tracking-[0.25em] ${dark ? "text-zinc-400" : "text-zinc-600"}`}>
    <span>National Industrial Works</span><span>0{n} / 04</span>
  </div>
);

const Cover = () => (
  <>
    <img src="/img/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-55" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/60 to-[#08090B]/30" />
    <div className="absolute left-0 top-0 h-full w-3 bg-[#FF5C00]" />
    <div className="relative flex h-full flex-col justify-between p-14">
      <div className="flex items-center gap-4">
        <LogoMark size={56} />
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-300">Company Profile · Since {COMPANY.est}</div>
      </div>
      <div>
        <div className="mb-10 flex gap-10" data-testid="brochure-cover-stats">
          {STATS.slice(0, 3).map((s) => (
            <div key={s.label} className="border-l-2 border-[#FF5C00] pl-4">
              <div className="font-display text-5xl font-black leading-none">{s.value}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-300">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-[#FF5C00]">Insulation & Industrial Finishing Contractors</div>
        <h1 className="mt-6 font-display text-[112px] font-black uppercase leading-[0.85] tracking-tight">National<br />Industrial<br /><span className="text-[#FF5C00]">Works</span></h1>
        <div className="mt-8 flex flex-wrap gap-2">
          {SERVICES.map((s) => <span key={s.id} className="border border-white/30 bg-black/40 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider">{s.title}</span>)}
        </div>
        <div className="heat-gradient mt-10 h-1 w-full" />
        <div className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1 font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-300">
          <span>{COMPANY.phone}</span><span className="text-[#FF5C00]">{COMPANY.website}</span><span>{COMPANY.email}</span>
        </div>
      </div>
    </div>
  </>
);

const AboutPage = () => (
  <div className="flex h-full flex-col p-14">
    <div className="font-mono text-xs uppercase tracking-[0.3em] text-[#FF5C00]">01 — About us · Est. {COMPANY.est}</div>
    <h2 className="mt-5 font-display text-6xl font-black uppercase leading-[0.9] tracking-tight">One contractor.<br />Six specialities.</h2>
    <p className="mt-6 text-[15px] leading-relaxed text-zinc-700">{COMPANY.history}</p>
    <div className="mt-8 h-[300px] overflow-hidden" style={{ clipPath: "polygon(0 0, 92% 0, 100% 14%, 100% 100%, 0 100%)" }}>
      <img src="/img/team.jpg" alt="" className="h-full w-full object-cover" />
    </div>
    <div className="mt-8 font-mono text-xs uppercase tracking-[0.3em] text-zinc-600">Why choose us</div>
    <div className="mt-4 grid grid-cols-2 gap-px bg-black/10">
      {VALUES.map((v, i) => (
        <div key={v.k} className="bg-[#F4F5F7] p-5">
          <div className="font-mono text-xs text-[#FF5C00]">0{i + 1}</div>
          <div className="mt-2 font-display text-2xl font-bold uppercase">{v.k}</div>
          <p className="mt-1 text-[13px] text-zinc-700">{v.v}</p>
        </div>
      ))}
    </div>
  </div>
);

const ServicesPage = () => (
  <div className="flex h-full flex-col p-14">
    <div className="font-mono text-xs uppercase tracking-[0.3em] text-[#FF5C00]">02 — Our services</div>
    <h2 className="mt-5 font-display text-6xl font-black uppercase leading-[0.9] tracking-tight">What we do</h2>
    <div className="mt-6 space-y-3">
      {SERVICES.map((s) => (
        <div key={s.id} className="flex h-[128px] gap-5 border border-white/10 bg-[#14171E]">
          <img src={s.img} alt="" className="h-full w-[180px] shrink-0 object-cover" />
          <div className="py-4 pr-5">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs text-[#FF5C00]">{s.no}</span>
              <h3 className="font-display text-3xl font-extrabold uppercase leading-none">{s.title}</h3>
            </div>
            <p className="mt-2 text-[13px] leading-snug text-zinc-300">{s.desc}</p>
            <div className="mt-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400">{s.points.join(" · ")}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ReachPage = () => (
  <div className="flex h-full flex-col p-14">
    <div className="font-mono text-xs uppercase tracking-[0.3em] text-[#FF5C00]">03 — Industries & process</div>
    <div className="mt-6 grid grid-cols-2 gap-x-8">
      {INDUSTRIES.map((ind) => (
        <div key={ind.name} className="border-b border-black/15 py-3">
          <div className="font-display text-xl font-bold uppercase">{ind.name}</div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">{ind.note}</div>
        </div>
      ))}
    </div>
    <div className="mt-10 grid grid-cols-4 gap-4">
      {PROCESS.map((p) => (
        <div key={p.no}>
          <div className="font-display text-4xl font-black text-[#FF5C00]">{p.no}</div>
          <div className="mt-1 font-display text-lg font-bold uppercase">{p.name}</div>
          <p className="mt-1 text-[12px] leading-snug text-zinc-700">{p.desc}</p>
        </div>
      ))}
    </div>
    <div className="mt-6 border-t border-black/15 pt-5" data-testid="brochure-clients">
      <div className="font-mono text-xs uppercase tracking-[0.3em] text-[#FF5C00]">Trusted by</div>
      <div className="mt-3 grid grid-cols-9 gap-1.5">
        {CLIENTS.map((c) => (
          <div key={c.name} className="flex h-[46px] items-center justify-center border border-black/10 bg-white px-1.5">
            {c.logo ? <img src={`/img/clients/${c.logo}`} alt={c.name} className="max-h-[30px] max-w-full object-contain" />
              : <span className="text-center font-display text-[11px] font-black uppercase leading-none">{c.short}</span>}
          </div>
        ))}
        <div className="flex h-[46px] items-center justify-center bg-[#FF5C00] px-1.5 text-center font-display text-[11px] font-black uppercase leading-none text-black">& many more</div>
      </div>
    </div>
    <div className="mb-12 mt-auto bg-[#08090B] p-8 text-white">
      <div className="font-mono text-xs uppercase tracking-[0.3em] text-[#FF5C00]">04 — Get in touch</div>
      <h2 className="mt-4 font-display text-5xl font-black uppercase leading-[0.9]">Let's insulate your next project.</h2>
      <div className="mt-6 grid grid-cols-3 gap-x-6 gap-y-4 text-[13px]">
        {[["Office", COMPANY.address], ["Mobile", COMPANY.phone], ["Email", COMPANY.email], ["Website", COMPANY.website], ["Hours", COMPANY.hours]].map(([k, v]) => (
          <div key={k} className={k === "Office" ? "col-span-2" : ""}><div className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400">{k}</div><div className="mt-1">{v}</div></div>
        ))}
      </div>
      <div className="heat-gradient mt-8 h-1 w-full" />
    </div>
  </div>
);

export default function Brochure() {
  const scale = useFitScale();
  const [unlocked, setUnlocked] = useState(isBrochureUnlocked());
  useEffect(() => {
    document.title = "Company Brochure | National Industrial Works";
  }, []);
  if (!unlocked) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-[#08090B]" data-testid="brochure-gate-page">
        <img src="/img/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30 blur-md" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08090B]/70 to-[#08090B]" />
        <div className="relative mx-auto max-w-2xl px-5 py-10 sm:py-20">
          <Link to="/" data-testid="brochure-back-link" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-zinc-300 hover:text-white"><ArrowLeft size={14} /> Website</Link>
          <div className="mt-8 border border-white/10 bg-[#14171E]/95 p-6 backdrop-blur-xl sm:p-10">
            <GateIntro />
            <div className="mt-8"><BrochureForm onDone={() => setUnlocked(true)} /></div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-[#1A1E26] pb-12" data-testid="brochure-page">
      <div className="no-print sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#08090B]/90 px-4 py-3 backdrop-blur-xl sm:px-8">
        <Link to="/" data-testid="brochure-back-link" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-zinc-300 hover:text-white"><ArrowLeft size={14} /> Website</Link>
        <button onClick={() => { if (!downloadBrochure()) window.print(); }} data-testid="download-brochure-pdf-button"
          className="inline-flex items-center gap-2 rounded-full bg-[#FF5C00] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-black">
          <Download size={14} /> Download PDF
        </button>
      </div>
      <div className="pt-8 print:pt-0">
        <Page scale={scale} testId="brochure-page-cover"><Cover /><PageFoot n={1} /></Page>
        <Page scale={scale} dark={false} testId="brochure-page-about"><AboutPage /><PageFoot n={2} dark={false} /></Page>
        <Page scale={scale} testId="brochure-page-services"><ServicesPage /><PageFoot n={3} /></Page>
        <Page scale={scale} dark={false} testId="brochure-page-contact"><ReachPage /><PageFoot n={4} dark={false} /></Page>
      </div>
    </div>
  );
}
