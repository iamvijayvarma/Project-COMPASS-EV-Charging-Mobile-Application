import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Zap, Clock, BatteryCharging, ArrowLeft, StopCircle, Thermometer, Navigation, LoaderCircle } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { GlassCard } from "../../components/ui/glass-card";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { runWithFeedback } from "../../lib/action-feedback";

function ChargingWave() {
  return (
    <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none opacity-20">
      <motion.div
        animate={{ y: ["60%", "20%", "60%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-x-0 bottom-0 h-full"
        style={{
          background: "radial-gradient(ellipse at 50% 100%, rgba(37,99,235,0.8) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}

function CircularProgress({ percent, radius = 120, strokeWidth = 8 }: { percent: number; radius?: number; strokeWidth?: number }) {
  /*
   * Layout: cx/cy centred within a padded viewBox so the glow blur
   * never gets clipped by the SVG boundary.
   * Animation: strokeDashoffset (not strokeDasharray) produces a single
   * continuous arc with no gaps at the start/end junction.
   */
  const pad = 20; // extra space for the blur glow to breathe
  const size = (radius + strokeWidth + pad) * 2;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - percent / 100);

  return (
    <svg
      width="272"
      height="272"
      viewBox={`0 0 ${size} ${size}`}
      className="-rotate-90"
      style={{ overflow: "visible" }}
    >
      <defs>
        {/* Gradient: green → electric blue for premium feel */}
        <linearGradient
          id="cp-grad"
          gradientUnits="userSpaceOnUse"
          x1={cx - radius} y1={cy}
          x2={cx + radius} y2={cy}
        >
          <stop offset="0%"   stopColor="#22c55e" />
          <stop offset="55%"  stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#60a5fa" />
        </linearGradient>
        {/*
         * Native SVG filter for the glow — avoids the CSS filter clipping
         * that caused visible gaps / patches at the arc boundaries.
         * filterRegion is generous so blur never touches the boundary.
         */}
        <filter id="cp-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="8" />
        </filter>
      </defs>

      {/* Track */}
      <circle
        cx={cx} cy={cy} r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.05)"
        strokeWidth={strokeWidth}
      />

      {/* Outer glow layer — wider stroke, native SVG blur, behind main arc */}
      <motion.circle
        cx={cx} cy={cy} r={radius}
        fill="none"
        stroke="rgba(37,99,235,0.5)"
        strokeWidth={strokeWidth + 10}
        strokeLinecap="butt"
        filter="url(#cp-glow)"
        strokeDasharray={circumference}
        strokeDashoffset={circumference}
        animate={{ strokeDashoffset: targetOffset }}
        transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Main arc — gradient stroke, crisp edge */}
      <motion.circle
        cx={cx} cy={cy} r={radius}
        fill="none"
        stroke="url(#cp-grad)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference}
        animate={{ strokeDashoffset: targetOffset }}
        transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ filter: "drop-shadow(0 0 6px rgba(59,130,246,0.9)) drop-shadow(0 0 2px rgba(34,197,94,0.6))" }}
      />
    </svg>
  );
}

export function MobileCharging() {
  const navigate = useNavigate();
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [cost, setCost] = useState(14.20);
  const [kWh, setKWh] = useState(42);
  const [isStoppingCharge, setIsStoppingCharge] = useState(false);

  useEffect(() => {
    const tick = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
      setCost((c) => Math.round((c + 0.00403) * 100) / 100);
      setKWh((k) => Math.round((k + 0.0096) * 10) / 10);
    }, 1000);
    return () => clearInterval(tick);
  }, []);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  const socPct = 72;

  const stopCharging = async () => {
    if (isStoppingCharge) return;
    setIsStoppingCharge(true);
    await runWithFeedback(
      () => new Promise<void>((resolve) => window.setTimeout(() => { setIsStoppingCharge(false); navigate("/state/success"); resolve(); }, 550)),
      { loadingMessage: "Stopping session…", description: "Your charging session has ended safely." },
      "Charging Stopped",
    );
  };

  return (
    <div className="relative bg-transparent">
      {/* Background Image — Immersion */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1777287001067-fa52a250c654?q=80&w=1080"
            alt="Premium EV Charging"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/65 backdrop-blur-[4px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/70" />
        </motion.div>
      </div>

      {/* Background pulse — decorative, never affects layout */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{ scale: [1, 1.25, 1], opacity: [0.1, 0.28, 0.1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-primary rounded-full blur-[150px]"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] bg-accent rounded-full blur-[120px]"
        />
      </div>

      {/* ── Sticky header ─────────────────────────────────────────────────── */}
      {/* sticky works relative to the MobileLayout scroll container          */}
      <header className="sticky top-0 z-50 pt-16 px-4 pb-4 flex items-center justify-between bg-[#03050c]/80 backdrop-blur-3xl border-b border-white/[0.06] shadow-[0_4px_40px_rgba(0,0,0,0.5)]">
        <Link
          to="/app"
          className="w-12 h-12 liquid-glass-subtle rounded-[16px] flex items-center justify-center hover:bg-white/10 transition-colors haptic-tap shadow-sm outline-none"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </Link>

        <div className="flex items-center gap-2.5 px-4 h-11 liquid-glass-subtle rounded-[14px] shadow-sm">
          <motion.div
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(37,99,235,1)]"
          />
          <span className="font-bold text-[11px] tracking-[0.14em] text-primary uppercase">Supercharging</span>
        </div>

        <div className="w-12 h-12 liquid-glass-subtle rounded-[16px] flex items-center justify-center">
          <span className="font-bold text-[11px] text-white tracking-tighter tabular-nums">
            {formatTime(elapsedSeconds)}
          </span>
        </div>
      </header>

      {/* ── Page content — scrolls freely, clears bottom nav via MobileLayout pb-[124px] ── */}
      <div className="relative z-10 px-4 pt-6 pb-6 space-y-5 w-full">

        {/* Progress ring */}
        <div className="relative flex items-center justify-center mx-auto" style={{ width: 272, height: 272 }}>
          <div className="absolute inset-0 bg-primary/10 rounded-full blur-[50px]" />
          <ChargingWave />
          <CircularProgress percent={socPct} radius={120} strokeWidth={8} />

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <motion.div
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, type: "spring", bounce: 0.45 }}
              className="flex flex-col items-center"
            >
              <div className="flex items-baseline justify-center gap-0.5 mb-1">
                <span className="text-[68px] font-bold tracking-[-3px] text-white leading-none">{socPct}</span>
                <span className="text-[28px] text-primary font-bold mb-1">%</span>
              </div>
              <div className="flex items-center gap-1.5">
                <motion.div
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(34,197,94,0.8)]"
                />
                <p className="text-[10px] text-primary font-bold tracking-[0.14em] uppercase">
                  +{kWh} kWh
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Live stats */}
        <div className="grid grid-cols-2 gap-3">
          <GlassCard variant="subtle" className="p-4 flex flex-col items-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/8 to-transparent" />
            <Zap className="w-6 h-6 text-accent mb-2 drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
            <div className="flex items-baseline gap-0.5">
              <span className="text-[28px] font-bold text-white tracking-tight leading-none">145</span>
              <span className="text-xs text-white/40 font-bold">kW</span>
            </div>
            <span className="text-[9px] text-white/35 font-bold uppercase tracking-[0.14em] mt-1.5">Charging Speed</span>
          </GlassCard>

          <GlassCard variant="subtle" className="p-4 flex flex-col items-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/8 to-transparent" />
            <Clock className="w-6 h-6 text-primary mb-2 drop-shadow-[0_0_8px_rgba(37,99,235,0.8)]" />
            <div className="flex items-baseline gap-0.5">
              <span className="text-[28px] font-bold text-white tracking-tight leading-none">18</span>
              <span className="text-xs text-white/40 font-bold">min</span>
            </div>
            <span className="text-[9px] text-white/35 font-bold uppercase tracking-[0.14em] mt-1.5">Time Remaining</span>
          </GlassCard>
        </div>

        {/* Secondary stats */}
        <div className="grid grid-cols-2 gap-3">
          <GlassCard variant="subtle" className="p-3.5 flex items-center gap-3">
            <Thermometer className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <p className="text-[9px] text-white/35 font-bold uppercase tracking-widest">Batt Temp</p>
              <p className="text-sm font-bold text-white">28°C · Optimal</p>
            </div>
          </GlassCard>
          <GlassCard variant="subtle" className="p-3.5 flex items-center gap-3">
            <Navigation className="w-4 h-4 text-white/50 shrink-0" />
            <div>
              <p className="text-[9px] text-white/35 font-bold uppercase tracking-widest">Target SoC</p>
              <p className="text-sm font-bold text-white">90% · 22 min</p>
            </div>
          </GlassCard>
        </div>

        {/* Session info + Stop button */}
        <GlassCard variant="default" className="w-full p-5 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
          {/* Station row */}
          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-blue-800 rounded-[14px] flex items-center justify-center shadow-[0_0_18px_rgba(37,99,235,0.4)] p-[1.5px] shrink-0">
              <div className="w-full h-full bg-background rounded-[12px] flex items-center justify-center">
                <BatteryCharging className="w-5 h-5 text-primary" />
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="font-bold text-white text-base tracking-tight truncate">Target Center Station</h4>
              <p className="text-[10px] text-white/45 font-bold uppercase tracking-widest mt-0.5">Connector 4 · DC Fast · CCS2</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[9px] text-white/40 uppercase tracking-widest font-bold">Session</p>
              <p className="text-sm font-bold text-white tabular-nums">{formatTime(elapsedSeconds + 840)}</p>
            </div>
          </div>

          {/* Cost row */}
          <div className="flex justify-between items-center py-4 border-y border-white/[0.06] mb-5">
            <div>
              <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Current Cost</span>
              <p className="text-[10px] text-white/30 font-medium">$0.42/kWh · includes tax</p>
            </div>
            <motion.span
              key={Math.floor(cost * 10)}
              initial={{ y: -6, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="font-extrabold text-[26px] text-white tracking-tight tabular-nums"
            >
              ${cost.toFixed(2)}
            </motion.span>
          </div>

          {/* Stop Charging — always in flow, never pushed off-screen */}
          <button
            type="button"
            onClick={stopCharging}
            disabled={isStoppingCharge}
            aria-busy={isStoppingCharge}
            className="w-full h-14 rounded-[18px] bg-destructive/12 hover:bg-destructive/18 active:brightness-125 border border-destructive/25 text-destructive font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 shadow-[0_0_18px_rgba(239,68,68,0.15)] outline-none transition-colors"
          >
            {isStoppingCharge ? <LoaderCircle className="w-5 h-5 animate-spin" /> : <StopCircle className="w-5 h-5" />}
            {isStoppingCharge ? "Stopping…" : "Stop Charging"}
          </button>
        </GlassCard>

      </div>
    </div>
  );
}
