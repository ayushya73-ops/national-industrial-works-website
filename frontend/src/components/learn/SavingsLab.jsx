import { useEffect, useMemo, useState } from "react";
import { animate } from "framer-motion";
import { Flame, Snowflake, RotateCcw, Droplets, Check } from "lucide-react";
import { ThermalViewer } from "./ThermalViewer";
import { SavingsStory } from "./SavingsStory";
import {
  SIZES, FUELS, COLD_MATERIALS, HOT_THICK, COLD_THICK, HOT_DEFAULT, COLD_DEFAULT,
  hotAnalysis, coldAnalysis, inrShort, num,
} from "../../lib/thermal";

const Count = ({ value, fmt }) => {
  const [v, setV] = useState(value);
  useEffect(() => {
    const c = animate(v, value, { duration: 0.8, ease: [0.22, 1, 0.36, 1], onUpdate: setV });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <>{fmt(v)}</>;
};

const lbl = "font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400";
const box = "mt-1.5 w-full border border-white/15 bg-[#08090B] px-3 py-2.5 text-sm text-white outline-none focus:border-[#FF5C00]";

const Num = ({ label, unit, value, onChange, min, max, step = 1, id }) => (
  <label className="block">
    <span className={lbl}>{label}</span>
    <div className="mt-1.5 flex items-center gap-3">
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))}
        className="h-1 flex-1 cursor-pointer accent-[#FF5C00]" data-testid={`calc-range-${id}`} />
      <div className="flex w-28 items-center border border-white/15 bg-[#08090B]">
        <input type="number" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value) || 0)}
          className="w-full bg-transparent px-2 py-1.5 text-right text-sm text-white outline-none" data-testid={`calc-input-${id}`} />
        <span className="pr-2 text-xs text-zinc-400">{unit}</span>
      </div>
    </div>
  </label>
);

const Sel = ({ label, value, onChange, options, id }) => (
  <label className="block">
    <span className={lbl}>{label}</span>
    <select value={value} onChange={(e) => onChange(e.target.value)} className={box} data-testid={`calc-select-${id}`}>
      {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
    </select>
  </label>
);

const Compare = ({ label, bare, ins, unit, testId }) => {
  const max = Math.max(bare, ins, 1);
  return (
    <div data-testid={testId}>
      <div className={lbl}>{label}</div>
      {[["Bare", bare, "bg-[#FF5C00]"], ["Insulated", ins, "bg-[#00D2FF]"]].map(([k, v, c]) => (
        <div key={k} className="mt-2 flex items-center gap-3">
          <span className="w-20 text-xs text-zinc-300">{k}</span>
          <div className="h-2.5 flex-1 bg-white/10"><div className={`h-full ${c} transition-[width] duration-700`} style={{ width: `${(v / max) * 100}%` }} /></div>
          <span className="w-24 text-right font-mono text-sm text-white">{num(v, v < 100 ? 1 : 0)} {unit}</span>
        </div>
      ))}
    </div>
  );
};

const Inputs = ({ mode, p, set }) => {
  const hot = mode === "hot";
  const fuel = FUELS.find((f) => f.id === p.fuel);
  return (
    <div className="grid gap-5" data-testid="calc-inputs">
      <div className="grid gap-5 sm:grid-cols-2">
        <Sel id="size" label="Pipe size" value={p.size} onChange={(v) => set({ size: v })} options={SIZES.map((s) => [s.id, s.label])} />
        <Sel id="thick" label="Insulation thickness" value={p.thickMm} onChange={(v) => set({ thickMm: Number(v) })}
          options={(hot ? HOT_THICK : COLD_THICK).map((t) => [t, `${t} mm`])} />
      </div>
      <Num id="tf" label={hot ? "Steam / fluid temperature" : "Chilled water temperature"} unit="°C" value={p.tf}
        onChange={(v) => set({ tf: v })} min={hot ? 60 : -10} max={hot ? 350 : 20} />
      <Num id="ta" label="Ambient air temperature" unit="°C" value={p.ta} onChange={(v) => set({ ta: v })} min={10} max={45} />
      {!hot && <Num id="rh" label="Relative humidity" unit="%" value={p.rh} onChange={(v) => set({ rh: v })} min={20} max={95} />}
      <Num id="length" label="Pipe length" unit="m" value={p.length} onChange={(v) => set({ length: v })} min={1} max={2000} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Num id="hours" label="Hours / day" unit="h" value={p.hours} onChange={(v) => set({ hours: Math.min(24, v) })} min={1} max={24} />
        <Num id="days" label="Days / year" unit="d" value={p.days} onChange={(v) => set({ days: Math.min(365, v) })} min={1} max={365} />
      </div>
      {hot ? (
        <div className="grid gap-5 sm:grid-cols-2">
          <Sel id="fuel" label="Boiler fuel" value={p.fuel} onChange={(v) => set({ fuel: v, price: FUELS.find((f) => f.id === v).price })}
            options={FUELS.map((f) => [f.id, f.label])} />
          <Num id="price" label={`Fuel price (₹ / ${fuel?.unit})`} unit="₹" value={p.price} onChange={(v) => set({ price: v })} min={1} max={200} step={0.5} />
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          <Sel id="material" label="Insulation material" value={p.material} onChange={(v) => set({ material: v })} options={COLD_MATERIALS.map((m) => [m.id, m.label])} />
          <Num id="price" label="Electricity (₹ / kWh)" unit="₹" value={p.price} onChange={(v) => set({ price: v })} min={1} max={20} step={0.5} />
        </div>
      )}
    </div>
  );
};

const Results = ({ mode, a, p }) => {
  const hot = mode === "hot";
  const save = a.bareYr.cost - a.insYr.cost;
  const pct = (1 - a.i.w / a.b.w) * 100;
  const unit = hot ? a.fuel.unit : "kWh";
  return (
    <div data-testid="calc-results">
      <div className="bg-[#FF5C00] p-6 text-black sm:p-8">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em]">Estimated saving every year</div>
        <div data-testid="calc-annual-saving" className="mt-2 font-display text-6xl font-black leading-none sm:text-7xl"><Count value={save} fmt={inrShort} /></div>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold">
          <span data-testid="calc-ten-year">10 years: {inrShort(save * 10)}</span>
          <span>{num(pct, 1)}% less {hot ? "heat loss" : "heat gain"}</span>
        </div>
      </div>
      <div className="grid gap-px bg-white/10 sm:grid-cols-3">
        {[
          ["Bare pipe cost / yr", inrShort(a.bareYr.cost)],
          ["Insulated cost / yr", inrShort(a.insYr.cost)],
          [hot ? `${a.fuel.label} saved / yr` : "Electricity saved / yr", `${num(a.bareYr.units - a.insYr.units)} ${unit}`],
        ].map(([k, v]) => (
          <div key={k} className="bg-[#14171E] p-5"><div className={lbl}>{k}</div><div className="mt-1 font-display text-2xl font-bold">{v}</div></div>
        ))}
      </div>
      <div className="mt-8 space-y-6">
        <Compare testId="calc-heat-per-m" label={hot ? "Heat loss per metre" : "Heat gain per metre (incl. condensation)"} bare={a.b.w} ins={a.i.w} unit="W/m" />
        <Compare testId="calc-surface" label="Outer surface temperature" bare={a.b.surface} ins={a.i.surface} unit="°C" />
      </div>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {hot ? (
          <Chip ok={a.i.surface < 55} text={a.i.surface < 55 ? `Insulated surface ${num(a.i.surface, 1)}°C — safe to touch` : `Surface ${num(a.i.surface, 1)}°C — choose thicker insulation`} />
        ) : (
          <Chip ok={!a.i.sweating} text={a.i.sweating ? "Still below dew point — choose thicker insulation" : `No sweating — surface stays above dew point ${num(a.dew, 1)}°C`} />
        )}
        {!hot && a.b.sweating && <Chip ok={false} icon text={`Bare pipe sweats: ${num(a.b.latent, 0)} W/m extra load from condensation`} />}
        <Chip ok text={`CO₂ avoided: ${num(a.bareYr.co2 - a.insYr.co2, 1)} tonnes / year`} />
        {hot && <Chip ok text={`${num(a.bareYr.heat - a.insYr.heat)} kWh of heat kept in the pipe / year`} />}
      </div>
      <p className="mt-6 text-xs leading-relaxed text-zinc-400">
        Estimate for {p.length} m running {p.hours} h × {p.days} days. Actual savings depend on site conditions, workmanship and fuel/power tariffs. Ask us for a free site survey.
      </p>
    </div>
  );
};

const Chip = ({ ok, text, icon }) => (
  <div className={`flex items-start gap-3 border px-4 py-3 text-sm ${ok ? "border-[#00D2FF]/30 bg-[#00D2FF]/5 text-zinc-200" : "border-[#FF5C00]/40 bg-[#FF5C00]/10 text-zinc-100"}`}>
    {icon ? <Droplets size={16} className="mt-0.5 shrink-0 text-[#FF5C00]" /> : <Check size={16} className={`mt-0.5 shrink-0 ${ok ? "text-[#00D2FF]" : "text-[#FF5C00]"}`} />}
    {text}
  </div>
);

const PRESETS = [
  { id: "pharma", mode: "hot", title: "Pharma steam header", tag: "Steam · 170°C", p: { ...HOT_DEFAULT } },
  { id: "textile", mode: "hot", title: "Textile process steam", tag: "Steam · 180°C", p: { ...HOT_DEFAULT, size: "80", tf: 180, length: 250, fuel: "biomass", price: 7 } },
  { id: "chemical", mode: "hot", title: "Chemical thermic fluid", tag: "Hot oil · 260°C", p: { ...HOT_DEFAULT, size: "100", tf: 260, length: 40, thickMm: 75, fuel: "png", price: 50 } },
  { id: "dairy", mode: "cold", title: "Dairy chilled water", tag: "Chilled · 6°C", p: { ...COLD_DEFAULT, tf: 6, length: 150, rh: 70, price: 9 } },
  { id: "office", mode: "cold", title: "Office AC chilled line", tag: "Chilled · 7°C", p: { ...COLD_DEFAULT, size: "150", length: 120, hours: 12, days: 300 } },
];

const Presets = ({ active, pick }) => (
  <div data-testid="lab-presets">
    <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">Pick a live example close to your plant</div>
    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
      {PRESETS.map((x) => {
        const on = active === x.id;
        const Icon = x.mode === "hot" ? Flame : Snowflake;
        return (
          <button key={x.id} onClick={() => pick(x)} data-testid={`preset-${x.id}`}
            className={`group border p-4 text-left transition-colors ${on ? (x.mode === "hot" ? "border-[#FF5C00] bg-[#FF5C00]/15" : "border-[#00D2FF] bg-[#00D2FF]/10") : "border-white/10 bg-[#14171E] hover:border-white/30"}`}>
            <Icon size={16} className={x.mode === "hot" ? "text-[#FF5C00]" : "text-[#00D2FF]"} />
            <div className="mt-3 font-display text-lg font-bold uppercase leading-tight text-white">{x.title}</div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">{x.tag}</div>
          </button>
        );
      })}
    </div>
  </div>
);

export const SavingsLab = () => {
  const [mode, setMode] = useState("hot");
  const [hotP, setHotP] = useState(HOT_DEFAULT);
  const [coldP, setColdP] = useState(COLD_DEFAULT);
  const [preset, setPreset] = useState("pharma");
  const hot = mode === "hot";
  const p = hot ? hotP : coldP;
  const set = (patch) => { setPreset(null); return hot ? setHotP({ ...hotP, ...patch }) : setColdP({ ...coldP, ...patch }); };
  const pick = (x) => { setPreset(x.id); setMode(x.mode); return x.mode === "hot" ? setHotP(x.p) : setColdP(x.p); };
  const odMm = SIZES.find((s) => s.id === p.size)?.od ?? 60.3;
  const a = useMemo(() => (hot ? hotAnalysis({ ...p, odMm }) : coldAnalysis({ ...p, odMm })), [hot, p, odMm]);
  const size = SIZES.find((s) => s.id === p.size)?.label;

  return (
    <div data-testid="savings-lab">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-full border border-white/15 p-1">
          {[["hot", "Hot insulation", "· steam line", Flame], ["cold", "Cold insulation", "· chilled water", Snowflake]].map(([m, l, extra, Icon]) => (
            <button key={m} onClick={() => { setMode(m); setPreset(null); }} data-testid={`lab-tab-${m}`}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors sm:px-5 ${mode === m ? (m === "hot" ? "bg-[#FF5C00] text-black" : "bg-[#00D2FF] text-black") : "text-zinc-300 hover:text-white"}`}>
              <Icon size={14} /> {l}<span className="hidden sm:inline">{extra}</span>
            </button>
          ))}
        </div>
        <button onClick={() => pick(PRESETS.find((x) => x.mode === mode))} data-testid="lab-reset"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 hover:text-white">
          <RotateCcw size={13} /> Load live example
        </button>
      </div>

      <div className="mt-6"><Presets active={preset} pick={pick} /></div>

      <div className="mt-5 border-l-2 border-[#E5A93C] bg-[#14171E] px-5 py-4 text-sm leading-relaxed text-zinc-200" data-testid="lab-example-text">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A93C]">Live example · </span>
        {hot
          ? `${p.length} m of ${size} steam line at ${p.tf}°C in a ${p.ta}°C plant, running ${p.hours} h × ${p.days} days, boiler fired by ${a.fuel.label.toLowerCase()} at ₹${p.price}/${a.fuel.unit}, insulated with ${p.thickMm} mm mineral wool + aluminium cladding.`
          : `${p.length} m of ${size} chilled water line at ${p.tf}°C in ${p.ta}°C, ${p.rh}% humid air, running ${p.hours} h × ${p.days} days, power at ₹${p.price}/kWh, insulated with ${p.thickMm} mm ${a.mat.label.toLowerCase()}.`}
      </div>

      <div className="mt-6">
        <ThermalViewer mode={mode} ta={p.ta} tf={p.tf} insSurface={a.i.surface} bareSweat={a.b.sweating} thickMm={p.thickMm} odMm={odMm} />
      </div>

      <div className="mt-8"><SavingsStory mode={mode} a={a} p={p} resetKey={`${mode}-${preset}`} /></div>

      <div className="mt-14 font-display text-3xl font-extrabold uppercase tracking-tight">Fine-tune it for your plant</div>
      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5"><Inputs mode={mode} p={p} set={set} /></div>
        <div className="lg:col-span-7"><Results mode={mode} a={a} p={p} /></div>
      </div>
    </div>
  );
};
