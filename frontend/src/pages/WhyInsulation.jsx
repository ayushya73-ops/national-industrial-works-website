import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Check, X } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Reveal, Eyebrow, scrollToId } from "../components/Reveal";
import { SavingsLab } from "../components/learn/SavingsLab";
import { SavingsTables, METHOD } from "../components/learn/SavingsTables";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../components/ui/accordion";
import { useLenis } from "../hooks/useLenis";
import { BASICS, BENEFITS, RISKS, MATCH, FAQ } from "../data/learn";

const EASE = [0.76, 0, 0.24, 1];
const LINES = ["Why", "insulation", "matters."];

const Hero = () => (
  <section className="grain grid-lines relative overflow-hidden pt-32 sm:pt-40" data-testid="learn-hero">
    <div className="pointer-events-none absolute -right-40 top-10 h-[480px] w-[480px] rounded-full bg-[#FF5C00]/10 blur-[120px]" />
    <div className="relative mx-auto grid max-w-[1400px] gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <Eyebrow>Insulation 101 · For first-time buyers</Eyebrow>
        <h1 data-testid="learn-headline" className="mt-8 font-display text-[16vw] font-black uppercase leading-[0.86] tracking-tight sm:text-[7rem] lg:text-[8rem]">
          {LINES.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-1">
              <motion.span className={`block ${i === 1 ? "text-[#FF5C00]" : i === 2 ? "text-outline" : ""}`} initial={{ y: "110%" }} animate={{ y: "0%" }}
                transition={{ duration: 1.1, delay: 0.1 + i * 0.14, ease: EASE }}>{l}</motion.span>
            </span>
          ))}
        </h1>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          New to insulation? This simple guide explains what it does, how it saves you money, and what goes wrong when pipes, ducts and equipment are left bare.
        </p>
        <button onClick={() => scrollToId("compare")} data-testid="learn-see-difference-btn"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#FF5C00] px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black transition-transform hover:-translate-y-0.5">
          See the difference <ArrowDownRight size={16} />
        </button>
      </div>
      <div className="lg:col-span-5">
        <motion.div initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1.3, delay: 0.4, ease: EASE }}
          className="relative h-[380px] overflow-hidden sm:h-[520px]">
          <img src="/img/hotcold.jpg" alt="Insulated pipelines in a plant" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 border border-white/15 bg-black/70 p-4 backdrop-blur-md">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">Think of it as</div>
            <div className="mt-1 font-display text-2xl font-extrabold uppercase">A flask for your factory</div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Basics = () => (
  <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8" data-testid="learn-basics">
    <Reveal><Eyebrow>01 — The basics</Eyebrow>
      <h2 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-6xl">What does insulation do?</h2></Reveal>
    <div className="mt-12 grid gap-px bg-white/10 md:grid-cols-3">
      {BASICS.map((b, i) => (
        <Reveal key={b.k} delay={0.08 * i}>
          <div className="h-full bg-[#08090B] p-8" data-testid={`basic-${i}`}>
            <div className="font-display text-6xl font-black text-[#FF5C00]/80">0{i + 1}</div>
            <h3 className="mt-4 font-display text-3xl font-bold uppercase">{b.k}</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">{b.v}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

const Compare = () => (
  <section id="compare" className="bg-[#0F1115] py-24" data-testid="learn-compare">
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
      <Reveal><Eyebrow color="text-[#00D2FF]">02 — See the difference · Live</Eyebrow>
        <h2 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-6xl">Through a thermal camera</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">Drag across the image to compare a bare pipe with an insulated one. Change any value below — the thermal view, energy and rupee savings update instantly.</p></Reveal>
      <Reveal delay={0.1}><div className="mt-12"><SavingsLab /></div></Reveal>
    </div>
  </section>
);

const Analysis = () => (
  <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8" data-testid="learn-analysis">
    <Reveal><Eyebrow color="text-[#E5A93C]">Detailed analysis</Eyebrow>
      <h2 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-6xl">Energy & cost, <span className="text-[#FF5C00]">size by size</span></h2>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">Yearly saving for every 1 metre of pipe. Multiply by your pipe length to see the full picture.</p></Reveal>
    <Reveal delay={0.1}><div className="mt-12"><SavingsTables /></div></Reveal>
    <Reveal delay={0.1}>
      <div className="mt-10 border border-white/10 p-6 sm:p-8" data-testid="learn-method">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">How we calculate</div>
        <ul className="mt-4 grid gap-3 text-sm leading-relaxed text-zinc-300 md:grid-cols-2">
          {METHOD.map((m) => <li key={m} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5C00]" />{m}</li>)}
        </ul>
        <p className="mt-5 text-xs text-zinc-400">Figures are engineering estimates for guidance. Your actual saving depends on site conditions — we confirm it during a free site survey.</p>
      </div>
    </Reveal>
  </section>
);

const ListCard = ({ item, good, i }) => (
  <Reveal delay={0.04 * (i % 4)}>
    <div className="group flex h-full gap-4 border-b border-white/10 py-6" data-testid={`${good ? "benefit" : "risk"}-${i}`}>
      <span className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${good ? "bg-[#00D2FF]/15 text-[#00D2FF]" : "bg-[#FF5C00]/15 text-[#FF5C00]"}`}>
        {good ? <Check size={15} /> : <X size={15} />}
      </span>
      <div>
        <h3 className="font-display text-2xl font-bold uppercase transition-transform duration-300 group-hover:translate-x-1">{item.t}</h3>
        <p className="mt-1 text-sm leading-relaxed text-zinc-400">{item.d}</p>
      </div>
    </div>
  </Reveal>
);

const Benefits = () => (
  <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8" data-testid="learn-benefits">
    <div className="grid gap-16 lg:grid-cols-2">
      <div>
        <Reveal><Eyebrow color="text-[#00D2FF]">03 — Benefits</Eyebrow>
          <h2 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-6xl">What you <span className="text-[#00D2FF]">gain</span></h2></Reveal>
        <div className="mt-8">{BENEFITS.map((b, i) => <ListCard key={b.t} item={b} good i={i} />)}</div>
      </div>
      <div>
        <Reveal><Eyebrow>04 — Without insulation</Eyebrow>
          <h2 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-6xl">What you <span className="text-[#FF5C00]">risk</span></h2></Reveal>
        <div className="mt-8">{RISKS.map((r, i) => <ListCard key={r.t} item={r} i={i} />)}</div>
        <Reveal><div className="mt-10 overflow-hidden" style={{ clipPath: "polygon(0 0, 92% 0, 100% 16%, 100% 100%, 0 100%)" }}>
          <img src="/img/ducting.jpg" alt="Air ducts" className="h-56 w-full object-cover opacity-80" />
        </div></Reveal>
      </div>
    </div>
  </section>
);

const Match = () => (
  <section className="grid-lines border-y border-white/10 bg-[#0F1115] py-24" data-testid="learn-match">
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
      <Reveal><Eyebrow color="text-[#E5A93C]">05 — Which one do I need?</Eyebrow>
        <h2 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-6xl">Find your solution</h2></Reveal>
      <div className="mt-12">
        {MATCH.map((m, i) => (
          <Reveal key={m.need} delay={0.03 * i}>
            <button onClick={() => { window.location.href = "/#contact"; }} data-testid={`match-row-${i}`}
              className="group flex w-full flex-col gap-2 border-b border-white/10 py-6 text-left sm:flex-row sm:items-center sm:justify-between">
              <span className="text-base text-zinc-200 sm:text-lg">{m.need}</span>
              <span className="flex items-center gap-3 font-display text-2xl font-bold uppercase text-[#FF5C00] transition-transform group-hover:translate-x-1">
                {m.svc} <ArrowDownRight size={18} className="-rotate-90" />
              </span>
            </button>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const Faq = () => (
  <section className="mx-auto max-w-[1000px] px-5 py-24 sm:px-8" data-testid="learn-faq">
    <Reveal><Eyebrow>06 — Common questions</Eyebrow>
      <h2 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-6xl">FAQ</h2></Reveal>
    <Accordion type="single" collapsible className="mt-10">
      {FAQ.map((f, i) => (
        <AccordionItem key={f.q} value={`f${i}`} className="border-white/10">
          <AccordionTrigger data-testid={`faq-trigger-${i}`} className="py-6 text-left font-display text-xl font-bold uppercase hover:no-underline sm:text-2xl">{f.q}</AccordionTrigger>
          <AccordionContent className="pb-6 text-base leading-relaxed text-zinc-300">{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </section>
);

const Cta = () => (
  <section className="bg-[#FF5C00] text-black" data-testid="learn-cta">
    <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 px-5 py-20 sm:px-8 lg:flex-row lg:items-end">
      <h2 className="font-display text-5xl font-black uppercase leading-[0.88] tracking-tight sm:text-7xl">Not sure where you're losing energy?</h2>
      <a href="/#contact" data-testid="learn-cta-btn" className="inline-flex shrink-0 items-center gap-3 rounded-full bg-black px-8 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white transition-transform hover:-translate-y-0.5">
        Book a free site visit <ArrowDownRight size={16} />
      </a>
    </div>
  </section>
);

export default function WhyInsulation() {
  useLenis();
  useEffect(() => {
    document.title = "Why Insulation Matters | National Industrial Works";
    window.scrollTo(0, 0);
  }, []);
  return (
    <main className="overflow-x-hidden" data-testid="why-insulation-page">
      <Header />
      <Hero />
      <Basics />
      <Compare />
      <Analysis />
      <Benefits />
      <Match />
      <Faq />
      <Cta />
      <Footer />
    </main>
  );
}
