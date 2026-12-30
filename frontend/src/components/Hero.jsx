import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { scrollToId } from "./Reveal";

const LINES = [
  { t: "We tame", cls: "text-white" },
  { t: "heat, cold", cls: "text-[#FF5C00]" },
  { t: "& noise.", cls: "text-outline" },
];
const EASE = [0.76, 0, 0.24, 1];

const TempDial = () => {
  const [hot, setHot] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setHot((h) => !h), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <div data-testid="hero-temp-dial" className="flex items-center gap-3 rounded-full border border-white/15 bg-black/60 px-4 py-2 backdrop-blur-md">
      <span className={`h-2.5 w-2.5 rounded-full transition-colors duration-700 ${hot ? "bg-[#FF5C00] shadow-[0_0_14px_#FF5C00]" : "bg-[#00D2FF] shadow-[0_0_14px_#00D2FF]"}`} />
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-200">
        {hot ? "Hot line · held in" : "Cold line · sealed"}
      </span>
    </div>
  );
};

const HeroImage = () => {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };
  return (
    <div ref={ref} className="relative [perspective:1200px]" onMouseMove={onMove} onMouseLeave={reset}>
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="relative [transform-style:preserve-3d]">
        <div className="relative h-[460px] overflow-hidden sm:h-[560px] lg:h-[640px]" style={{ clipPath: "polygon(0 0, 100% 0, 100% 88%, 86% 100%, 0 100%)" }}>
        <motion.div
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.4, delay: 0.5, ease: EASE }}
          className="absolute inset-0"
        >
          <motion.img
            src="/img/hero.jpg" alt="Insulated industrial pipelines" fetchpriority="high" decoding="async"
            style={{ y: imgY, scale: 1.18 }}
            className="absolute inset-0 h-full w-full object-cover"
            data-testid="hero-image"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,transparent_20%,rgba(8,9,11,0.85)_85%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-transparent to-transparent" />
        </motion.div>
        </div>
        <div className="absolute -left-4 top-8 sm:-left-10" style={{ transform: "translateZ(60px)" }}><TempDial /></div>
        <div className="absolute bottom-8 right-4 border border-white/15 bg-black/70 p-4 backdrop-blur-md sm:right-8" style={{ transform: "translateZ(80px)" }}>
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-400">Range we work in</div>
          <div className="mt-1 font-display text-3xl font-extrabold">
            <span className="text-[#00D2FF]">Sub-zero</span> <span className="text-zinc-500">→</span> <span className="text-[#FF5C00]">High heat</span>
          </div>
          <div className="heat-gradient mt-3 h-1 w-full" />
        </div>
      </motion.div>
    </div>
  );
};

export const Hero = () => (
  <section id="top" data-testid="hero-section" className="grain grid-lines relative overflow-hidden pt-28 sm:pt-32">
    <div className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-[#FF5C00]/10 blur-[120px]" />
    <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#00D2FF]/10 blur-[120px]" />
    <div className="relative mx-auto grid max-w-[1400px] gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-28">
      <div className="lg:col-span-7 lg:pt-10">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-400">
          <span className="text-[#FF5C00]">●</span> Insulation & Industrial Finishing Agents · Since 1996
        </motion.div>
        <h1 data-testid="hero-headline" className="mt-8 font-display text-[17vw] font-black uppercase leading-[0.86] tracking-tight sm:text-[7rem] lg:text-[8.6rem]">
          {LINES.map((l, i) => (
            <span key={l.t} className="block overflow-hidden pb-1">
              <motion.span className={`block ${l.cls}`} initial={{ y: "110%" }} animate={{ y: "0%" }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.14, ease: EASE }}>{l.t}</motion.span>
            </span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-8 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          National Industrial Works delivers hot & cold insulation, sound insulation, ducting & duct insulation, false ceiling, false flooring and epoxy coating — one dependable team from site survey to handover.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-10 flex flex-wrap gap-4">
          <button onClick={() => scrollToId("contact")} data-testid="hero-quote-btn"
            className="group inline-flex items-center gap-3 rounded-full bg-[#FF5C00] px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black transition-transform hover:-translate-y-0.5">
            Get a free quote <ArrowDownRight size={16} className="transition-transform group-hover:rotate-[-45deg]" />
          </button>
          <Link to="/brochure" data-testid="hero-brochure-btn"
            className="inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-white hover:bg-white hover:text-black">
            View brochure <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </div>
      <div className="lg:col-span-5"><HeroImage /></div>
    </div>
  </section>
);
