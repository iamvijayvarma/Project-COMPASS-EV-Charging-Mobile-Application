import * as React from "react";

// BMW M Sport 5-spoke double rim wheel
function Wheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const outerR = r - 5;
  const innerR = r * 0.26;
  const SPOKES = 5;

  return (
    <g>
      {/* Tire */}
      <circle cx={cx} cy={cy} r={r} fill="#0C111A" />
      {/* Sidewall gloss highlight */}
      <path
        d={`M ${cx - r * 0.62} ${cy - r * 0.77} A ${r} ${r} 0 0 1 ${cx + r * 0.62} ${cy - r * 0.77}`}
        fill="none" stroke="#1E293B" strokeWidth="3" opacity="0.65"
      />
      {/* Rim face */}
      <circle cx={cx} cy={cy} r={outerR} fill="#141E2C" />
      <circle cx={cx} cy={cy} r={outerR} fill="none" stroke="#2E3F56" strokeWidth="1.5" />

      {/* 5-spoke double (Y-fork style) */}
      {Array.from({ length: SPOKES }).map((_, i) => {
        const base = (i / SPOKES) * Math.PI * 2 - Math.PI / 2;
        return (
          <g key={i}>
            <line
              x1={cx + outerR * Math.cos(base - 0.19)} y1={cy + outerR * Math.sin(base - 0.19)}
              x2={cx + innerR * Math.cos(base - 0.36)} y2={cy + innerR * Math.sin(base - 0.36)}
              stroke="#CBD5E1" strokeWidth="3.8" strokeLinecap="round"
            />
            <line
              x1={cx + outerR * Math.cos(base + 0.19)} y1={cy + outerR * Math.sin(base + 0.19)}
              x2={cx + innerR * Math.cos(base + 0.36)} y2={cy + innerR * Math.sin(base + 0.36)}
              stroke="#CBD5E1" strokeWidth="3.8" strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* Brake disc */}
      <circle cx={cx} cy={cy} r={r * 0.44} fill="#232E3E" />
      <circle cx={cx} cy={cy} r={r * 0.41} fill="#2A3A4A" />
      {/* Blue M Sport caliper */}
      <path
        d={`M ${cx + r * 0.29} ${cy + r * 0.22} L ${cx + r * 0.43} ${cy + r * 0.22}
            L ${cx + r * 0.43} ${cy - r * 0.04} L ${cx + r * 0.29} ${cy - r * 0.04}`}
        fill="#1D4ED8" opacity="0.75"
      />
      {/* Center cap */}
      <circle cx={cx} cy={cy} r={r * 0.145} fill="#7B8FA6" />
      <circle cx={cx} cy={cy} r={r * 0.105} fill="#141E2C" />
      <circle cx={cx} cy={cy} r={r * 0.065} fill="#3B82F6" opacity="0.8" />
    </g>
  );
}

export function BMWi4Hero() {
  // Layout constants
  const gnd = 213; // ground y
  const wr  = 40;  // wheel radius
  const fwx = 180; // front wheel centre x
  const rWx = 558; // rear wheel centre x
  const wcy = gnd - wr; // 173 — wheel centre y
  const ar  = 45;  // wheel-arch arc radius

  return (
    <svg
      viewBox="0 0 760 218"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%", overflow: "visible" }}
      role="img"
      aria-label="BMW i4 M50 electric vehicle"
    >
      <defs>
        {/* Body — Phytonic Blue metallic */}
        <linearGradient id="bi-body" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%"   stopColor="#93C5FD" />
          <stop offset="14%"  stopColor="#60A5FA" />
          <stop offset="38%"  stopColor="#2563EB" />
          <stop offset="72%"  stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>

        {/* Hood top-face highlight */}
        <linearGradient id="bi-hood-hi" x1="0.1" y1="0" x2="0.3" y2="1">
          <stop offset="0%"   stopColor="#DBEAFE" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#3B82F6"  stopOpacity="0"   />
        </linearGradient>

        {/* Roof specular strip */}
        <linearGradient id="bi-roof-hi" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%"   stopColor="#BFDBFE" stopOpacity="0.74" />
          <stop offset="100%" stopColor="#2563EB"  stopOpacity="0"   />
        </linearGradient>

        {/* Window glass */}
        <linearGradient id="bi-glass" x1="0.05" y1="0" x2="0.95" y2="1">
          <stop offset="0%"   stopColor="#BAE6FD" stopOpacity="0.54" />
          <stop offset="28%"  stopColor="#38BDF8"  stopOpacity="0.26" />
          <stop offset="100%" stopColor="#0C4A6E"  stopOpacity="0.85" />
        </linearGradient>

        {/* LED headlight */}
        <linearGradient id="bi-head" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%"   stopColor="#FFFFFF" />
          <stop offset="55%"  stopColor="#93C5FD" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.2" />
        </linearGradient>

        {/* DRL strip */}
        <linearGradient id="bi-drl" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%"   stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#7DD3FC"  stopOpacity="0.38" />
        </linearGradient>

        {/* LED tail lamp */}
        <linearGradient id="bi-tail" x1="1" y1="0.5" x2="0" y2="0.5">
          <stop offset="0%"   stopColor="#FCA5A5" />
          <stop offset="55%"  stopColor="#EF4444" />
          <stop offset="100%" stopColor="#DC2626" stopOpacity="0.3" />
        </linearGradient>

        {/* Ground ambient glow */}
        <radialGradient id="bi-gnd" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#3B82F6" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#1D4ED8"  stopOpacity="0"   />
        </radialGradient>

        {/* Car drop shadow / blue glow */}
        <filter id="bi-shadow" x="-10%" y="-22%" width="120%" height="160%">
          <feDropShadow dx="0" dy="10" stdDeviation="14"
            floodColor="#1D4ED8" floodOpacity="0.5" />
        </filter>

        {/* Light bloom */}
        <filter id="bi-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="2.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ── Ground reflection glow ─────────────────────────────── */}
      <ellipse cx="369" cy={gnd + 5} rx="316" ry="13" fill="url(#bi-gnd)" />

      {/* ── MAIN BODY ─────────────────────────────────────────────
          Gran Coupe fastback silhouette — clockwise from front bumper.
          Bottom section uses SVG A arcs for the wheel arches.
         ────────────────────────────────────────────────────────── */}
      <path
        d={`
          M 28 ${gnd}
          Q 28 ${gnd - 12} 36 ${gnd - 22}
          L 54 ${gnd - 52}
          Q 62 ${gnd - 62} 82 ${gnd - 66}
          L ${fwx - 58} ${gnd - 74}
          Q ${fwx - 26} ${gnd - 80} ${fwx} ${gnd - 84}
          L ${fwx + 28} ${gnd - 94}
          Q ${fwx + 52} ${gnd - 106} ${fwx + 68} ${gnd - 116}
          Q ${fwx + 92} ${gnd - 130} ${fwx + 120} ${gnd - 142}
          Q ${fwx + 148} ${gnd - 150} ${fwx + 178} ${gnd - 154}
          Q ${fwx + 242} ${gnd - 158} ${rWx - 158} ${gnd - 160}
          Q ${rWx - 55} ${gnd - 158} ${rWx - 8} ${gnd - 154}
          Q ${rWx + 32} ${gnd - 148} ${rWx + 52} ${gnd - 138}
          Q ${rWx + 76} ${gnd - 126} ${rWx + 88} ${gnd - 112}
          Q ${rWx + 98} ${gnd - 100} ${rWx + 106} ${gnd - 84}
          L ${rWx + 136} ${gnd - 84}
          Q ${rWx + 158} ${gnd - 80} ${rWx + 170} ${gnd - 68}
          Q ${rWx + 184} ${gnd - 56} ${rWx + 184} ${gnd - 36}
          L ${rWx + 184} ${gnd}
          L ${rWx + wr} ${gnd}
          A ${ar} ${ar} 0 0 1 ${rWx - wr} ${gnd}
          L ${fwx + wr} ${gnd}
          A ${ar} ${ar} 0 0 1 ${fwx - wr} ${gnd}
          Z
        `}
        fill="url(#bi-body)"
        filter="url(#bi-shadow)"
      />

      {/* ── Hood top-face specular ─── */}
      <path
        d={`
          M 54 ${gnd - 52}
          Q 68 ${gnd - 64} 86 ${gnd - 68}
          L ${fwx - 45} ${gnd - 78}
          Q ${fwx - 14} ${gnd - 83} ${fwx + 6} ${gnd - 88}
          L ${fwx + 18} ${gnd - 92}
          Q ${fwx + 2} ${gnd - 84} ${fwx - 24} ${gnd - 78}
          Q ${fwx - 48} ${gnd - 72} 78 ${gnd - 62}
          Q 64 ${gnd - 54} 56 ${gnd - 48} Z
        `}
        fill="url(#bi-hood-hi)"
        opacity="0.44"
      />

      {/* ── Roof specular strip ─── */}
      <path
        d={`
          M ${fwx + 190} ${gnd - 156}
          Q ${rWx - 56} ${gnd - 162} ${rWx + 2} ${gnd - 158}
          L ${rWx + 2} ${gnd - 150}
          Q ${rWx - 56} ${gnd - 154} ${fwx + 190} ${gnd - 150} Z
        `}
        fill="url(#bi-roof-hi)"
        opacity="0.56"
      />

      {/* ── Shoulder / character crease line ─── */}
      <path
        d={`M 62 ${gnd - 54} Q 220 ${gnd - 86} 370 ${gnd - 88} Q 506 ${gnd - 84} ${rWx + 90} ${gnd - 72}`}
        fill="none" stroke="#93C5FD" strokeWidth="1" strokeOpacity="0.25"
      />

      {/* ── GLASS ────────────────────────────────────────────────── */}
      <path
        d={`
          M ${fwx + 68} ${gnd - 118}
          Q ${fwx + 94} ${gnd - 130} ${fwx + 122} ${gnd - 144}
          Q ${fwx + 150} ${gnd - 151} ${fwx + 182} ${gnd - 155}
          Q ${fwx + 244} ${gnd - 158} ${rWx - 156} ${gnd - 160}
          Q ${rWx - 58} ${gnd - 158} ${rWx - 10} ${gnd - 154}
          Q ${rWx + 28} ${gnd - 148} ${rWx + 50} ${gnd - 138}
          Q ${rWx + 74} ${gnd - 124} ${rWx + 84} ${gnd - 112}
          L ${rWx + 80} ${gnd - 104}
          L ${rWx + 46} ${gnd - 104}
          Q ${rWx + 36} ${gnd - 112} ${rWx + 18} ${gnd - 120}
          Q ${rWx - 8} ${gnd - 136} ${rWx - 42} ${gnd - 140}
          Q ${rWx - 84} ${gnd - 142} ${fwx + 238} ${gnd - 142}
          Q ${fwx + 168} ${gnd - 138} ${fwx + 148} ${gnd - 130}
          Q ${fwx + 124} ${gnd - 120} ${fwx + 98} ${gnd - 108}
          L ${fwx + 68} ${gnd - 108} Z
        `}
        fill="url(#bi-glass)"
        opacity="0.87"
      />

      {/* B-pillar */}
      <rect
        x={fwx + 238} y={gnd - 161} width={14} height={53}
        fill="#060E1C" rx={1} opacity="0.72"
      />

      {/* A-pillar edge */}
      <line
        x1={fwx + 68} y1={gnd - 118}
        x2={fwx + 62} y2={gnd - 108}
        stroke="#060E1C" strokeWidth="4" strokeLinecap="round"
      />

      {/* C-pillar / Hofmeister kink detail */}
      <path
        d={`
          M ${rWx + 80} ${gnd - 112}
          Q ${rWx + 92} ${gnd - 100} ${rWx + 104} ${gnd - 84}
          L ${rWx + 82} ${gnd - 83}
          Q ${rWx + 72} ${gnd - 98} ${rWx + 60} ${gnd - 108} Z
        `}
        fill="#060E1C" opacity="0.55"
      />

      {/* ── HEADLIGHTS ──────────────────────────────────────────── */}
      {/* Upper DRL eyebrow */}
      <path
        d={`M 36 ${gnd - 36} Q 48 ${gnd - 60} 68 ${gnd - 68} L 70 ${gnd - 62}
            Q 50 ${gnd - 56} 40 ${gnd - 34} Z`}
        fill="url(#bi-drl)" filter="url(#bi-glow)" opacity="0.93"
      />
      {/* Main LED beam */}
      <path
        d={`M 28 ${gnd - 22} Q 36 ${gnd - 38} 52 ${gnd - 52} L 56 ${gnd - 48}
            Q 40 ${gnd - 36} 32 ${gnd - 20} Z`}
        fill="url(#bi-head)" opacity="0.88" filter="url(#bi-glow)"
      />
      {/* Headlight housing recess */}
      <path
        d={`M 28 ${gnd - 10} Q 28 ${gnd - 26} 36 ${gnd - 42}
            Q 44 ${gnd - 60} 64 ${gnd - 70} L 70 ${gnd - 68} L 70 ${gnd - 60}
            Q 52 ${gnd - 52} 44 ${gnd - 38} Q 36 ${gnd - 24} 32 ${gnd - 10} Z`}
        fill="#04080F" opacity="0.62"
      />

      {/* ── TAILLIGHTS ──────────────────────────────────────────── */}
      {/* Vertical LED bar */}
      <path
        d={`M ${rWx + 178} ${gnd - 64} L ${rWx + 184} ${gnd - 58}
            L ${rWx + 184} ${gnd - 16} L ${rWx + 178} ${gnd - 12} Z`}
        fill="url(#bi-tail)" filter="url(#bi-glow)"
      />
      {/* Horizontal strip across rear */}
      <rect
        x={rWx + 62} y={gnd - 10} width={115} height={4} rx={2}
        fill="#EF4444" opacity="0.42"
      />

      {/* ── BMW kidney grille hint (front, side view) ─── */}
      <path
        d={`M 28 ${gnd - 14} Q 28 ${gnd - 32} 34 ${gnd - 46}
            Q 40 ${gnd - 58} 56 ${gnd - 62} L 62 ${gnd - 56}
            Q 48 ${gnd - 52} 42 ${gnd - 40} Q 36 ${gnd - 28} 34 ${gnd - 14} Z`}
        fill="#020508" opacity="0.55"
      />

      {/* ── Door mirror ─── */}
      <path
        d={`M ${fwx + 68} ${gnd - 108} L ${fwx + 53} ${gnd - 108}
            Q ${fwx + 48} ${gnd - 110} ${fwx + 47} ${gnd - 116}
            Q ${fwx + 48} ${gnd - 122} ${fwx + 53} ${gnd - 124}
            L ${fwx + 70} ${gnd - 124}
            Q ${fwx + 74} ${gnd - 122} ${fwx + 74} ${gnd - 116}
            Q ${fwx + 74} ${gnd - 110} ${fwx + 70} ${gnd - 108} Z`}
        fill="#1D4ED8" opacity="0.9"
      />

      {/* ── BMW i blue sill accent strip ─── */}
      <rect
        x={fwx + wr + 8} y={gnd - 4}
        width={rWx - fwx - wr * 2 - 16} height={2.5} rx={1.2}
        fill="#60A5FA" opacity="0.52"
      />

      {/* ── Rear licence plate ─── */}
      <rect
        x={rWx + 114} y={gnd - 28} width={52} height={13} rx={2}
        fill="#060C1A" opacity="0.55"
      />

      {/* ── WHEELS ──────────────────────────────────────────────── */}
      <Wheel cx={fwx} cy={wcy} r={wr} />
      <Wheel cx={rWx} cy={wcy} r={wr} />
    </svg>
  );
}
