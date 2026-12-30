import { useRef, useState } from "react";
import { ironbow, IRONBOW_STOPS } from "../../lib/thermal";

const VW = 1000;
const VH = 520;
const CY = 270;

const Shimmer = ({ id }) => (
  <filter id={id} x="-10%" y="-40%" width="120%" height="180%">
    <feTurbulence type="fractalNoise" baseFrequency="0.012 0.06" numOctaves="2" seed="3">
      <animate attributeName="baseFrequency" dur="6s" values="0.012 0.06;0.016 0.09;0.012 0.06" repeatCount="indefinite" />
    </feTurbulence>
    <feDisplacementMap in="SourceGraphic" scale="38" />
    <feGaussianBlur stdDeviation="10" />
  </filter>
);

const Pipe = ({ y, h, temp, map, id, outline }) => (
  <g>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={map(temp - 0.22)} />
        <stop offset="0.35" stopColor={map(temp + 0.03)} />
        <stop offset="0.55" stopColor={map(temp)} />
        <stop offset="1" stopColor={map(temp - 0.3)} />
      </linearGradient>
    </defs>
    <rect x="-10" y={y - h / 2} width={VW + 20} height={h} fill={`url(#${id})`} stroke={outline ? "rgba(255,255,255,0.28)" : "none"} strokeWidth="2" />
  </g>
);

const Drops = ({ y, color }) => (
  <g>
    {[120, 230, 330, 420].map((x, i) => (
      <g key={x}>
        <circle cx={x} cy={y} r="5" fill={color}>
          <animate attributeName="cy" values={`${y};${y + 4};${VH - 70}`} keyTimes="0;0.55;1" dur="2.4s" begin={`${i * 0.55}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;1;0" keyTimes="0;0.9;1" dur="2.4s" begin={`${i * 0.55}s`} repeatCount="indefinite" />
        </circle>
        <ellipse cx={x} cy={VH - 62} rx="42" ry="7" fill={color} opacity="0.55" />
      </g>
    ))}
  </g>
);

const Spot = ({ x, y, label, value, color = "#fff" }) => (
  <g>
    <line x1={x - 22} y1={y} x2={x + 22} y2={y} stroke={color} strokeWidth="2.5" />
    <line x1={x} y1={y - 22} x2={x} y2={y + 22} stroke={color} strokeWidth="2.5" />
    <circle cx={x} cy={y} r="9" fill="none" stroke={color} strokeWidth="2.5" />
    <rect x={x + 18} y={y - 64} width="170" height="40" fill="rgba(0,0,0,0.6)" />
    <text x={x + 28} y={y - 37} fill="#fff" fontFamily="JetBrains Mono, monospace" fontSize="24" fontWeight="600">{label} {value}</text>
  </g>
);

export const ThermalViewer = ({ mode, ta, tf, insSurface, bareSweat, thickMm, odMm }) => {
  const ref = useRef(null);
  const [split, setSplit] = useState(0.5);
  const hot = mode === "hot";
  const tMin = hot ? ta - 4 : tf - 3;
  const tMax = hot ? tf + 6 : ta + 6;
  const norm = (t) => (t - tMin) / (tMax - tMin);
  const map = (n) => ironbow(n);
  const pipeH = Math.min(130, 50 + odMm * 0.35);
  const insH = pipeH + Math.min(150, thickMm * 1.6);
  const sx = split * VW;

  const move = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setSplit(Math.min(0.92, Math.max(0.08, (e.clientX - r.left) / r.width)));
  };

  return (
    <div ref={ref} data-testid="thermal-viewer"
      className="relative cursor-ew-resize touch-none select-none overflow-hidden border border-white/15 bg-black"
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); move(e); }}
      onPointerMove={(e) => { if (e.buttons) move(e); }}>
      <svg viewBox={`0 0 ${VW} ${VH}`} className="block h-auto w-full">
        <defs>
          <Shimmer id="shimmer" />
          <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
            <stop offset="0.6" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity="0.55" />
          </radialGradient>
          <filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" /><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.12 0" /></filter>
          <clipPath id="clipL"><rect x="0" y="0" width={sx} height={VH} /></clipPath>
          <clipPath id="clipR"><rect x={sx} y="0" width={VW - sx} height={VH} /></clipPath>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={map(norm(ta + (hot ? 2 : -0.5)))} />
            <stop offset="0.75" stopColor={map(norm(ta))} />
            <stop offset="1" stopColor={map(norm(ta - (hot ? 1.5 : 1)))} />
          </linearGradient>
        </defs>
        <rect width={VW} height={VH} fill="url(#bg)" />
        <rect y={VH - 80} width={VW} height="80" fill={map(norm(ta - (hot ? 2 : 1.5)))} opacity="0.9" />
        {[160, 840].map((x) => <rect key={x} x={x - 9} y={CY} width="18" height={VH - 80 - CY} fill={map(norm(ta - 1))} />)}

        <g clipPath="url(#clipL)">
          {hot && <ellipse cx={VW / 2} cy={CY - pipeH * 0.9} rx={VW * 0.6} ry={pipeH * 1.4} fill={map(norm(ta + (tf - ta) * 0.35))} opacity="0.75" filter="url(#shimmer)" />}
          {hot && <rect x="-20" y={CY - pipeH} width={VW + 40} height={pipeH * 2} fill={map(norm(ta + (tf - ta) * 0.5))} opacity="0.5" filter="url(#shimmer)" />}
          {!hot && <rect x="-20" y={CY - pipeH} width={VW + 40} height={pipeH * 2} fill={map(norm(tf + 6))} opacity="0.45" filter="url(#shimmer)" />}
          <Pipe y={CY} h={pipeH} temp={norm(tf)} map={map} id="pipeBare" />
          {!hot && bareSweat && <Drops y={CY + pipeH / 2} color={map(norm(tf + 5))} />}
        </g>

        <g clipPath="url(#clipR)">
          <Pipe y={CY} h={insH} temp={norm(insSurface)} map={map} id="pipeIns" outline />
          {Array.from({ length: 12 }, (_, i) => i * 90 + 30).map((x) => (
            <rect key={x} x={x} y={CY - insH / 2} width="7" height={insH} fill={map(norm(insSurface) - 0.05)} opacity="0.8" />
          ))}
        </g>

        <rect width={VW} height={VH} filter="url(#noise)" />
        <rect width={VW} height={VH} fill="url(#vignette)" />

        <Spot x={Math.max(110, sx / 2)} y={CY} label="Sp1" value={`${tf.toFixed(1)}°C`} />
        <Spot x={Math.min(VW - 260, sx + (VW - sx) / 2)} y={CY} label="Sp2" value={`${insSurface.toFixed(1)}°C`} />

        <line x1={sx} y1="0" x2={sx} y2={VH} stroke="#fff" strokeWidth="3" />
        <circle cx={sx} cy={VH / 2} r="26" fill="#fff" />
        <path d={`M${sx - 9} ${VH / 2 - 8} l-8 8 l8 8 M${sx + 9} ${VH / 2 - 8} l8 8 l-8 8`} stroke="#08090B" strokeWidth="3.5" fill="none" />
        <text x={sx - 20} y="92" textAnchor="end" fill="#fff" fontFamily="Barlow Condensed, sans-serif" fontWeight="800" fontSize="40">BARE</text>
        <text x={sx + 20} y="92" fill="#fff" fontFamily="Barlow Condensed, sans-serif" fontWeight="800" fontSize="40">INSULATED</text>
      </svg>

      <div className="pointer-events-none absolute inset-0 p-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white sm:p-5 sm:text-xs">
        <div className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-red-500" /> NIW Thermal · Live · ε 0.90</div>
        {["left-2 top-2 border-l-2 border-t-2", "right-2 top-2 border-r-2 border-t-2", "left-2 bottom-2 border-b-2 border-l-2", "right-2 bottom-2 border-b-2 border-r-2"].map((c) => (
          <span key={c} className={`absolute h-6 w-6 border-white/80 sm:h-10 sm:w-10 ${c}`} />
        ))}
        <div className="absolute bottom-3 right-4 hidden items-end gap-2 sm:bottom-5 sm:right-6 sm:flex">
          <div className="text-right leading-tight"><div>{tMax.toFixed(0)}°C</div><div className="mt-10 sm:mt-20">{tMin.toFixed(0)}°C</div></div>
          <div className="h-16 w-2.5 sm:h-28 sm:w-3" style={{ background: `linear-gradient(to top, ${IRONBOW_STOPS.map(([o, c]) => `${c} ${o * 100}%`).join(",")})` }} />
        </div>
        <div className="absolute bottom-3 left-4 sm:bottom-5 sm:left-6">Ambient {ta}°C · drag to compare</div>
      </div>
    </div>
  );
};
