import { motion } from "framer-motion";
import { Eyebrow, Reveal } from "./Reveal";
import { PROCESS } from "../data/content";

export const Process = () => (
  <section id="process" data-testid="process-section" className="grid-lines relative border-y border-white/10 bg-[#0F1115] py-24 lg:py-32">
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
      <Reveal>
        <Eyebrow color="text-[#E5A93C]">04 — How we work</Eyebrow>
        <h2 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-6xl">Four steps. No surprises.</h2>
      </Reveal>
      <div className="relative mt-16 grid gap-6 md:grid-cols-4">
        <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="heat-gradient absolute left-0 right-0 top-6 hidden h-px origin-left md:block" />
        {PROCESS.map((p, i) => (
          <Reveal key={p.no} delay={0.12 * i}>
            <div data-testid={`process-step-${p.no}`} className="relative">
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#08090B] font-mono text-sm text-[#FF5C00]">{p.no}</div>
              <h3 className="mt-6 font-display text-3xl font-bold uppercase">{p.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{p.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
