import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Flame, Snowflake, ShieldCheck, Ruler, Layers } from "lucide-react";
import { IS_NB, HOT_TEMPS, COLD_TEMPS, HOT_DESIGN, COLD_DESIGN, hotPick, coldPick, hotMaterial, coldMaterial } from "../../lib/thickness";
import { num } from "../../lib/thermal";

const shade = (hot, t, max) => {
  const x = Math.min(1, t / max);
  return hot ? `rgba(255,92,0,${0.12 + x * 0.78})` : `rgba(0,210,255,${0.1 + x * 0.7})`;
};

const Detail = ({ hot, row, tf, r }) => (
  <motion.div key={`${row.nb}-${tf}-${hot}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
    data-testid="thickness-detail" className="flex h-full flex-col border border-white/10 bg-[#14171E] p-6 sm:p-8">
    <div className={`font-mono text-[11px] uppercase tracking-[0.2em] ${hot ? "text-[#FF5C00]" : "text-[#00D2FF]"}`}>Our recommendation</div>
    <div className="mt-3 font-display text-2xl font-bold uppercase text-white">{row.nb} NB ({row.inch}) at {tf}°C</div>
    <div className="mt-6 flex items-end gap-3">
      <span data-testid="thickness-detail-mm" className={`font-display text-8xl font-black leading-[0.8] ${hot ? "text-[#FF5C00]" : "text-[#00D2FF]"}`}>{r.t}</span>
      <span className="pb-1 font-display text-3xl font-bold uppercase text-white">mm{r.multi ? "+" : ""}</span>
    </div>
    <div className="mt-6 space-y-3 text-sm text-zinc-300">
      <div className="flex gap-3"><Layers size={16} className="mt-0.5 shrink-0 text-zinc-400" />{hot ? hotMaterial(tf) : coldMaterial(tf)}, finished with {hot ? "0.6 mm aluminium cladding" : "aluminium / GI cladding"}.</div>
      <div className="flex gap-3"><Ruler size={16} className="mt-0.5 shrink-0 text-zinc-400" />Pipe OD {row.od} mm as per {row.std}.</div>
      <div className="flex gap-3"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-zinc-400" />
        {hot
          ? `Outer surface ≈ ${num(r.i.surface, 1)}°C, safe to touch. Heat loss falls from ${num(r.b.w)} to ${num(r.i.w, 1)} W/m (${num((1 - r.i.w / r.b.w) * 100, 0)}% less).`
          : `Outer surface ≈ ${num(r.i.surface, 1)}°C, above the ${num(r.dew, 1)}°C dew point, so there's no sweating. Heat gain falls from ${num(r.b.w)} to ${num(r.i.w, 1)} W/m.`}
      </div>
    </div>
    <a href="/#contact" data-testid="thickness-detail-cta"
      className={`mt-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black transition-transform hover:-translate-y-0.5 ${hot ? "bg-[#FF5C00]" : "bg-[#00D2FF]"}`}
      style={{ marginTop: 28 }}>
      Get a quote for this size
    </a>
  </motion.div>
);

export const ThicknessGuide = () => {
  const [mode, setMode] = useState("hot");
  const hot = mode === "hot";
  const temps = hot ? HOT_TEMPS : COLD_TEMPS;
  const [sel, setSel] = useState({ hot: [4, 2], cold: [6, 2] });
  const [ri, ci] = sel[mode];
  const grid = useMemo(() => IS_NB.map((row) => temps.map((tf) => (hot ? hotPick(row.od, tf) : coldPick(row.od, tf)))), [hot, temps]);
  const max = hot ? 150 : 75;
  const pick = (r, c) => setSel({ ...sel, [mode]: [r, c] });

  return (
    <div data-testid="thickness-guide">
      <div className="inline-flex rounded-full border border-white/15 p-1">
        {[["hot", "Hot insulation", Flame], ["cold", "Cold insulation", Snowflake]].map(([m, l, Icon]) => (
          <button key={m} onClick={() => setMode(m)} data-testid={`guide-tab-${m}`}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors ${mode === m ? (m === "hot" ? "bg-[#FF5C00] text-black" : "bg-[#00D2FF] text-black") : "text-zinc-300 hover:text-white"}`}>
            <Icon size={14} /> {l}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="overflow-x-auto border border-white/10 bg-[#0B0D11] lg:col-span-8" data-testid={`thickness-table-${mode}`}>
          <table className="w-full min-w-[620px] border-collapse text-center">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 bg-[#0B0D11] px-4 py-4 text-left font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-zinc-400">Pipe NB</th>
                {temps.map((tf, c) => (
                  <th key={tf} className={`px-2 py-4 font-display text-lg font-bold transition-colors ${c === ci ? (hot ? "text-[#FF5C00]" : "text-[#00D2FF]") : "text-zinc-200"}`}>
                    {hot ? "≤" : ""}{tf}°C
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {IS_NB.map((row, r) => (
                <tr key={row.nb}>
                  <td className={`sticky left-0 z-10 bg-[#0B0D11] px-4 py-1.5 text-left transition-colors ${r === ri ? "text-white" : "text-zinc-300"}`}>
                    <span className="font-display text-lg font-bold">{row.nb}</span>
                    <span className="ml-2 font-mono text-[10px] text-zinc-500">{row.inch}</span>
                  </td>
                  {grid[r].map((cell, c) => {
                    const on = r === ri && c === ci;
                    const cross = r === ri || c === ci;
                    return (
                      <td key={c} className="p-0.5">
                        <button onClick={() => pick(r, c)} onMouseEnter={() => pick(r, c)} data-testid={`thickness-cell-${row.nb}-${temps[c]}`}
                          className={`relative h-11 w-full font-display text-lg font-bold transition-[transform,box-shadow] duration-200 ${on ? "z-10 scale-110 text-black shadow-[0_0_0_2px_#fff]" : cross ? "text-white" : "text-white/85"}`}
                          style={{ background: on ? (hot ? "#FF5C00" : "#00D2FF") : shade(hot, cell.t, max), opacity: cross || on ? 1 : 0.82 }}>
                          {cell.t}{cell.multi ? "+" : ""}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-400">
            <span>Thickness in mm · tap any cell<span className="sm:hidden"> · swipe sideways →</span></span>
            <span className="flex items-center gap-2">thin
              <span className="h-2 w-24" style={{ background: `linear-gradient(90deg, ${shade(hot, 0, 1)}, ${shade(hot, 1, 1)})` }} /> thick
            </span>
          </div>
        </div>
        <div className="lg:col-span-4">
          <Detail hot={hot} row={IS_NB[ri]} tf={temps[ci]} r={grid[ri][ci]} />
        </div>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-zinc-400" data-testid="thickness-basis">
        Pipe sizes and outside diameters follow IS 1239 (up to 150 NB) and IS 3589 (200 NB and above).{" "}
        {hot
          ? `Hot thickness is the smallest standard pipe-section size that keeps the outer cladding at or below ${HOT_DESIGN.maxSurface}°C in ${HOT_DESIGN.ta}°C still air, which gives safe touch and low heat loss.`
          : `Cold thickness is the smallest standard size that keeps the outer surface above the dew point in ${COLD_DESIGN.ta}°C air at ${COLD_DESIGN.rh}% humidity (a humid Indian summer), so the pipe does not sweat.`}{" "}
        "+" means a multi-layer system. These are NIW guideline values; the final thickness is confirmed after a site survey.
      </p>
    </div>
  );
};
