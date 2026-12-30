import { useEffect, useState } from "react";
import { ArrowRight, Flame, Snowflake, TreePine, CalendarDays, Coins } from "lucide-react";
import { inr, inrShort, num } from "../../lib/thermal";

const useLeak = (perSec, resetKey) => {
  const [v, setV] = useState(0);
  useEffect(() => {
    const t0 = Date.now();
    setV(0);
    const id = setInterval(() => setV(((Date.now() - t0) / 1000) * perSec), 100);
    return () => clearInterval(id);
  }, [perSec, resetKey]);
  return v;
};

export const MoneyLeak = ({ a, p, resetKey }) => {
  const secs = p.hours * p.days * 3600;
  const bare = useLeak(a.bareYr.cost / secs, resetKey);
  const ins = useLeak(a.insYr.cost / secs, resetKey);
  return (
    <div data-testid="money-leak" className="flex flex-col justify-between gap-4 border border-[#FF5C00]/40 bg-[#FF5C00]/10 p-5 sm:flex-row sm:items-center sm:p-6">
      <div>
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF8A3D]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF5C00]" /> Live money meter
        </div>
        <p className="mt-2 text-sm text-zinc-200">Since you opened this example, the bare pipe has wasted</p>
      </div>
      <div className="flex items-end gap-6">
        <div>
          <div data-testid="money-leak-bare" className="font-display text-5xl font-black tabular-nums text-[#FF5C00]">₹{num(bare, 2)}</div>
          <div className="text-xs text-zinc-400">bare pipe</div>
        </div>
        <div>
          <div className="font-display text-3xl font-black tabular-nums text-[#00D2FF]">₹{num(ins, 2)}</div>
          <div className="text-xs text-zinc-400">with insulation</div>
        </div>
      </div>
    </div>
  );
};

const Step = ({ n, label, value, sub, cls, testId }) => (
  <div data-testid={testId} className={`relative flex flex-col justify-between p-6 ${cls}`}>
    <div className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-80">{n} · {label}</div>
    <div className="mt-4 font-display text-4xl font-black leading-none sm:text-5xl">{value}</div>
    <div className="mt-2 text-xs opacity-80">{sub}</div>
  </div>
);

const words = (mode, a, p) => {
  const pct = num((1 - a.i.w / a.b.w) * 100, 0);
  const kw = num((a.b.w * p.length) / 1000, 1);
  const heaters = num((a.b.w * p.length) / 2000, 0);
  if (mode === "hot") {
    return `Think of a bare steam pipe as a giant room heater you never asked for. This ${p.length} m line throws away heat non-stop, about ${kw} kW, as much as ${heaters} room heaters (2 kW each) left switched on all day. Your boiler burns extra ${a.fuel.label.toLowerCase()} just to replace it. Wrap it in ${p.thickMm} mm of insulation and ${pct}% of that heat stays inside the pipe, where it belongs.`;
  }
  return `A bare chilled-water pipe works like a sponge for heat: it soaks up warmth from the air (about ${kw} kW, the output of ${heaters} room heaters) and sweats water on the floor. Your chiller has to run harder to cool it all again. ${p.thickMm} mm of insulation blocks ${pct}% of that heat and keeps the pipe dry, so there's no dripping, rust or mould.`;
};

export const SavingsStory = ({ mode, a, p, resetKey }) => {
  const hot = mode === "hot";
  const save = a.bareYr.cost - a.insYr.cost;
  const unitsSaved = a.bareYr.units - a.insYr.units;
  const trees = ((a.bareYr.co2 - a.insYr.co2) * 1000) / 21;
  const eq = hot
    ? a.fuel.unit === "kg"
      ? `${num(unitsSaved / p.days / 50, 0)} bags (50 kg) of ${a.fuel.label.toLowerCase()} saved every working day`
      : `${num(unitsSaved / p.days, 0)} ${a.fuel.unit} of ${a.fuel.label.toLowerCase()} saved every working day`
    : `Same as switching off ${num(unitsSaved / 3600, 0)} 1.5-ton ACs running 8 h a day, all year`;
  return (
    <div data-testid="savings-story" className="space-y-5">
      <div className="grid gap-px bg-white/10 md:grid-cols-[1fr_auto_1fr_auto_1.3fr]">
        <Step testId="story-bare" n="01" label="Without insulation you pay" value={inrShort(a.bareYr.cost)} sub="every year, for energy that simply leaks away" cls="bg-[#14171E] text-white" />
        <div className="hidden items-center bg-[#14171E] px-2 text-zinc-500 md:flex"><ArrowRight size={18} /></div>
        <Step testId="story-ins" n="02" label="With NIW insulation you pay" value={inrShort(a.insYr.cost)} sub="the small loss that remains" cls="bg-[#14171E] text-[#7FE6FF]" />
        <div className="hidden items-center bg-[#14171E] px-2 text-zinc-500 md:flex"><ArrowRight size={18} /></div>
        <Step testId="story-save" n="03" label="You keep" value={inrShort(save)} sub={`every year · ${inrShort(save * 10)} in 10 years`} cls="bg-[#FF5C00] text-black" />
      </div>

      <MoneyLeak a={a} p={p} resetKey={resetKey} />

      <div className="border border-white/10 bg-[#0B0D11] p-6 sm:p-8">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E5A93C]">
          {hot ? <Flame size={14} /> : <Snowflake size={14} />} In simple words
        </div>
        <p data-testid="story-words" className="mt-3 max-w-4xl text-base leading-relaxed text-zinc-200 sm:text-lg">{words(mode, a, p)}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            [CalendarDays, `${inr(save / p.days)} saved every working day`, `about ${inrShort(save / 12)} a month`],
            [Coins, eq, "approximate everyday equivalent"],
            [TreePine, `CO₂ cut equal to ${num(trees, 0)} trees`, "based on ~21 kg CO₂ absorbed per tree a year"],
          ].map(([Icon, t, s]) => (
            <div key={t} className="flex gap-3 border border-white/10 p-4">
              <Icon size={18} className="mt-0.5 shrink-0 text-[#FF5C00]" />
              <div><div className="text-sm font-semibold text-white">{t}</div><div className="mt-0.5 text-xs text-zinc-400">{s}</div></div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-300">Want to know your plant's exact figure? We measure it for free.</p>
          <a href="/#contact" data-testid="story-cta"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#FF5C00] px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black transition-transform hover:-translate-y-0.5">
            Book free site survey <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
};
