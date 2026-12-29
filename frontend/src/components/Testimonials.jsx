import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { TESTIMONIALS } from "../data/content";

const SPANS = ["md:col-span-7 md:row-span-2", "md:col-span-5", "md:col-span-5", "md:col-span-4", "md:col-span-4", "md:col-span-4"];

const Card = ({ t, i }) => {
  const big = i === 0;
  return (
    <motion.figure
      data-testid={`testimonial-${i}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className={`group relative flex flex-col justify-between overflow-hidden border border-white/10 p-6 sm:p-8 ${big ? "bg-[#FF5C00] text-black" : "bg-[#14171E]"} ${SPANS[i]}`}
    >
      <div>
        <Quote size={big ? 44 : 28} className={big ? "text-black" : "text-[#FF5C00]"} />
        <blockquote className={`mt-5 font-display font-bold uppercase leading-[1.05] tracking-tight ${big ? "text-3xl sm:text-5xl" : "text-xl sm:text-2xl"}`}>
          “{t.q}”
        </blockquote>
      </div>
      <figcaption className={`mt-8 flex items-end justify-between gap-4 border-t pt-4 ${big ? "border-black/20" : "border-white/10"}`}>
        <div>
          <div className={`text-sm font-semibold ${big ? "text-black" : "text-white"}`}>{t.who}</div>
          <div className={`text-xs ${big ? "text-black/70" : "text-zinc-400"}`}>{t.org}</div>
        </div>
        <span className={`shrink-0 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] ${big ? "border-black/30" : "border-white/15 text-zinc-300"}`}>{t.svc}</span>
      </figcaption>
    </motion.figure>
  );
};

export const Testimonials = () => (
  <section id="testimonials" data-testid="testimonials-section" className="relative bg-[#0F1115] py-24 lg:py-36">
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
      <Reveal>
        <Eyebrow>What clients say</Eyebrow>
        <h2 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-7xl">
          Word from <span className="text-outline">the plant floor.</span>
        </h2>
      </Reveal>
      <div className="mt-14 grid grid-cols-1 gap-4 md:auto-rows-[minmax(260px,auto)] md:grid-cols-12">
        {TESTIMONIALS.map((t, i) => <Card key={t.q} t={t} i={i} />)}
      </div>
    </div>
  </section>
);
