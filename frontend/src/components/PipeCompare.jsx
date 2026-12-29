import { useState } from "react";
import { motion } from "framer-motion";

const METERS = [
  { k: "Heat loss / gain", bare: 92, ins: 14 },
  { k: "Energy bill", bare: 85, ins: 30 },
  { k: "Surface temperature", bare: 90, ins: 20 },
  { k: "Condensation & rust risk", bare: 80, ins: 10 },
];

const Waves = ({ on }) => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => (
      <motion.path key={i} d={`M${70 + i * 55} 95 q 8 -14 0 -28 q -8 -14 0 -28`} stroke="#FF5C00" strokeWidth="3" fill="none" strokeLinecap="round"
        animate={on ? { opacity: [0, 1, 0], y: [0, -24, -40] } : { opacity: 0, y: 0 }}
        transition={{ duration: 2, repeat: on ? Infinity : 0, delay: i * 0.3 }} />
    ))}
  </g>
);

const Pipe = ({ insulated }) => (
  <svg viewBox="0 0 400 220" className="h-auto w-full" data-testid="compare-pipe-svg">
    {!insulated && <Waves on />}
    <motion.rect x="20" rx="0" width="360" fill="#9AA3AF"
      animate={{ y: insulated ? 90 : 110, height: insulated ? 90 : 50, opacity: insulated ? 1 : 0 }} transition={{ duration: 0.6 }} />
    <rect x="20" y="110" width="360" height="50" fill={insulated ? "#2A2F38" : "#FF5C00"} style={{ transition: "fill 0.6s" }} />
    <rect x="20" y="122" width="360" height="26" fill={insulated ? "#3A414C" : "#FF8A3D"} style={{ transition: "fill 0.6s" }} />
    {insulated && [60, 140, 220, 300].map((x) => <line key={x} x1={x} y1="90" x2={x} y2="180" stroke="#6B7280" strokeWidth="2" />)}
    {!insulated && [60, 160, 260, 340].map((x, i) => (
      <motion.circle key={x} cx={x} cy="168" r="4" fill="#00D2FF" animate={{ cy: [165, 210], opacity: [1, 0] }} transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.35 }} />
    ))}
    <text x="20" y="208" fill="#A3A9B5" fontFamily="JetBrains Mono" fontSize="11">{insulated ? "INSULATION + METAL CLADDING" : "BARE PIPE · HEAT ESCAPING · DRIPS"}</text>
  </svg>
);

export const PipeCompare = () => {
  const [ins, setIns] = useState(false);
  return (
    <div data-testid="pipe-compare" className="grid gap-10 border border-white/10 bg-[#14171E] p-6 sm:p-10 lg:grid-cols-2">
      <div>
        <div className="inline-flex rounded-full border border-white/15 p-1" role="tablist">
          {[["Without insulation", false], ["With insulation", true]].map(([l, v]) => (
            <button key={l} onClick={() => setIns(v)} data-testid={`compare-toggle-${v ? "with" : "without"}`}
              className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors sm:px-5 ${ins === v ? (v ? "bg-[#00D2FF] text-black" : "bg-[#FF5C00] text-black") : "text-zinc-300 hover:text-white"}`}>{l}</button>
          ))}
        </div>
        <div className="mt-8"><Pipe insulated={ins} /></div>
      </div>
      <div className="flex flex-col justify-center gap-6">
        {METERS.map((m) => {
          const v = ins ? m.ins : m.bare;
          return (
            <div key={m.k} data-testid={`meter-${m.k.split(" ")[0].toLowerCase()}`}>
              <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-300">
                <span>{m.k}</span><span className={ins ? "text-[#00D2FF]" : "text-[#FF5C00]"}>{v > 50 ? "High" : "Low"}</span>
              </div>
              <div className="mt-2 h-2 w-full bg-white/10">
                <motion.div className={`h-full ${ins ? "bg-[#00D2FF]" : "bg-[#FF5C00]"}`} animate={{ width: `${v}%` }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
              </div>
            </div>
          );
        })}
        <p className="text-xs text-zinc-400">Illustration only — actual savings depend on temperature, pipe size and running hours.</p>
      </div>
    </div>
  );
};
