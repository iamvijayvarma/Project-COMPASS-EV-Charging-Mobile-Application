import * as React from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import {
  WifiOff, MapPinOff, CheckCircle2, ArrowLeft,
  RefreshCw, Home, Zap, Leaf, Clock, Battery,
  Settings, X,
} from "lucide-react";
import { GlassCard } from "../../components/ui/glass-card";

// ── Shared shell ──────────────────────────────────────────────────────────────

interface ShellProps {
  ambientColor: string;
  ambientColor2?: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  meta?: React.ReactNode;
  primaryAction: React.ReactNode;
  secondaryAction?: React.ReactNode;
  backTo?: string;
}

function StateShell({
  ambientColor,
  ambientColor2,
  icon,
  title,
  desc,
  meta,
  primaryAction,
  secondaryAction,
  backTo = "/app",
}: ShellProps) {
  return (
    <div className="flex flex-col min-h-[100%] bg-background relative overflow-y-auto overflow-x-hidden">

      {/* Ambient atmosphere */}
      <div
        className="absolute top-[32%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: ambientColor }}
      />
      {ambientColor2 && (
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] h-[260px] rounded-full blur-[90px] pointer-events-none"
          style={{ background: ambientColor2 }}
        />
      )}

      {/* Back button */}
      <header className="pt-16 px-6 pb-4 relative z-10 flex-shrink-0">
        <Link
          to={backTo}
          className="w-11 h-11 liquid-glass-subtle rounded-[16px] flex items-center justify-center hover:bg-white/10 transition-colors haptic-tap outline-none shadow-sm"
          aria-label="Go back"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </Link>
      </header>

      {/* Central illustration + text */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-6 relative z-10">
        <motion.div
          initial={{ scale: 0.72, opacity: 0, y: 18 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 250, damping: 22 }}
          className="mb-8"
        >
          {icon}
        </motion.div>

        <motion.h2
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-[28px] font-extrabold text-white tracking-tight leading-tight mb-3"
        >
          {title}
        </motion.h2>

        <motion.p
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-[14px] text-white/50 font-medium leading-relaxed max-w-[272px]"
        >
          {desc}
        </motion.p>
      </div>

      {/* Optional metadata block */}
      {meta && (
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.27, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="px-6 pb-5 relative z-10 flex-shrink-0"
        >
          {meta}
        </motion.div>
      )}

      {/* CTAs */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        className="px-6 pb-14 space-y-3 relative z-10 flex-shrink-0"
      >
        {primaryAction}
        {secondaryAction}
      </motion.div>
    </div>
  );
}

// ── CTA button presets ────────────────────────────────────────────────────────

function PrimaryBtn({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full h-14 bg-white text-black font-bold rounded-[20px] shadow-[0_10px_30px_rgba(255,255,255,0.16)] haptic-tap flex items-center justify-center gap-2 text-[13px] tracking-wide active:scale-[0.98] transition-transform"
    >
      {children}
    </button>
  );
}

function PrimaryBtnBlue({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full h-14 bg-primary text-white font-bold rounded-[20px] shadow-[0_10px_28px_rgba(37,99,235,0.45)] haptic-tap flex items-center justify-center gap-2 text-[13px] tracking-wide active:scale-[0.98] transition-transform"
    >
      {children}
    </button>
  );
}

function GhostBtn({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full h-14 liquid-glass-subtle text-white font-bold rounded-[20px] haptic-tap flex items-center justify-center gap-2 border border-white/[0.1] text-[13px] tracking-wide active:scale-[0.98] transition-transform"
    >
      {children}
    </button>
  );
}

// ── SUCCESS ───────────────────────────────────────────────────────────────────

const successSparkles = [
  { top: "6%",  left: "60%", delay: 0.4,  size: 5, color: "bg-accent" },
  { top: "14%", left: "84%", delay: 0.55, size: 3, color: "bg-accent/70" },
  { top: "56%", left: "91%", delay: 0.3,  size: 4, color: "bg-primary" },
  { top: "84%", left: "66%", delay: 0.5,  size: 3, color: "bg-accent/70" },
  { top: "80%", left: "14%", delay: 0.35, size: 5, color: "bg-accent" },
  { top: "14%", left: "6%",  delay: 0.45, size: 3, color: "bg-primary/80" },
];

function SuccessIllustration() {
  return (
    <div className="relative w-[184px] h-[184px] flex items-center justify-center">

      {/* Expanding pulse rings */}
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            className="rounded-full border border-accent/35"
            style={{ width: 92, height: 92 }}
            animate={{ scale: [1, 2.5 + i * 0.35], opacity: [0.6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.55, ease: "easeOut" }}
          />
        </div>
      ))}

      {/* Floating sparkle dots */}
      {successSparkles.map((s, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${s.color}`}
          style={{ width: s.size, height: s.size, top: s.top, left: s.left }}
          animate={{ y: [0, -12, 0], opacity: [0, 1, 0], scale: [0, 1, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: s.delay, ease: "easeInOut" }}
        />
      ))}

      {/* Static inner ring */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[108px] h-[108px] rounded-full bg-accent/[0.07] border border-accent/20" />
      </div>

      {/* Check circle */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.14 }}
        className="relative w-[88px] h-[88px] rounded-full bg-accent/[0.14] border-2 border-accent/40 flex items-center justify-center shadow-[0_0_60px_rgba(34,197,94,0.45)]"
      >
        <div className="absolute inset-0 rounded-full bg-accent/[0.08] blur-[10px]" />
        <CheckCircle2 className="w-10 h-10 text-accent relative z-10 drop-shadow-[0_0_16px_rgba(34,197,94,0.9)]" />
      </motion.div>
    </div>
  );
}

export function MobileSuccess() {
  return (
    <StateShell
      ambientColor="rgba(34,197,94,0.14)"
      ambientColor2="rgba(37,99,235,0.06)"
      icon={<SuccessIllustration />}
      title="Session Complete"
      desc="Your Tesla charged at Downtown Hub — 42 kWh delivered and receipt sent to your email."
      meta={
        <div className="space-y-3">
          {/* 2×2 stat grid */}
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { icon: Zap,      value: "42 kWh",  label: "Energy",   color: "text-accent" },
              { icon: Battery,  value: "+130 mi", label: "Range",    color: "text-primary" },
              { icon: Clock,    value: "28 min",  label: "Duration", color: "text-white/60" },
              { icon: null,     value: "$14.20",  label: "Cost",     color: "text-white" },
            ].map((stat, i) => (
              <GlassCard key={i} variant="subtle" className="p-4 flex flex-col items-center gap-1.5 text-center">
                {stat.icon && (
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                )}
                {!stat.icon && (
                  <span className="text-[11px] font-bold text-white/30 uppercase tracking-widest">$</span>
                )}
                <p className={`text-[22px] font-bold tracking-tight leading-none ${stat.color}`}>{stat.value}</p>
                <p className="text-[9px] text-white/35 font-bold uppercase tracking-widest">{stat.label}</p>
              </GlassCard>
            ))}
          </div>

          {/* CO₂ savings */}
          <GlassCard variant="subtle" className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-[14px] bg-accent/12 border border-accent/20 flex items-center justify-center shrink-0 shadow-[0_0_14px_rgba(34,197,94,0.18)]">
              <Leaf className="w-4.5 h-4.5 text-accent" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-bold text-white tracking-tight">20.4 kg CO₂ offset</p>
              <p className="text-[10px] text-accent/70 font-medium mt-0.5">Equivalent to planting 1 tree</p>
            </div>
            <span className="text-[9px] font-bold text-accent/60 bg-accent/10 border border-accent/15 px-2 py-1 rounded-full uppercase tracking-widest">Green</span>
          </GlassCard>
        </div>
      }
      primaryAction={
        <Link
          to="/app"
          className="w-full h-14 bg-white text-black font-bold rounded-[20px] flex items-center justify-center shadow-[0_10px_30px_rgba(255,255,255,0.18)] haptic-tap outline-none gap-2 text-[13px] tracking-wide active:scale-[0.98] transition-transform"
        >
          <Home className="w-4.5 h-4.5" /> Back to Home
        </Link>
      }
      secondaryAction={
        <Link
          to="/app/wallet"
          className="w-full h-14 liquid-glass-subtle text-white font-bold rounded-[20px] flex items-center justify-center gap-2 border border-white/[0.1] haptic-tap outline-none text-[13px] tracking-wide active:scale-[0.98] transition-transform"
        >
          View Receipt
        </Link>
      }
    />
  );
}

// ── PAYMENT FAILED ────────────────────────────────────────────────────────────

function CardDeclinedIllustration() {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0, rotate: -4 }}
      animate={{ y: 0, opacity: 1, rotate: -4 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    >
      {/* Shake on mount */}
      <motion.div
        animate={{ x: [0, -5, 5, -4, 4, -2, 2, 0] }}
        transition={{ duration: 0.55, delay: 0.5, ease: "easeInOut" }}
      >
        {/* Card shell */}
        <div className="relative w-[222px] h-[136px] rounded-[20px] bg-gradient-to-br from-[#1c2240] to-[#0d1020] border border-white/[0.1] shadow-[0_24px_64px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.05)] overflow-hidden">

          {/* Card gradient sheen */}
          <div className="absolute top-0 left-0 right-0 h-[52%] bg-gradient-to-b from-white/[0.06] to-transparent pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-[30%] bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

          {/* EMV chip */}
          <div className="absolute top-5 left-5 w-9 h-7 rounded-[5px] bg-amber-400/25 border border-amber-400/20 overflow-hidden">
            <div className="absolute inset-[3px] grid grid-cols-3 gap-[1.5px]">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="rounded-[1px] bg-amber-400/35" />
              ))}
            </div>
            {/* Vertical divider */}
            <div className="absolute inset-y-0 left-1/2 w-px bg-amber-400/20" />
          </div>

          {/* Card number */}
          <div className="absolute bottom-[28px] left-5 font-mono text-[13px] font-bold text-white/50 tracking-[0.22em]">
            •••• 4242
          </div>

          {/* Expiry */}
          <div className="absolute bottom-[10px] left-5 text-[9px] text-white/25 font-medium tracking-widest">
            12/28 · VISA
          </div>

          {/* Holographic dot */}
          <div className="absolute bottom-[22px] right-5 w-8 h-8 rounded-full bg-gradient-to-br from-primary/40 via-accent/20 to-purple-400/30 blur-[2px]" />

          {/* DECLINED badge */}
          <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-destructive/20 border border-destructive/35 rounded-full px-2.5 py-1">
            <motion.div
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-destructive shadow-[0_0_6px_rgba(239,68,68,1)]"
            />
            <span className="text-[8px] font-bold text-destructive uppercase tracking-widest">Declined</span>
          </div>

          {/* Red overlay tint */}
          <div className="absolute inset-0 bg-destructive/[0.04] pointer-events-none" />
        </div>
      </motion.div>
    </motion.div>
  );
}

export function MobilePaymentFailed() {
  return (
    <StateShell
      ambientColor="rgba(239,68,68,0.14)"
      ambientColor2="rgba(239,68,68,0.05)"
      icon={<CardDeclinedIllustration />}
      title="Payment Declined"
      desc="Your Visa •••• 4242 was declined at Target Center Hub. No charges were made to your account."
      meta={
        <GlassCard variant="subtle" className="overflow-hidden">
          <div className="flex divide-x divide-white/[0.06]">
            <div className="flex-1 px-4 py-4">
              <p className="text-[9px] text-white/35 font-bold uppercase tracking-[0.16em] mb-1">Error Code</p>
              <p className="text-[11px] font-bold text-destructive/80 font-mono tracking-widest">CARD_DECLINED</p>
            </div>
            <div className="flex-1 px-4 py-4">
              <p className="text-[9px] text-white/35 font-bold uppercase tracking-[0.16em] mb-1">Session ID</p>
              <p className="text-[11px] font-bold text-white/60 font-mono tracking-widest">#VL-10492</p>
            </div>
          </div>
          <div className="border-t border-white/[0.05] px-4 py-3 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-destructive/70" />
            <p className="text-[10px] text-white/35 font-medium">No funds were deducted from your account</p>
          </div>
        </GlassCard>
      }
      primaryAction={<PrimaryBtn>Update Payment Method</PrimaryBtn>}
      secondaryAction={
        <GhostBtn>
          <RefreshCw className="w-4 h-4" /> Try Again
        </GhostBtn>
      }
    />
  );
}

// ── OFFLINE ───────────────────────────────────────────────────────────────────

function OfflineIllustration() {
  return (
    <div className="relative w-[180px] h-[180px] flex items-center justify-center">

      {/* Contracting signal rings — move inward to suggest loss */}
      {[0, 1, 2].map((i) => (
        <div key={i} className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            className="rounded-full border border-white/[0.08]"
            style={{ width: 80 + i * 44, height: 80 + i * 44 }}
            animate={{ scale: [1, 0.78], opacity: [0.35, 0.04] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              delay: i * 0.28,
              ease: "easeInOut",
              repeatType: "reverse",
            }}
          />
        </div>
      ))}

      {/* Glass circle */}
      <div className="relative w-[92px] h-[92px] liquid-glass rounded-full flex items-center justify-center shadow-[0_0_32px_rgba(255,255,255,0.06)]">
        {/* Inner highlight */}
        <div className="absolute top-[3px] left-[6px] right-[6px] h-[38%] bg-white/10 rounded-full blur-[4px]" />

        {/* WifiOff with slow fade pulse */}
        <motion.div
          animate={{ opacity: [0.6, 0.25, 0.6] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <WifiOff className="w-10 h-10 text-white/45" />
        </motion.div>
      </div>
    </div>
  );
}

export function MobileOffline() {
  return (
    <StateShell
      ambientColor="rgba(255,255,255,0.04)"
      icon={<OfflineIllustration />}
      title="You're Offline"
      desc="Can't reach the Voltline network. Check your Wi-Fi or mobile data and try again."
      meta={
        <GlassCard variant="subtle" className="overflow-hidden">
          <div className="flex divide-x divide-white/[0.06]">
            <div className="flex-1 px-4 py-4">
              <p className="text-[9px] text-white/35 font-bold uppercase tracking-[0.16em] mb-1">Last Synced</p>
              <p className="text-[13px] font-bold text-white/60">5 min ago</p>
            </div>
            <div className="flex-1 px-4 py-4">
              <p className="text-[9px] text-white/35 font-bold uppercase tracking-[0.16em] mb-1">Status</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <motion.div
                  animate={{ opacity: [1, 0.2, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                  className="w-1.5 h-1.5 rounded-full bg-destructive/70"
                />
                <p className="text-[13px] font-bold text-destructive/70">No signal</p>
              </div>
            </div>
          </div>
          <div className="border-t border-white/[0.05] px-4 py-3">
            <p className="text-[10px] text-white/30 font-medium">Cached data available · Charging history accessible offline</p>
          </div>
        </GlassCard>
      }
      primaryAction={
        <PrimaryBtnBlue>
          <RefreshCw className="w-4.5 h-4.5" /> Retry Connection
        </PrimaryBtnBlue>
      }
      secondaryAction={
        <GhostBtn>
          <Settings className="w-4 h-4" /> Open Settings
        </GhostBtn>
      }
    />
  );
}

// ── NO CHARGERS (EMPTY) ───────────────────────────────────────────────────────

function RadarIllustration() {
  return (
    <div className="relative w-[180px] h-[180px] flex items-center justify-center">

      {/* Sonar ping rings — expand and fade */}
      {[0, 1, 2].map((i) => (
        <div key={i} className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            className="rounded-full border border-primary/25"
            style={{ width: 72, height: 72 }}
            animate={{ scale: [1, 2.6], opacity: [0.55, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.9, ease: "easeOut" }}
          />
        </div>
      ))}

      {/* Map grid dots (ambient) */}
      {[
        { top: "12%", left: "18%" }, { top: "12%", left: "50%" }, { top: "12%", left: "80%" },
        { top: "38%", left: "6%" },  { top: "38%", left: "88%" },
        { top: "62%", left: "14%" }, { top: "62%", left: "84%" },
        { top: "82%", left: "26%" }, { top: "82%", left: "62%" },
      ].map((pos, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-white/[0.08]"
          style={{ top: pos.top, left: pos.left }}
        />
      ))}

      {/* Center glass circle */}
      <div className="relative w-[92px] h-[92px] liquid-glass rounded-full flex items-center justify-center shadow-[0_0_32px_rgba(37,99,235,0.18)]">
        <div className="absolute top-[3px] left-[6px] right-[6px] h-[38%] bg-white/10 rounded-full blur-[4px]" />
        <MapPinOff className="w-10 h-10 text-white/40" />
      </div>

      {/* "0 results" counter */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 300, damping: 22 }}
        className="absolute -top-1 -right-1 w-9 h-9 rounded-full bg-[#03050c] border-2 border-white/[0.08] flex items-center justify-center shadow-[0_4px_16px_rgba(0,0,0,0.5)]"
      >
        <span className="text-[11px] font-extrabold text-white/50">0</span>
      </motion.div>
    </div>
  );
}

export function MobileNoChargers() {
  const activeFilters = ["DC Fast", "Available"];

  return (
    <StateShell
      ambientColor="rgba(37,99,235,0.08)"
      icon={<RadarIllustration />}
      title="No Chargers Found"
      desc="Searched 15 miles around your location but no stations match your current filters."
      meta={
        <div className="space-y-3">
          {/* Active filter chips */}
          <div>
            <p className="text-[9px] text-white/30 font-bold uppercase tracking-[0.18em] mb-2.5 pl-1">Active Filters</p>
            <div className="flex flex-wrap gap-2">
              {activeFilters.map((f) => (
                <div
                  key={f}
                  className="flex items-center gap-1.5 liquid-glass-subtle border border-white/[0.09] rounded-full px-3.5 py-2"
                >
                  <span className="text-[11px] font-bold text-white/70 tracking-wide">{f}</span>
                  <div className="w-3.5 h-3.5 rounded-full bg-white/[0.08] flex items-center justify-center">
                    <X className="w-2 h-2 text-white/45" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tip card */}
          <GlassCard variant="subtle" className="p-4 flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-[10px] bg-primary/12 border border-primary/15 flex items-center justify-center shrink-0 mt-0.5">
              <Zap className="w-3.5 h-3.5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-bold text-white/80 tracking-tight">Try removing filters</p>
              <p className="text-[10px] text-white/40 font-medium mt-0.5 leading-relaxed">Clearing speed or availability filters often reveals more stations nearby.</p>
            </div>
          </GlassCard>
        </div>
      }
      primaryAction={<PrimaryBtnBlue>Clear All Filters</PrimaryBtnBlue>}
      secondaryAction={<GhostBtn>Expand Search Radius</GhostBtn>}
    />
  );
}

// ── LOADING ───────────────────────────────────────────────────────────────────

const loadingSteps = [
  { label: "Connection established",   done: true,  delay: 0.4 },
  { label: "Network synchronized",     done: true,  delay: 0.72 },
  { label: "Loading your profile…",    done: false, delay: 1.04 },
];

export function MobileLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[100%] bg-background relative overflow-y-auto overflow-x-hidden">

      {/* Layered ambient blobs */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.12, 0.22, 0.12] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-primary blur-[140px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.06, 0.12, 0.06] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute bottom-[15%] left-1/2 -translate-x-1/2 w-[320px] h-[300px] rounded-full bg-accent blur-[100px] pointer-events-none"
      />

      <div className="relative z-10 flex flex-col items-center">

        {/* ── Orbital ring cluster ── */}
        <div className="relative w-[200px] h-[200px] flex items-center justify-center mb-8">

          {/* Ring 1 — primary, clockwise */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
              className="rounded-full border-[1.5px] border-transparent border-t-primary border-r-primary/35"
              style={{ width: 128, height: 128 }}
            />
          </div>

          {/* Ring 2 — primary faded, counter-clockwise */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
              className="rounded-full border border-transparent border-t-primary/25 border-l-primary/12"
              style={{ width: 162, height: 162 }}
            />
          </div>

          {/* Ring 3 — accent, clockwise slow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
              className="rounded-full border border-transparent border-b-accent/18 border-r-accent/10"
              style={{ width: 196, height: 196 }}
            />
          </div>

          {/* Center logo */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="relative w-[68px] h-[68px] animated-gradient-bg rounded-[22px] flex items-center justify-center shadow-[0_0_40px_rgba(37,99,235,0.65)] overflow-hidden"
          >
            <div className="absolute top-[3px] left-[5px] right-[5px] h-[40%] bg-white/20 rounded-full blur-[6px]" />
            <Zap className="w-8 h-8 text-white relative z-10 drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]" fill="currentColor" />
          </motion.div>
        </div>

        {/* Brand name */}
        <motion.div
          initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10"
        >
          <h1 className="text-[44px] font-extrabold tracking-[-2.5px] animated-gradient-text leading-none mb-1.5">
            COMPASS
          </h1>
          <p className="text-[11px] text-white/28 font-bold uppercase tracking-[0.26em]">
            by Voltline Mobility
          </p>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-16 h-px bg-white/[0.1] mb-7"
        />

        {/* Progress steps */}
        <div className="flex flex-col gap-3.5 w-[220px]">
          {loadingSteps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: step.delay, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              {/* Status indicator */}
              <div className="w-5 h-5 flex items-center justify-center shrink-0">
                {step.done ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: step.delay + 0.1, type: "spring", stiffness: 400, damping: 20 }}
                    className="w-5 h-5 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_6px_rgba(34,197,94,0.9)]" />
                  </motion.div>
                ) : (
                  <motion.div
                    animate={{ opacity: [1, 0.25, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: step.delay }}
                    className="w-5 h-5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
                      className="w-3 h-3 rounded-full border border-transparent border-t-primary"
                    />
                  </motion.div>
                )}
              </div>

              {/* Label */}
              <span className={`text-[12px] font-bold tracking-tight ${step.done ? "text-white/55" : "text-white/80"}`}>
                {step.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Version tag */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="text-[9px] text-white/15 font-bold uppercase tracking-[0.24em] mt-12"
        >
          v2.4.1
        </motion.p>
      </div>
    </div>
  );
}
