import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal, Eyebrow } from "./Reveal";
import { VALUES, STATS, COMPANY } from "../data/content";

export const About = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <section id="about" ref={ref} data-testid="about-section" className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:py-36">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><Eyebrow>01 — Who we are</Eyebrow></Reveal>
          <div className="relative mt-8 h-[420px] overflow-hidden sm:h-[520px]" style={{ clipPath: "polygon(0 0, 88% 0, 100% 12%, 100% 100%, 0 100%)" }}>
            <motion.img src="/img/team.jpg" alt="Completed industrial facility" loading="lazy" decoding="async" style={{ y, scale: 1.2 }} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-6 left-6 font-mono text-xs uppercase tracking-[0.25em] text-zinc-200">Site → Survey → Seal</div>
          </div>
        </div>
        <div className="lg:col-span-7 lg:pl-10 lg:pt-16">
          <Reveal>
            <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl">
              One agent. <span className="text-[#FF5C00]">Six specialities.</span> Zero compromise on finish.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 flex items-center gap-4" data-testid="about-established">
              <span className="border border-[#FF5C00] px-3 py-1 font-mono text-xs uppercase tracking-[0.25em] text-[#FF5C00]">Est. {COMPANY.est}</span>
              <span className="h-px flex-1 bg-white/10" />
            </div>
            <p data-testid="about-history" className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {COMPANY.history}
            </p>
          </Reveal>
          <div className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal key={v.k} delay={0.05 * i}>
                <div data-testid={`value-${i}`} className="group h-full bg-[#08090B] p-6 transition-colors hover:bg-[#14171E]">
                  <div className="font-mono text-xs text-[#E5A93C]">0{i + 1}</div>
                  <div className="mt-3 font-display text-2xl font-bold uppercase">{v.k}</div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{v.v}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={0.05 * i}>
                <div data-testid={`stat-${i}`}>
                  <div className="font-display text-5xl font-black text-white">{s.value}</div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
