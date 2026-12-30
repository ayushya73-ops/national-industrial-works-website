const SIGMA = 5.67e-8;
const K = (c) => c + 273.15;

export const SIZES = [
  { id: "25", label: '25 NB (1")', od: 33.4 },
  { id: "50", label: '50 NB (2")', od: 60.3 },
  { id: "80", label: '80 NB (3")', od: 88.9 },
  { id: "100", label: '100 NB (4")', od: 114.3 },
  { id: "150", label: '150 NB (6")', od: 168.3 },
  { id: "200", label: '200 NB (8")', od: 219.1 },
];

export const FUELS = [
  { id: "coal", label: "Coal", unit: "kg", price: 9, cv: 4.1, ef: 0.34 },
  { id: "png", label: "Natural gas (PNG)", unit: "SCM", price: 50, cv: 10.5, ef: 0.2 },
  { id: "fo", label: "Furnace oil", unit: "kg", price: 45, cv: 11.6, ef: 0.28 },
  { id: "biomass", label: "Biomass briquettes", unit: "kg", price: 7, cv: 4.2, ef: 0 },
  { id: "diesel", label: "Diesel (HSD)", unit: "litre", price: 90, cv: 10.0, ef: 0.27 },
];

export const COLD_MATERIALS = [
  { id: "nitrile", label: "Nitrile rubber", k: 0.036 },
  { id: "puf", label: "PUF (polyurethane foam)", k: 0.028 },
];

export const HOT_THICK = [25, 40, 50, 65, 75, 100];
export const COLD_THICK = [13, 19, 25, 32, 40, 50];

export const BOILER_EFF = 0.8;
export const CHILLER_COP = 3.2;
export const GRID_EF = 0.72;
const H_OUT = 8;

const hConv = (dT, D) => 1.32 * Math.pow(Math.max(Math.abs(dT), 0.1) / D, 0.25);
const hRad = (ts, ta, eps) => eps * SIGMA * (K(ts) ** 2 + K(ta) ** 2) * (K(ts) + K(ta));
const pSat = (t) => 0.61094 * Math.exp((17.625 * t) / (t + 243.04));
const wOf = (pv) => (0.622 * pv) / (101.325 - pv);

export const dewPoint = (ta, rh) => {
  const g = Math.log(rh / 100) + (17.62 * ta) / (243.12 + ta);
  return (243.12 * g) / (17.62 - g);
};

const latent = (ts, ta, rh, D) => {
  if (ts >= dewPoint(ta, rh)) return 0;
  const dw = wOf(pSat(ta) * (rh / 100)) - wOf(pSat(ts));
  return Math.max(0, (hConv(ta - ts, D) / 1006) * dw * 2.45e6 * Math.PI * D);
};

export const bare = ({ tf, ta, odMm, rh = 60, eps = 0.9 }) => {
  const D = odMm / 1000;
  const sens = (hConv(tf - ta, D) + hRad(tf, ta, eps)) * Math.PI * D * Math.abs(tf - ta);
  const lat = tf < ta ? latent(tf, ta, rh, D) : 0;
  return { w: sens + lat, sensible: sens, latent: lat, surface: tf, sweating: lat > 0 };
};

export const insulated = ({ tf, ta, odMm, thickMm, k, rh = 60 }) => {
  const D1 = odMm / 1000;
  const D2 = D1 + (2 * thickMm) / 1000;
  const kk = k ?? 0.033 + 0.00016 * ((tf + ta + 10) / 2);
  const rIns = Math.log(D2 / D1) / (2 * Math.PI * kk);
  const rOut = 1 / (H_OUT * Math.PI * D2);
  const w = Math.abs(tf - ta) / (rIns + rOut);
  const surface = tf > ta ? ta + w * rOut : ta - w * rOut;
  const sweating = tf < ta && surface < dewPoint(ta, rh);
  return { w, surface, sweating, k: kk };
};

export const hotAnalysis = (p) => {
  const b = bare(p);
  const i = insulated({ ...p, k: undefined });
  const fuel = FUELS.find((f) => f.id === p.fuel) ?? FUELS[0];
  const hrs = p.hours * p.days;
  const yr = (w) => {
    const heat = (w * p.length * hrs) / 1000;
    const fuelKwh = heat / BOILER_EFF;
    const units = fuelKwh / fuel.cv;
    return { heat, units, cost: units * p.price, co2: (fuelKwh * fuel.ef) / 1000 };
  };
  return { b, i, fuel, bareYr: yr(b.w), insYr: yr(i.w) };
};

export const coldAnalysis = (p) => {
  const mat = COLD_MATERIALS.find((m) => m.id === p.material) ?? COLD_MATERIALS[0];
  const b = bare(p);
  const i = insulated({ ...p, k: mat.k });
  const hrs = p.hours * p.days;
  const yr = (w) => {
    const heat = (w * p.length * hrs) / 1000;
    const units = heat / CHILLER_COP;
    return { heat, units, cost: units * p.price, co2: (units * GRID_EF) / 1000 };
  };
  return { b, i, mat, bareYr: yr(b.w), insYr: yr(i.w), dew: dewPoint(p.ta, p.rh) };
};

export const HOT_DEFAULT = { size: "50", tf: 170, ta: 30, length: 100, hours: 24, days: 330, thickMm: 50, fuel: "coal", price: 9 };
export const COLD_DEFAULT = { size: "100", tf: 7, ta: 32, rh: 65, length: 100, hours: 20, days: 300, thickMm: 32, material: "nitrile", price: 8 };

const STOPS = [[0, "#05001c"], [0.16, "#26097a"], [0.33, "#6c10a3"], [0.5, "#c0266e"], [0.65, "#ef5a1d"], [0.8, "#fba70b"], [0.92, "#ffe45a"], [1, "#ffffff"]];
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

export const ironbow = (t) => {
  const x = Math.min(1, Math.max(0, t));
  for (let s = 1; s < STOPS.length; s += 1) {
    if (x <= STOPS[s][0]) {
      const [a, ca] = STOPS[s - 1];
      const [b, cb] = STOPS[s];
      const u = (x - a) / (b - a);
      const [r1, g1, b1] = hex(ca);
      const [r2, g2, b2] = hex(cb);
      return `rgb(${Math.round(r1 + (r2 - r1) * u)},${Math.round(g1 + (g2 - g1) * u)},${Math.round(b1 + (b2 - b1) * u)})`;
    }
  }
  return "#ffffff";
};

export const IRONBOW_STOPS = STOPS;

export const inr = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
export const inrShort = (n) => {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2)} lakh`;
  return inr(n);
};
export const num = (n, d = 0) => Number(n).toLocaleString("en-IN", { maximumFractionDigits: d, minimumFractionDigits: d });
