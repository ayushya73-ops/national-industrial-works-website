import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { Reveal } from "./Reveal";
import { BrochureGateDialog, isBrochureUnlocked, downloadBrochure } from "./BrochureGate";

export const BrochureCTA = () => {
  const [open, setOpen] = useState(false);
  const onDownload = () => {
    if (isBrochureUnlocked() && downloadBrochure()) return;
    setOpen(true);
  };
  return (
  <section data-testid="brochure-cta-section" className="relative overflow-hidden bg-[#FF5C00] text-black">
    <BrochureGateDialog open={open} onOpenChange={setOpen} />
    <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
      <Reveal>
        <div className="font-mono text-xs font-semibold uppercase tracking-[0.28em]">Company brochure</div>
        <h2 className="mt-6 font-display text-5xl font-black uppercase leading-[0.88] tracking-tight sm:text-7xl">Take us to your next meeting.</h2>
        <p className="mt-6 max-w-md text-base leading-relaxed text-black/80">A print-ready, four-page company profile — share it with your purchase team or save it as PDF.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/brochure" data-testid="open-brochure-button" className="inline-flex items-center gap-3 rounded-full bg-black px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white transition-transform hover:-translate-y-0.5">
            Open brochure <ArrowUpRight size={16} />
          </Link>
          <button onClick={onDownload} data-testid="download-brochure-button" className="inline-flex items-center gap-3 rounded-full border border-black px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:bg-black hover:text-white">
            Download PDF <Download size={16} />
          </button>
        </div>
      </Reveal>
      <div className="relative flex h-[340px] items-center justify-center [perspective:1400px] sm:h-[420px]">
        {[0, 1, 2].map((i) => (
          <motion.div key={i}
            initial={{ rotateY: -30, rotateZ: 0, x: 0 }}
            whileInView={{ rotateY: -18, rotateZ: (i - 1) * 7, x: (i - 1) * 70 }}
            whileHover={{ y: -12 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.1, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
            className="absolute h-[300px] w-[212px] overflow-hidden bg-[#08090B] shadow-2xl sm:h-[360px] sm:w-[254px]"
            style={{ zIndex: i === 1 ? 3 : 1 }}>
            <img src={["/img/epoxy.jpg", "/img/hero.jpg", "/img/hotcold.jpg"][i]} alt="" loading="lazy" decoding="async" className="h-3/5 w-full object-cover opacity-80" />
            <div className="p-4 text-white">
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#FF5C00]">NIW · 0{i + 1}</div>
              <div className="mt-2 font-display text-xl font-extrabold uppercase leading-none">{["Surfaces", "National Industrial Works", "Thermal"][i]}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
  );
};
