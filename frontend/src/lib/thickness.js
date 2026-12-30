import { bare, insulated, dewPoint } from "./thermal";

export const IS_NB = [
  { nb: 15, inch: '½"', od: 21.3, std: "IS 1239" },
  { nb: 20, inch: '¾"', od: 26.9, std: "IS 1239" },
  { nb: 25, inch: '1"', od: 33.7, std: "IS 1239" },
  { nb: 40, inch: '1½"', od: 48.3, std: "IS 1239" },
  { nb: 50, inch: '2"', od: 60.3, std: "IS 1239" },
  { nb: 80, inch: '3"', od: 88.9, std: "IS 1239" },
  { nb: 100, inch: '4"', od: 114.3, std: "IS 1239" },
  { nb: 150, inch: '6"', od: 165.1, std: "IS 1239" },
  { nb: 200, inch: '8"', od: 219.1, std: "IS 3589" },
  { nb: 250, inch: '10"', od: 273.0, std: "IS 3589" },
  { nb: 300, inch: '12"', od: 323.9, std: "IS 3589" },
];

export const HOT_TEMPS = [100, 150, 200, 250, 300, 350, 400];
export const COLD_TEMPS = [10, 5, 0, -10, -20];
const HOT_STEPS = [25, 40, 50, 65, 75, 90, 100, 115, 125, 150];
const COLD_STEPS = [9, 13, 19, 25, 32, 40, 50, 65, 75];

export const HOT_DESIGN = { ta: 30, maxSurface: 42 };
export const COLD_DESIGN = { ta: 32, rh: 80, k: 0.036 };

export const hotPick = (od, tf) => {
  const { ta, maxSurface } = HOT_DESIGN;
  const b = bare({ tf, ta, odMm: od });
  for (const t of HOT_STEPS) {
    const i = insulated({ tf, ta, odMm: od, thickMm: t });
    if (i.surface <= maxSurface) return { t, i, b, multi: false };
  }
  const t = 150;
  return { t, i: insulated({ tf, ta, odMm: od, thickMm: t }), b, multi: true };
};

export const coldPick = (od, tf) => {
  const { ta, rh, k } = COLD_DESIGN;
  const dew = dewPoint(ta, rh);
  const b = bare({ tf, ta, odMm: od, rh });
  for (const t of COLD_STEPS) {
    const i = insulated({ tf, ta, odMm: od, thickMm: t, k, rh });
    if (i.surface >= dew + 0.5) return { t, i, b, dew, multi: false };
  }
  const t = 75;
  return { t, i: insulated({ tf, ta, odMm: od, thickMm: t, k, rh }), b, dew, multi: true };
};

export const hotMaterial = (tf) => (tf <= 250
  ? "Mineral wool (Rockwool / glass wool) pipe section"
  : "High-density Rockwool pipe section, laid in 2 layers above 100 mm");
export const coldMaterial = (tf) => (tf >= 0
  ? "Nitrile rubber or PUF with vapour barrier"
  : "Nitrile / PUF / PIR with vapour barrier, sealed joints");
