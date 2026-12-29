import Marquee from "react-fast-marquee";
import { MARQUEE } from "../data/content";

export const EditorialMarquee = () => (
  <div data-testid="editorial-marquee" className="border-y border-white/10 bg-[#0F1115] py-6">
    <Marquee speed={28} autoFill gradient={false} pauseOnHover>
      {MARQUEE.map((m, i) => (
        <span key={m} className="mx-8 flex items-center gap-8 font-display text-4xl font-extrabold uppercase italic tracking-tight sm:text-6xl">
          <span className={i % 2 ? "text-outline" : "text-white"}>{m}</span>
          <span className={i % 2 ? "text-[#00D2FF]" : "text-[#FF5C00]"}>✦</span>
        </span>
      ))}
    </Marquee>
  </div>
);
