import { motion } from "framer-motion";
import { Reveal, Eyebrow } from "./Reveal";
import { CLIENTS } from "../data/content";

const Tile = ({ name, i }) => (
  <motion.div
    data-testid={`client-tile-${i}`}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
    className="group relative flex min-h-[130px] flex-col justify-between overflow-hidden bg-[#08090B] p-5 transition-colors duration-500 hover:bg-[#14171E] sm:min-h-[160px] sm:p-7"
  >
    <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#FF5C00] transition-transform duration-500 group-hover:scale-x-100" />
    <span className="font-mono text-[11px] text-zinc-500 transition-colors group-hover:text-[#FF5C00]">{String(i + 1).padStart(2, "0")}</span>
    <span className="font-display text-xl font-bold uppercase leading-[1.05] tracking-tight text-zinc-200 transition-colors group-hover:text-white sm:text-3xl">{name}</span>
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
        <p className="max-w-sm text-sm leading-relaxed text-zinc-400 sm:text-base">Pharma, chemical and textile manufacturers trust National Industrial Works with their plants.</p>
      </Reveal>
    </div>
    <div className="mt-14 grid grid-cols-2 gap-px border border-white/10 bg-white/10 md:grid-cols-4">
      {CLIENTS.map((c, i) => <Tile key={c} name={c} i={i} />)}
      <div data-testid="client-tile-more" className="flex min-h-[130px] flex-col justify-between bg-[#FF5C00] p-5 text-black sm:min-h-[160px] sm:p-7">
        <span className="font-mono text-[11px]">+</span>
        <span className="font-display text-xl font-black uppercase leading-[1.05] sm:text-3xl">And many more</span>
      </div>
    </div>
  </section>
);
