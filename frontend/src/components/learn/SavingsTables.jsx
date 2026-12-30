import { SIZES, HOT_DEFAULT, COLD_DEFAULT, hotAnalysis, coldAnalysis, inrShort, num } from "../../lib/thermal";

const ROWS = ["25", "50", "80", "100", "150", "200"];

const Table = ({ title, note, rows, testId }) => (
  <div data-testid={testId} className="overflow-x-auto border border-white/10">
    <div className="bg-[#14171E] px-5 py-4">
      <div className="font-display text-2xl font-bold uppercase">{title}</div>
      <div className="mt-1 text-xs text-zinc-400">{note}</div>
    </div>
    <table className="w-full min-w-[560px] text-left text-sm">
      <thead className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-400">
        <tr className="border-b border-white/10">
          {["Pipe size", "Bare W/m", "Insulated W/m", "Reduction", "Saving / metre / yr"].map((h) => <th key={h} className="px-5 py-3 font-medium">{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.size} className="border-b border-white/5 transition-colors hover:bg-white/[0.03]">
            <td className="px-5 py-3 font-semibold text-white">{r.size}</td>
            <td className="px-5 py-3 text-[#FF8A3D]">{num(r.bare)}</td>
            <td className="px-5 py-3 text-[#00D2FF]">{num(r.ins, 1)}</td>
            <td className="px-5 py-3 text-zinc-200">{num(r.pct, 1)}%</td>
            <td className="px-5 py-3 font-display text-lg font-bold text-white">{inrShort(r.save)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const build = (fn, base) => ROWS.map((id) => {
  const s = SIZES.find((x) => x.id === id);
  const a = fn({ ...base, size: id, odMm: s.od, length: 1 });
  return { size: s.label, bare: a.b.w, ins: a.i.w, pct: (1 - a.i.w / a.b.w) * 100, save: a.bareYr.cost - a.insYr.cost };
});

export const SavingsTables = () => (
  <div className="grid gap-6 lg:grid-cols-2">
    <Table testId="table-hot" title="Hot insulation analysis"
      note={`Steam ${HOT_DEFAULT.tf}°C, ambient ${HOT_DEFAULT.ta}°C, ${HOT_DEFAULT.thickMm} mm mineral wool, ${HOT_DEFAULT.hours * HOT_DEFAULT.days} h/yr, coal ₹${HOT_DEFAULT.price}/kg, boiler 80%`}
      rows={build(hotAnalysis, HOT_DEFAULT)} />
    <Table testId="table-cold" title="Cold insulation analysis"
      note={`Chilled water ${COLD_DEFAULT.tf}°C, ambient ${COLD_DEFAULT.ta}°C / ${COLD_DEFAULT.rh}% RH, ${COLD_DEFAULT.thickMm} mm nitrile, ${COLD_DEFAULT.hours * COLD_DEFAULT.days} h/yr, ₹${COLD_DEFAULT.price}/kWh, chiller COP 3.2`}
      rows={build(coldAnalysis, COLD_DEFAULT)} />
  </div>
);

export const METHOD = [
  "Bare pipe: natural convection + radiation from the pipe surface (emissivity 0.9 for painted / oxidised steel).",
  "Cold bare pipe: when the surface is below the dew point, moisture condenses on it — this latent heat is added to the chiller load.",
  "Insulated pipe: heat flow through the insulation layer plus the outer surface film (aluminium cladding).",
  "Mineral wool conductivity rises with temperature (≈0.04–0.06 W/m·K); nitrile ≈0.036 and PUF ≈0.028 W/m·K.",
  "Hot cost = heat lost ÷ boiler efficiency (80%) ÷ fuel calorific value × fuel price.",
  "Cold cost = heat gained ÷ chiller COP (3.2) × electricity tariff. CO₂ uses typical fuel and Indian grid emission factors.",
];
