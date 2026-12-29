import { motion } from "framer-motion";
import { Reveal, Eyebrow } from "./Reveal";
import { CLIENTS } from "../data/content";

const Tile = ({ c, i }) => (
  <motion.div
    data-testid={`client-tile-${i}`}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
    className="group relative flex min-h-[170px] flex-col bg-[#F4F5F7] p-4 text-[#08090B] transition-colors duration-500 hover:bg-white sm:min-h-[200px] sm:p-6"
  >
    <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#FF5C00] transition-transform duration-500 group-hover:scale-x-100" />
    <div className="flex flex-1 items-center justify-center">
      {c.logo ? (
        <img src={`/img/clients/${c.logo}`} alt={c.name} loading="lazy"
          className="max-h-16 max-w-[85%] object-contain transition-transform duration-500 group-hover:scale-105 sm:max-h-20" />
      ) : (
        <span className="text-center font-display text-2xl font-black uppercase leading-none tracking-tight sm:text-3xl">{c.short}</span>
      )}
    </div>
    <div className="mt-3 border-t border-black/10 pt-3">
      <div className="text-[12px] font-semibold leading-tight text-zinc-800">{c.name}</div>
      {c.note && <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">{c.note}</div>}
    </div>
  </motion.div>
);

export const Clients = () => (
  <section id="clients" data-testid="clients-section" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:py-36">
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <Reveal>
        <Eyebrow>Trusted by</Eyebrow>
        <h2 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-7xl">
          Clients who <span className="text-[#FF5C00]">keep coming back.</span>
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="max-w-sm text-sm leading-relaxed text-zinc-400 sm:text-base">Pharma, chemical, energy and textile manufacturers trust National Industrial Works with their plants.</p>
      </Reveal>
    </div>
    <div className="mt-14 grid grid-cols-2 gap-px border border-white/10 bg-black/10 md:grid-cols-3 lg:grid-cols-6">
      {CLIENTS.map((c, i) => <Tile key={c.name} c={c} i={i} />)}
      <div data-testid="client-tile-more" className="flex min-h-[170px] flex-col justify-between bg-[#FF5C00] p-4 text-black sm:min-h-[200px] sm:p-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em]">{CLIENTS.length}+ clients</span>
        <span className="font-display text-3xl font-black uppercase leading-[0.95] sm:text-4xl">And many more</span>
      </div>
    </div>
  </section>
);
