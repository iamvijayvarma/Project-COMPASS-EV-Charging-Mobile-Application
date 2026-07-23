import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useNavigate } from "react-router";
import { Search, MapPin, Zap, Navigation, Crosshair, X, List, Map as MapIcon, ChevronRight, Clock, Gauge, CircleDollarSign, Timer, CheckCircle2, LoaderCircle } from "lucide-react";
import { GlassCard } from "../../components/ui/glass-card";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { runWithFeedback } from "../../lib/action-feedback";

const stations = [
  { id: 1, name: "Downtown Hub", distance: "2.4 mi", time: "14 min", available: 4, total: 8, maxKw: 250, priceKwh: 0.42, status: "available", x: "38%", y: "48%" },
  { id: 2, name: "Westside Plaza", distance: "3.1 mi", time: "18 min", available: 6, total: 6, maxKw: 150, priceKwh: 0.38, status: "available", x: "65%", y: "30%" },
  { id: 3, name: "Target Center", distance: "0.8 mi", time: "5 min", available: 2, total: 12, maxKw: 350, priceKwh: 0.45, status: "busy", x: "28%", y: "28%" },
  { id: 4, name: "East Mall Hub", distance: "5.2 mi", time: "28 min", available: 0, total: 4, maxKw: 50, priceKwh: 0.35, status: "offline", x: "72%", y: "62%" },
] as const;

const filters = ["Available", "Fast Charging", "Ultra Fast", "AC", "DC"];
type ViewMode = "map" | "list";
type Station = (typeof stations)[number];

const statusMeta = {
  available: { label: "Available", className: "border-accent/20 bg-accent/12 text-accent" },
  busy: { label: "Busy", className: "border-amber-400/20 bg-amber-500/12 text-amber-300" },
  offline: { label: "Offline", className: "border-white/10 bg-white/[0.05] text-white/40" },
};

export function MobileMap() {
  const [activeFilter, setActiveFilter] = useState(0);
  const [selectedStation, setSelectedStation] = useState<Station | null>(stations[0]);
  const [viewMode, setViewMode] = useState<ViewMode>("map");

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-transparent">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <ImageWithFallback src="https://images.unsplash.com/photo-1543191879-742cb35a3a4e?q=80&w=1080" alt="Vintage Map" className="h-full w-full object-cover grayscale brightness-50 contrast-125 opacity-15" />
        <div className="absolute inset-0 bg-black/85 backdrop-blur-[12px]" />
      </div>

      {viewMode === "map" && (
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#080c18]" />
          {[15, 28, 42, 55, 68, 80].map((y) => <div key={y} className="absolute left-0 right-0 h-px bg-white/[0.04]" style={{ top: `${y}%` }} />)}
          {[10, 22, 35, 48, 60, 74, 86].map((x) => <div key={x} className="absolute bottom-0 top-0 w-px bg-white/[0.04]" style={{ left: `${x}%` }} />)}
          <div className="absolute left-0 right-0 h-[1.5px] bg-white/[0.07]" style={{ top: "42%" }} />
          <div className="absolute bottom-0 top-0 w-[1.5px] bg-white/[0.07]" style={{ left: "48%" }} />
          <div className="absolute left-[20%] top-[20%] h-64 w-64 rounded-full bg-primary/5 blur-[80px]" />
          <div className="absolute bottom-[25%] right-[20%] h-48 w-48 rounded-full bg-accent/4 blur-[60px]" />

          <div className="absolute" style={{ top: "55%", left: "50%", transform: "translate(-50%, -50%)" }}>
            <motion.div animate={{ scale: [1, 2.5, 1], opacity: [0.5, 0, 0.5] }} transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }} className="absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/40" />
            <div className="h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-primary shadow-[0_0_12px_rgba(37,99,235,0.8)]" />
          </div>

          {stations.map((station, index) => (
            <motion.button key={station.id} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.15 + index * 0.08, type: "spring", stiffness: 300, damping: 22 }} onClick={() => setSelectedStation(station)} aria-label={`${station.name}, ${statusMeta[station.status].label}`} className="absolute outline-none" style={{ left: station.x, top: station.y, transform: "translate(-50%, -50%)" }}>
              <MapMarker status={station.status} selected={selectedStation?.id === station.id} count={station.available} />
            </motion.button>
          ))}
        </div>
      )}

      <header className="relative z-20 px-4 pb-2 pt-16">
        <div className="mb-3 flex items-center gap-2">
          <label className="relative flex h-13 flex-1 items-center rounded-[22px] border border-white/[0.12] bg-[#080c18]/82 shadow-[0_10px_30px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.08)] backdrop-blur-2xl">
            <Search className="ml-4 h-4.5 w-4.5 shrink-0 text-white/40" />
            <input type="text" aria-label="Search charging stations" placeholder="Search stations or address" className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm font-medium text-white outline-none placeholder:text-white/32" />
          </label>
          <button aria-label="Use current location" className="flex h-13 w-13 shrink-0 items-center justify-center rounded-[20px] border border-white/[0.12] bg-[#080c18]/82 text-primary shadow-[0_10px_30px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.08)] transition-all active:scale-90 backdrop-blur-2xl"><Crosshair className="h-4.5 w-4.5" /></button>
          <button onClick={() => setViewMode((mode) => mode === "map" ? "list" : "map")} aria-label={viewMode === "map" ? "Show station list" : "Show map"} className="flex h-13 w-13 shrink-0 items-center justify-center rounded-[20px] border border-white/[0.12] bg-[#080c18]/82 text-white/70 shadow-[0_10px_30px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.08)] transition-all active:scale-90 backdrop-blur-2xl">
            {viewMode === "map" ? <List className="h-4.5 w-4.5" /> : <MapIcon className="h-4.5 w-4.5" />}
          </button>
        </div>

        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 scrollbar-hide" aria-label="Station filters">
          {filters.map((filter, index) => (
            <button key={filter} onClick={() => setActiveFilter(index)} aria-pressed={index === activeFilter} className={`flex h-9 shrink-0 items-center rounded-full border px-3.5 text-[11px] font-bold tracking-[0.02em] transition-all ${index === activeFilter ? "border-primary/80 bg-primary text-white shadow-[0_0_16px_rgba(37,99,235,0.45)]" : "border-white/[0.10] bg-[#080c18]/78 text-white/55 shadow-[0_6px_18px_rgba(0,0,0,0.2)] backdrop-blur-xl hover:text-white"}`}>
              {index === activeFilter && <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />}{filter}
            </button>
          ))}
        </div>
      </header>

      <AnimatePresence>
        {viewMode === "list" && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="relative z-10 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 pb-[calc(144px+env(safe-area-inset-bottom))] pt-4 scrollbar-hide">
            {stations.map((station, index) => (
              <motion.button key={station.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }} onClick={() => { setSelectedStation(station); setViewMode("map"); }} className="w-full outline-none">
                <GlassCard variant="interactive" className="flex items-center gap-4 p-4 text-left">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] ${station.status === "available" ? "border border-accent/20 bg-accent/15" : station.status === "busy" ? "border border-primary/20 bg-primary/15" : "border border-white/10 bg-white/5"}`}><Zap className={`h-5.5 w-5.5 ${station.status === "available" ? "text-accent" : station.status === "busy" ? "text-primary" : "text-white/30"}`} /></div>
                  <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-white">{station.name}</p><div className="mt-1 flex items-center gap-2"><p className="text-[10px] font-medium text-white/40">{station.distance} · {station.time}</p><span className={`rounded-full border px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.08em] ${statusMeta[station.status].className}`}>{statusMeta[station.status].label}</span></div></div>
                  <div className="shrink-0 text-right"><p className="text-xs font-bold text-white">{station.maxKw} kW</p><p className="text-[10px] font-medium text-white/40">${station.priceKwh}/kWh</p></div><ChevronRight className="h-4 w-4 shrink-0 text-white/25" />
                </GlassCard>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {viewMode === "map" && <div className="absolute bottom-[476px] right-4 z-20"><button aria-label="Center on current location" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-[#080c18]/85 text-white/70 shadow-[0_10px_26px_rgba(0,0,0,0.4)] transition-transform active:scale-90 backdrop-blur-xl"><MapPin className="h-4.5 w-4.5" /></button></div>}

      <AnimatePresence>
        {selectedStation && viewMode === "map" && <StationSheet station={selectedStation} onClose={() => setSelectedStation(null)} />}
      </AnimatePresence>
    </div>
  );
}

function StationSheet({ station, onClose }: { station: Station; onClose: () => void }) {
  const navigate = useNavigate();
  const [isStartingCharge, setIsStartingCharge] = useState(false);
  const status = statusMeta[station.status];

  const startCharging = async () => {
    if (isStartingCharge) return;
    setIsStartingCharge(true);
    await runWithFeedback(
      () => new Promise<void>((resolve) => window.setTimeout(() => { setIsStartingCharge(false); navigate("/app/charging"); resolve(); }, 550)),
      { loadingMessage: "Starting charging…", description: `${station.name} is ready for your session.` },
      "Charging Started",
    );
  };
  return (
    <motion.div key={station.id} initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "110%" }} transition={{ type: "spring", damping: 28, stiffness: 260 }} className="absolute bottom-[calc(84px+env(safe-area-inset-bottom))] left-0 right-0 z-30 px-4">
      <div className="relative overflow-hidden rounded-[28px] border border-white/[0.12] bg-[#080c18]/92 p-5 shadow-[0_-12px_46px_rgba(0,0,0,0.62),inset_0_1px_1px_rgba(255,255,255,0.1)] backdrop-blur-[48px]">
        <div className="pointer-events-none absolute -right-14 -top-16 h-44 w-44 rounded-full bg-primary/14 blur-[55px]" />
        <div className="pointer-events-none absolute left-7 right-7 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent" />
        <div className="relative"><div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/18" />
          <button onClick={onClose} aria-label="Close station details" className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] text-white/60 transition-transform active:scale-90 liquid-glass-subtle"><X className="h-4 w-4" /></button>
          <div className="mb-4 pr-10"><div className="mb-1.5 flex items-center gap-2"><h3 className="text-[21px] font-bold tracking-[-0.35px] text-white">{station.name}</h3><span className={`rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] ${status.className}`}>{status.label}</span></div><p className="flex items-center gap-1.5 text-[11px] font-medium text-white/45"><Navigation className="h-3.5 w-3.5 text-primary" />{station.distance} · {station.time} away</p></div>

          <div className="mb-4 grid grid-cols-2 gap-2">
            <Detail icon={Zap} label="Availability" value={`${station.available} of ${station.total} open`} accent="text-accent" />
            <Detail icon={Gauge} label="Charging speed" value={`${station.maxKw} kW`} accent="text-primary" />
            <Detail icon={CircleDollarSign} label="Price" value={`$${station.priceKwh.toFixed(2)} / kWh`} accent="text-white/65" />
            <Detail icon={Timer} label="Est. charge time" value="24 min to 80%" accent="text-white/65" />
          </div>

          <div className="mb-4 flex items-center gap-2"><div className="flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5"><Clock className="h-3 w-3 text-white/45" /><span className="text-[10px] font-bold text-white/48">Open 24/7</span></div><span className="text-[10px] font-bold text-accent">CCS · NACS</span></div>
          <div className="flex gap-3"><Link to="/app/trip-planner" className="flex h-[52px] flex-1 items-center justify-center gap-2 rounded-[17px] bg-primary text-[13px] font-bold tracking-wide text-white shadow-[0_12px_26px_rgba(37,99,235,0.38),inset_0_1px_1px_rgba(255,255,255,0.24)] transition-transform active:scale-[0.97]"><Navigation className="h-4 w-4 fill-current" />Start Navigation</Link><button type="button" onClick={startCharging} disabled={isStartingCharge} aria-busy={isStartingCharge} aria-label="Start charging session" className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[17px] border border-white/[0.12] text-accent transition-transform active:scale-[0.97] liquid-glass">{isStartingCharge ? <LoaderCircle className="h-4.5 w-4.5 animate-spin" /> : <Zap className="h-4.5 w-4.5" />}</button></div>
        </div>
      </div>
    </motion.div>
  );
}

function Detail({ icon: Icon, label, value, accent }: { icon: typeof Zap; label: string; value: string; accent: string }) {
  return <div className="min-h-[68px] rounded-[16px] border border-white/[0.06] bg-white/[0.04] p-3"><div className="mb-1 flex items-center gap-1.5"><Icon className={`h-3.5 w-3.5 ${accent}`} /><span className="text-[9px] font-bold uppercase tracking-[0.08em] text-white/35">{label}</span></div><p className="text-[11px] font-bold text-white">{value}</p></div>;
}

function MapMarker({ status, selected, count }: { status: Station["status"]; selected?: boolean; count: number }) {
  const styles = {
    available: "border-accent/45 bg-accent text-black shadow-[0_0_22px_rgba(34,197,94,0.58)]",
    busy: "border-amber-300/45 bg-amber-400 text-[#1b1300] shadow-[0_0_22px_rgba(251,191,36,0.45)]",
    offline: "border-white/[0.14] bg-[#141a2a] text-white/35 shadow-[0_8px_18px_rgba(0,0,0,0.35)]",
  };
  return <div className="flex flex-col items-center"><motion.div animate={selected ? { scale: [1, 1.1, 1] } : {}} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className={`relative flex h-11 w-11 items-center justify-center rounded-full border-2 ${styles[status]} ${selected ? "ring-[3px] ring-white/30" : ""}`}>
    {status === "available" && selected && <motion.div animate={{ scale: [1, 1.9], opacity: [0.42, 0] }} transition={{ duration: 1.8, repeat: Infinity }} className="absolute inset-0 rounded-full bg-accent" />}
    <Zap className={`relative z-10 h-[18px] w-[18px] ${status === "available" ? "fill-black" : status === "busy" ? "fill-current" : "fill-current"}`} />
    {status !== "offline" && <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border border-white/15 bg-background px-1 text-[9px] font-bold text-white">{count}</span>}
  </motion.div><div className={`mt-1 h-1.5 w-1.5 rounded-full ${status === "available" ? "bg-accent" : status === "busy" ? "bg-amber-400" : "bg-white/20"}`} /></div>;
}
