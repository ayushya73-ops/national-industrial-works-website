import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal, Eyebrow, scrollToId } from "./Reveal";
import { SERVICES } from "../data/content";

const SPANS = [
  "md:col-span-7 md:row-span-2",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
];

const Card = ({ s, span, big }) => (
  <motion.article
    data-testid={`service-card-${s.id}`}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    className={`group relative min-h-[340px] overflow-hidden border border-white/10 bg-[#14171E] ${span}`}
  >
    <img src={s.img} alt={s.title} loading="lazy"
      className="absolute inset-0 h-full w-full object-cover opacity-60 grayscale-[40%] transition-[transform,opacity,filter] duration-[1200ms] ease-out group-hover:scale-105 group-hover:opacity-80 group-hover:grayscale-0" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/70 to-[#08090B]/10" />
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(255,92,0,0.25),transparent_45%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
      <div className="flex items-start justify-between">
        <span className="rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-200 backdrop-blur">{s.tag}</span>
        <span className="font-display text-5xl font-black text-white/20 transition-colors group-hover:text-[#FF5C00]">{s.no}</span>
      </div>
      <div>
        <h3 className={`font-display font-extrabold uppercase leading-none tracking-tight ${big ? "text-5xl sm:text-6xl" : "text-3xl sm:text-4xl"}`}>{s.title}</h3>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-300">{s.desc}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {s.points.map((p) => (
            <li key={p} className="border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-zinc-300">{p}</li>
          ))}
        </ul>
        <button onClick={() => scrollToId("contact")} data-testid={`service-enquire-${s.id}`}
          className="mt-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#FF5C00]">
          Enquire <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </button>
      </div>
    </div>
  </motion.article>
);

export const Services = () => (
  <section id="services" data-testid="services-section" className="relative bg-[#0F1115] py-24 lg:py-36">
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Reveal>
          <Eyebrow>02 — What we do</Eyebrow>
          <h2 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-7xl">
            Six services.<br /><span className="text-outline">One site team.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400 sm:text-base">From the pipe rack and air ducts to the ceiling grid and the floor you walk on — we handle the full envelope.</p>
          <Link to="/why-insulation" data-testid="services-why-link" className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#E5A93C] hover:text-white">
            New to insulation? Learn why it matters <ArrowUpRight size={14} />
          </Link>
        </Reveal>
      </div>
      <div className="mt-14 grid grid-cols-1 gap-4 md:auto-rows-[340px] md:grid-cols-12">
        {SERVICES.map((s, i) => <Card key={s.id} s={s} span={SPANS[i]} big={i === 0} />)}
      </div>
    </div>
  </section>
);
