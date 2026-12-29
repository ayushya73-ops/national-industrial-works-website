import { Reveal, Eyebrow } from "./Reveal";
import { INDUSTRIES } from "../data/content";

export const Industries = () => (
  <section id="industries" data-testid="industries-section" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:py-36">
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <Reveal>
          <Eyebrow color="text-[#00D2FF]">03 — Industries</Eyebrow>
          <h2 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-6xl">Built for the places that <span className="text-[#00D2FF]">never stop.</span></h2>
        </Reveal>
      </div>
      <div className="lg:col-span-8">
        {INDUSTRIES.map((ind, i) => (
          <Reveal key={ind.name} delay={0.04 * i}>
            <div data-testid={`industry-row-${i}`}
              className="group relative flex flex-col justify-between gap-2 overflow-hidden border-b border-white/10 py-7 sm:flex-row sm:items-center">
              <span className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-[#FF5C00]/15 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              <div className="relative flex items-baseline gap-6">
                <span className="font-mono text-xs text-zinc-500">0{i + 1}</span>
                <span className="font-display text-3xl font-bold uppercase tracking-tight transition-transform duration-500 group-hover:translate-x-3 sm:text-4xl">{ind.name}</span>
              </div>
              <span className="relative pl-10 font-mono text-xs uppercase tracking-[0.18em] text-zinc-400 sm:pl-0">{ind.note}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
