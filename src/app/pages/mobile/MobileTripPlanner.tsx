import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import { createPortal } from "react-dom";
import {
  ArrowLeft, Navigation, MapPin, Zap, ChevronRight,
  ArrowUpDown, Car, Battery, Clock, DollarSign,
  CloudSun, Wind, AlertTriangle, CircleCheck,
  Star, Thermometer, Play, RefreshCw, ChevronDown,
  LocateFixed, Route, Home, Briefcase, X, Heart, Minus, Plus, Crosshair, Volume2, Search, CornerUpRight,
} from "lucide-react";
import { GlassCard } from "../../components/ui/glass-card";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { successFeedback, runWithFeedback } from "../../lib/action-feedback";

const vehicles = [
  { id: "model3", name: "Tesla Model 3", shortName: "Model 3", range: 358, battery: 75, efficiency: 3.8 },
  { id: "modelY",  name: "Tesla Model Y", shortName: "Model Y", range: 330, battery: 68, efficiency: 3.5 },
  { id: "id4",    name: "VW ID.4",        shortName: "ID.4",    range: 275, battery: 82, efficiency: 3.2 },
];

const destinationOptions = [
  { name: "Nashville, TN", distance: "476 mi", eta: "7h 12m", type: "recent" },
  { name: "Downtown Hub", distance: "2.4 mi", eta: "14 min", type: "recent" },
  { name: "Home · 1248 W Lake St", distance: "8.2 mi", eta: "22 min", type: "home" },
  { name: "Work · Voltline HQ", distance: "4.6 mi", eta: "16 min", type: "work" },
  { name: "St. Louis, MO", distance: "297 mi", eta: "4h 31m", type: "recent" },
  { name: "River North Fast Charge", distance: "1.2 mi", eta: "6 min", type: "station" },
  { name: "Lakeside Supercharger", distance: "3.8 mi", eta: "13 min", type: "station" },
  { name: "Lake Geneva Cabin", distance: "82 mi", eta: "1h 28m", type: "favorite" },
];

const navigationInstructions = ["Turn right in 300 m", "Continue on I-55 S for 12 mi", "Take exit 59 toward Springfield", "Your charging stop is on the right"];

const chargingStops = [
  {
    id: 1,
    name: "Voltline Springfield Hub",
    location: "Springfield, IL",
    legDistance: "142 mi",
    arrivalSoC: 18,
    departureSoC: 80,
    chargingTime: "22 min",
    cost: "$8.40",
    speed: "250 kW",
    rating: 4.9,
    eta: "2h 04m",
    stalls: "6/8 free",
  },
  {
    id: 2,
    name: "Voltline St. Louis South",
    location: "St. Louis, MO",
    legDistance: "89 mi",
    arrivalSoC: 28,
    departureSoC: 80,
    chargingTime: "18 min",
    cost: "$6.80",
    speed: "350 kW",
    rating: 4.7,
    eta: "3h 41m",
    stalls: "4/6 free",
  },
];

const containerVariants: any = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07 } },
};
const itemVariants: any = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: {
    opacity: 1, y: 0, scale: 1,
    transition: { type: "spring", stiffness: 300, damping: 28 },
  },
};

export function MobileTripPlanner() {
  const [selectedVehicleId, setSelectedVehicleId] = useState("model3");
  const [showVehiclePicker, setShowVehiclePicker] = useState(false);
  const [fromLocation, setFromLocation] = useState("Chicago, IL");
  const [toLocation, setToLocation] = useState("Nashville, TN");
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimized, setOptimized] = useState(true);
  const [expandedStop, setExpandedStop] = useState<number | null>(1);
  const [showDestinationSheet, setShowDestinationSheet] = useState(false);
  const [destinationQuery, setDestinationQuery] = useState("");
  const [showFromSheet, setShowFromSheet] = useState(false);
  const [fromQuery, setFromQuery] = useState("");
  const [isNavigating, setIsNavigating] = useState(false);
  const [isStartingNavigation, setIsStartingNavigation] = useState(false);
  const [routeProgress, setRouteProgress] = useState(0);
  const [routeDistance, setRouteDistance] = useState("476 mi");
  const [routeEta, setRouteEta] = useState("7h 12m");

  const vehicle = vehicles.find(v => v.id === selectedVehicleId)!;
  const currentRange = Math.round(vehicle.range * vehicle.battery / 100);
  const modalRoot = typeof document !== "undefined" ? document.getElementById("mobile-modal-root") : null;

  function swapLocations() {
    const tmp = fromLocation;
    setFromLocation(toLocation);
    setToLocation(tmp);
  }

  function handleOptimize() {
    setIsOptimizing(true);
    setOptimized(false);
    window.setTimeout(() => {
      setIsOptimizing(false);
      setOptimized(true);
      successFeedback("Trip Planned", "Your optimized charging route is ready.");
    }, 1800);
  }

  function toggleStop(id: number) {
    setExpandedStop(prev => (prev === id ? null : id));
  }

  function selectFromLocation(location: string) {
    setFromLocation(location);
    setShowFromSheet(false);
    setFromQuery("");
  }

  function selectDestination(location: typeof destinationOptions[number]) {
    setToLocation(location.name);
    setRouteDistance(location.distance);
    setRouteEta(location.eta);
    setShowDestinationSheet(false);
    setDestinationQuery("");
    setRouteProgress(0);
    successFeedback("Route updated", `${location.name} · ${location.distance} · ${location.eta}`);
  }

  async function startNavigation() {
    if (isStartingNavigation) return;
    setIsStartingNavigation(true);
    await runWithFeedback(
      () => new Promise<void>((resolve) => window.setTimeout(() => {
        setRouteProgress(0);
        setIsNavigating(true);
        resolve();
      }, 450)),
      { loadingMessage: "Starting route…", description: `Guidance to ${toLocation} is now active.` },
      "Route Started",
    );
    setIsStartingNavigation(false);
  }

  function endNavigation() {
    setIsNavigating(false);
    setRouteProgress(0);
    successFeedback("Navigation ended", "You are back in Trip Planner.");
  }

  useEffect(() => {
    if (!isNavigating) return;
    const timer = window.setInterval(() => setRouteProgress((progress) => progress >= 96 ? 96 : progress + 2), 1500);
    return () => window.clearInterval(timer);
  }, [isNavigating]);

  const matchingDestinations = destinationOptions.filter((location) => location.name.toLowerCase().includes(destinationQuery.trim().toLowerCase()));
  const recentLocations = destinationOptions.filter((location) => location.type === "recent");
  const favoriteLocations = destinationOptions.filter((location) => location.type === "home" || location.type === "work");
  const nearbyStations = destinationOptions.filter((location) => location.type === "station");
  const savedFavorites = destinationOptions.filter((location) => location.type === "favorite");
  const instruction = navigationInstructions[Math.min(navigationInstructions.length - 1, Math.floor(routeProgress / 28))];
  const remainingDistance = routeDistance === "476 mi" ? `${Math.max(18, Math.round(476 * (1 - routeProgress / 100)))} mi` : routeProgress ? `${Math.max(1, Math.round(parseFloat(routeDistance) * (1 - routeProgress / 100) * 10) / 10)} mi` : routeDistance;

  return (
    <motion.div
      variants={containerVariants} initial="hidden" animate="show"
      className="flex flex-col min-h-full bg-transparent relative"
    >

      {/* ── Background ─────────────────────────────────────────────────── */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=1080"
            alt="Long highway at dusk"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/78 backdrop-blur-[7px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/88" />
        </motion.div>
      </div>

      {/* Ambient glow orbs */}
      <div className="fixed top-0 left-0 w-[300px] h-[300px] bg-primary/10 blur-[130px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-40 right-0 w-[220px] h-[220px] bg-accent/8 blur-[110px] rounded-full pointer-events-none z-0" />

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 pt-14 px-5 pb-4 flex items-center gap-3 bg-background/50 backdrop-blur-[48px] border-b border-white/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
        <Link
          to="/app"
          className="w-10 h-10 liquid-glass-subtle rounded-[14px] flex items-center justify-center hover:bg-white/10 transition-colors haptic-tap outline-none shrink-0"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </Link>
        <div className="flex-1 min-w-0">
          <p className="text-[9px] text-white/35 font-bold uppercase tracking-[0.18em]">AI-Powered</p>
          <h1 className="text-xl font-bold text-white tracking-tight">Smart Trip Planner</h1>
        </div>
        <div className="flex items-center gap-1.5 bg-accent/10 border border-accent/25 rounded-full px-3 py-1.5 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_6px_rgba(34,197,94,0.9)] animate-pulse block" />
          <span className="text-[9px] text-accent font-bold uppercase tracking-widest">AI Ready</span>
        </div>
      </header>

      {/* ── Content ────────────────────────────────────────────────────── */}
      <div className="flex-1 px-5 space-y-4 pt-5 pb-0 relative z-10">

        {/* Route Inputs */}
        <motion.div variants={itemVariants}>
          <GlassCard variant="subtle" className="p-4">
            <p className="text-[9px] text-white/35 font-bold uppercase tracking-[0.18em] mb-3.5">Route</p>
            <div className="relative space-y-2.5">

              {/* Vertical connector */}
              <div className="pointer-events-none absolute bottom-12 left-[19px] top-12 z-0 w-px bg-gradient-to-b from-primary/50 via-white/10 to-accent/50" />

              {/* From selector */}
              <div className="relative z-10 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-primary/40 bg-primary/20 shadow-[0_0_14px_rgba(37,99,235,0.35)]"><div className="h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_8px_rgba(37,99,235,0.9)]" /></div>
                <button type="button" onClick={() => { setFromQuery(""); setShowFromSheet(true); }} aria-label="Select starting location" className="flex flex-1 items-center gap-2 rounded-[14px] border border-white/[0.07] bg-white/[0.04] px-3.5 py-2.5 text-left transition-colors hover:border-primary/45"><LocateFixed className="h-3.5 w-3.5 shrink-0 text-primary" /><span className="min-w-0 flex-1 truncate text-sm font-bold tracking-tight text-white">{fromLocation}</span><ChevronRight className="h-3.5 w-3.5 shrink-0 text-white/35" /></button>
              </div>

              {/* Swap control */}
              <div className="relative z-20 flex h-12 items-center justify-end pr-1"><motion.button whileTap={{ scale: 0.88, rotate: 180 }} transition={{ type: "spring", stiffness: 450, damping: 20 }} onClick={swapLocations} aria-label="Swap starting point and destination" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] liquid-glass outline-none"><ArrowUpDown className="h-4 w-4 text-white/70" /></motion.button></div>

              {/* Destination selector */}
              <div className="relative z-10 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-accent/40 bg-accent/20 shadow-[0_0_14px_rgba(34,197,94,0.3)]"><MapPin className="h-4 w-4 text-accent" /></div>
                <button type="button" onClick={() => { setDestinationQuery(""); setShowDestinationSheet(true); }} aria-label="Select destination" className="flex flex-1 items-center gap-2 rounded-[14px] border border-white/[0.07] bg-white/[0.04] px-3.5 py-2.5 text-left transition-colors hover:border-accent/45"><MapPin className="h-3.5 w-3.5 shrink-0 text-accent" /><span className="min-w-0 flex-1 truncate text-sm font-bold tracking-tight text-white">{toLocation || "Select Destination"}</span><ChevronRight className="h-3.5 w-3.5 shrink-0 text-white/35" /></button>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Vehicle & Battery */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3">

          {/* Vehicle Selector */}
          <GlassCard variant="subtle" className="p-4 relative overflow-visible">
            <p className="text-[9px] text-white/35 font-bold uppercase tracking-[0.16em] mb-2.5">Vehicle</p>
            <button
              onClick={() => setShowVehiclePicker(p => !p)}
              className="w-full flex items-center gap-2.5 outline-none"
            >
              <div className="w-9 h-9 bg-primary/12 rounded-[12px] border border-primary/20 flex items-center justify-center shrink-0">
                <Car className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-xs font-bold text-white truncate">{vehicle.shortName}</p>
                <p className="text-[9px] text-white/40 font-medium">{vehicle.range} mi max</p>
              </div>
              <motion.div
                animate={{ rotate: showVehiclePicker ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
              >
                <ChevronDown className="w-3.5 h-3.5 text-white/35 shrink-0" />
              </motion.div>
            </button>

            <AnimatePresence>
              {showVehiclePicker && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  className="overflow-hidden mt-3 space-y-1"
                >
                  {vehicles.map(v => (
                    <button
                      key={v.id}
                      onClick={() => { setSelectedVehicleId(v.id); setShowVehiclePicker(false); }}
                      className={`w-full text-left px-2.5 py-2 rounded-[10px] flex items-center justify-between transition-all outline-none ${
                        v.id === selectedVehicleId
                          ? "bg-primary/20 border border-primary/25"
                          : "hover:bg-white/[0.04]"
                      }`}
                    >
                      <span className="text-[10px] font-bold text-white/80">{v.shortName}</span>
                      {v.id === selectedVehicleId && (
                        <CircleCheck className="w-3 h-3 text-primary" />
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>

          {/* Battery */}
          <GlassCard variant="subtle" className="p-4">
            <p className="text-[9px] text-white/35 font-bold uppercase tracking-[0.16em] mb-2.5">Battery</p>
            <div className="flex items-baseline gap-1 mb-3">
              <Battery className="w-4 h-4 text-accent mb-0.5" />
              <span className="text-2xl font-bold text-white tracking-tight">{vehicle.battery}</span>
              <span className="text-sm text-accent font-bold">%</span>
            </div>
            <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${vehicle.battery}%` }}
                transition={{ delay: 0.35, type: "spring", stiffness: 150, damping: 22 }}
                className="h-full bg-accent rounded-full shadow-[0_0_8px_rgba(34,197,94,0.55)]"
              />
            </div>
            <p className="text-[9px] text-white/30 font-bold mt-2">~{currentRange} mi available</p>
          </GlassCard>

        </motion.div>

        {/* Trip Summary */}
        <motion.div variants={itemVariants}>
          <GlassCard variant="premium" className="p-5 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-52 h-52 bg-primary/18 rounded-full blur-[70px] pointer-events-none" />
            <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-accent/10 rounded-full blur-[55px] pointer-events-none" />

            <div className="flex items-center justify-between mb-4 relative z-10">
              <p className="text-[9px] text-white/40 font-bold uppercase tracking-[0.18em]">Trip Summary</p>
              <AnimatePresence mode="wait">
                {optimized && !isOptimizing ? (
                  <motion.div
                    key="optimized"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-1.5 bg-accent/10 rounded-full px-2.5 py-1 border border-accent/20"
                  >
                    <CircleCheck className="w-3 h-3 text-accent" />
                    <span className="text-[9px] text-accent font-bold uppercase tracking-widest">AI Optimized</span>
                  </motion.div>
                ) : isOptimizing ? (
                  <motion.div
                    key="optimizing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5 bg-primary/10 rounded-full px-2.5 py-1 border border-primary/20"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <RefreshCw className="w-3 h-3 text-primary" />
                    </motion.div>
                    <span className="text-[9px] text-primary font-bold uppercase tracking-widest">Optimizing…</span>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-2 gap-2.5 relative z-10">
              {[
                { label: "Total Distance", value: routeDistance,  icon: Route,       color: "text-primary",  glow: "rgba(37,99,235,0.7)"  },
                { label: "Travel Time",    value: routeEta,  icon: Clock,       color: "text-white/80", glow: "rgba(255,255,255,0.2)" },
                { label: "Charging Time",  value: "40 min",  icon: Zap,         color: "text-amber-400",glow: "rgba(251,191,36,0.6)"  },
                { label: "Est. Cost",      value: "$15.20",  icon: DollarSign,  color: "text-accent",   glow: "rgba(34,197,94,0.6)"   },
              ].map(stat => (
                <div
                  key={stat.label}
                  className="bg-white/[0.04] rounded-[16px] p-3.5 border border-white/[0.05]"
                >
                  <div className="flex items-center gap-1.5 mb-2">
                    <stat.icon
                      className={`w-3.5 h-3.5 ${stat.color}`}
                      style={{ filter: `drop-shadow(0 0 4px ${stat.glow})` }}
                    />
                    <p className="text-[8px] text-white/35 font-bold uppercase tracking-widest leading-none">{stat.label}</p>
                  </div>
                  <p className="text-lg font-bold text-white tracking-tight">{stat.value}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Conditions */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3">

          {/* Weather */}
          <GlassCard variant="subtle" className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <CloudSun className="w-4 h-4 text-amber-400" />
              <p className="text-[9px] text-white/40 font-bold uppercase tracking-widest">Weather</p>
            </div>
            <p className="text-sm font-bold text-white mb-2">Partly Cloudy</p>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-[10px] text-white/45 font-medium flex items-center gap-1">
                <Thermometer className="w-3 h-3" />72°F
              </span>
              <span className="text-[10px] text-white/45 font-medium flex items-center gap-1">
                <Wind className="w-3 h-3" />8 mph
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_5px_rgba(34,197,94,0.7)]" />
              <span className="text-[9px] text-accent font-bold">+3% range boost</span>
            </div>
          </GlassCard>

          {/* Traffic */}
          <GlassCard variant="subtle" className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <p className="text-[9px] text-white/40 font-bold uppercase tracking-widest">Traffic</p>
            </div>
            <p className="text-sm font-bold text-white mb-2">Moderate</p>
            <div className="flex gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 h-1.5 rounded-full transition-all ${
                    i < 3
                      ? "bg-amber-400 shadow-[0_0_5px_rgba(251,191,36,0.5)]"
                      : "bg-white/10"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_5px_rgba(251,191,36,0.7)]" />
              <span className="text-[9px] text-amber-400 font-bold">+18 min delay</span>
            </div>
          </GlassCard>

        </motion.div>

        {/* Optimize Route */}
        <motion.div variants={itemVariants}>
          <motion.button
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            onClick={handleOptimize}
            disabled={isOptimizing}
            className="w-full py-4 rounded-[20px] border border-primary/30 bg-primary/10 backdrop-blur-xl flex items-center justify-center gap-3 relative overflow-hidden group outline-none transition-all hover:bg-primary/15 disabled:opacity-70"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/8 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
            <motion.div
              animate={isOptimizing ? { rotate: 360 } : { rotate: 0 }}
              transition={isOptimizing ? { duration: 1, repeat: Infinity, ease: "linear" } : { duration: 0 }}
              className="relative z-10"
            >
              <RefreshCw className="w-4 h-4 text-primary" />
            </motion.div>
            <span className="text-sm font-bold text-primary tracking-tight relative z-10">
              {isOptimizing ? "Optimizing Route…" : "Optimize Route"}
            </span>
            {optimized && !isOptimizing && (
              <CircleCheck className="w-4 h-4 text-accent relative z-10" />
            )}
          </motion.button>
        </motion.div>

        {/* Route Timeline */}
        <motion.div variants={itemVariants}>
          <p className="text-[9px] text-white/35 font-bold uppercase tracking-[0.18em] mb-3.5 px-0.5">Route Timeline</p>

          <div className="relative">
            {/* Timeline spine */}
            <div className="absolute left-[19px] top-10 bottom-10 w-px bg-gradient-to-b from-primary/50 via-white/[0.08] to-accent/50 pointer-events-none z-0" />

            <div className="space-y-3">

              {/* Origin */}
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 rounded-full bg-primary border-2 border-primary/70 flex items-center justify-center shrink-0 shadow-[0_0_18px_rgba(37,99,235,0.55)]">
                  <LocateFixed className="w-4 h-4 text-white" />
                </div>
                <GlassCard variant="subtle" className="flex-1 px-4 py-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-white tracking-tight">{fromLocation}</p>
                    <p className="text-[9px] text-white/40 font-bold uppercase tracking-widest mt-0.5">Start · {vehicle.battery}% SoC · 9:00 AM</p>
                  </div>
                  <p className="text-xs font-bold text-white/40">0 mi</p>
                </GlassCard>
              </div>

              {/* Charging Stops */}
              {chargingStops.map((stop) => (
                <div key={stop.id} className="flex items-start gap-3 relative z-10">
                  <div className="w-10 h-10 rounded-full bg-amber-500/15 border-2 border-amber-400/45 flex items-center justify-center shrink-0 shadow-[0_0_14px_rgba(251,191,36,0.25)] mt-0.5">
                    <Zap className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="flex-1">
                    <button
                      onClick={() => toggleStop(stop.id)}
                      className="w-full outline-none"
                    >
                      <GlassCard
                        variant="subtle"
                        className={`px-4 py-3 transition-all text-left ${
                          expandedStop === stop.id
                            ? "border-amber-400/18 shadow-[0_0_18px_rgba(251,191,36,0.08)]"
                            : ""
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-white tracking-tight truncate">{stop.name}</p>
                            <p className="text-[9px] text-white/40 font-bold uppercase tracking-widest mt-0.5">
                              {stop.location} · ETA {stop.eta}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-xs font-bold text-amber-400">{stop.chargingTime}</p>
                            <p className="text-[9px] text-white/35 font-bold mt-0.5">{stop.cost}</p>
                          </div>
                          <motion.div
                            animate={{ rotate: expandedStop === stop.id ? 180 : 0 }}
                            transition={{ type: "spring", stiffness: 360, damping: 26 }}
                          >
                            <ChevronDown className="w-4 h-4 text-white/30 ml-1" />
                          </motion.div>
                        </div>

                        {/* Expanded */}
                        <AnimatePresence initial={false}>
                          {expandedStop === stop.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ type: "spring", stiffness: 280, damping: 30 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-3.5 pt-3.5 border-t border-white/[0.06]">
                                {/* SoC row */}
                                <div className="flex items-center justify-between mb-2.5">
                                  <div className="flex items-center gap-2.5">
                                    <div className="flex items-center gap-1">
                                      <Battery className="w-3.5 h-3.5 text-red-400" />
                                      <span className="text-xs font-bold text-white">{stop.arrivalSoC}%</span>
                                    </div>
                                    <ChevronRight className="w-3 h-3 text-white/25" />
                                    <div className="flex items-center gap-1">
                                      <Battery className="w-3.5 h-3.5 text-accent" />
                                      <span className="text-xs font-bold text-accent">{stop.departureSoC}%</span>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                                    <span className="text-xs font-bold text-white">{stop.rating}</span>
                                  </div>
                                </div>

                                {/* Charge bar */}
                                <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden mb-3">
                                  <div
                                    className="h-full bg-gradient-to-r from-red-500 via-amber-400 to-accent rounded-full"
                                    style={{ width: `${stop.departureSoC}%` }}
                                  />
                                </div>

                                <div className="grid grid-cols-3 gap-2 mb-3">
                                  {[
                                    { label: "Speed",  value: stop.speed,       color: "text-primary"  },
                                    { label: "Time",   value: stop.chargingTime, color: "text-amber-400" },
                                    { label: "Cost",   value: stop.cost,        color: "text-accent"   },
                                  ].map(d => (
                                    <div key={d.label} className="text-center">
                                      <p className="text-[8px] text-white/30 font-bold uppercase tracking-widest mb-0.5">{d.label}</p>
                                      <p className={`text-xs font-bold ${d.color}`}>{d.value}</p>
                                    </div>
                                  ))}
                                </div>

                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_5px_rgba(34,197,94,0.7)] block" />
                                    <span className="text-[9px] text-accent font-bold uppercase tracking-widest">{stop.stalls}</span>
                                  </div>
                                  <span className="text-[9px] text-white/30 font-bold">{stop.legDistance} leg</span>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </GlassCard>
                    </button>
                  </div>
                </div>
              ))}

              {/* Destination */}
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 rounded-full bg-accent border-2 border-accent/70 flex items-center justify-center shrink-0 shadow-[0_0_18px_rgba(34,197,94,0.55)]">
                  <MapPin className="w-4 h-4 text-black" />
                </div>
                <GlassCard
                  variant="subtle"
                  className="flex-1 px-4 py-3 flex items-center justify-between border-accent/12 shadow-[0_0_12px_rgba(34,197,94,0.05)]"
                >
                  <div>
                    <p className="text-sm font-bold text-white tracking-tight">{toLocation}</p>
                    <p className="text-[9px] text-white/40 font-bold uppercase tracking-widest mt-0.5">Arrive · 28% SoC · {routeEta}</p>
                  </div>
                  <p className="text-xs font-bold text-accent">{routeDistance}</p>
                </GlassCard>
              </div>

            </div>
          </div>
        </motion.div>

        {/* Recommended Stations */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between mb-3.5 px-0.5">
            <p className="text-[9px] text-white/35 font-bold uppercase tracking-[0.18em]">Recommended Stations</p>
            <span className="text-[9px] text-primary font-bold uppercase tracking-widest">{chargingStops.length} stops</span>
          </div>

          <div className="space-y-2.5">
            {chargingStops.map((stop, i) => (
              <motion.div
                key={stop.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1, type: "spring", stiffness: 300, damping: 28 }}
              >
                <GlassCard variant="subtle" className="p-4 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-[14px] bg-primary/10 border border-primary/18 flex items-center justify-center shrink-0 relative">
                    <Zap className="w-5 h-5 text-primary" />
                    <span className="absolute -top-1.5 -right-1.5 w-[18px] h-[18px] bg-primary rounded-full flex items-center justify-center text-[8px] font-bold text-white shadow-[0_0_8px_rgba(37,99,235,0.6)]">
                      {i + 1}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-white truncate tracking-tight">{stop.name}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-[9px] text-white/40 font-bold">{stop.speed}</span>
                      <span className="text-white/15 text-xs">·</span>
                      <span className="text-[9px] text-white/40 font-bold">{stop.location}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_4px_rgba(34,197,94,0.7)] block" />
                        <span className="text-[8px] text-accent font-bold uppercase tracking-widest">{stop.stalls}</span>
                      </div>
                      <span className="text-white/10 text-xs">·</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                        <span className="text-[8px] text-white/50 font-bold">{stop.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-bold text-amber-400">{stop.chargingTime}</p>
                    <p className="text-[9px] text-white/35 font-bold mt-0.5">{stop.cost}</p>
                    <p className="text-[9px] text-primary font-bold mt-0.5">ETA {stop.eta}</p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Start Navigation CTA */}
        <motion.div variants={itemVariants} className="pt-2">
          <AnimatePresence initial={false}>
            {isNavigating && <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="mb-3"><GlassCard variant="premium" className="relative overflow-hidden p-4"><div className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-primary/25 blur-3xl" /><div className="relative"><div className="mb-3 flex items-center justify-between"><div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_rgba(34,197,94,0.9)] animate-pulse" /><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent">Navigating</p></div><p className="text-[11px] font-bold text-white">ETA 4:12 PM</p></div><div className="mb-3 flex items-center gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-primary/15"><Navigation className="h-4.5 w-4.5 text-primary" /></div><div className="min-w-0 flex-1"><p className="truncate text-[14px] font-bold text-white">{instruction}</p><p className="mt-0.5 text-[10px] font-medium text-white/42">{remainingDistance} remaining · {routeEta} to destination</p></div></div><div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]"><motion.div animate={{ width: `${routeProgress}%` }} transition={{ type: "spring", stiffness: 130, damping: 24 }} className="h-full rounded-full bg-gradient-to-r from-primary to-accent shadow-[0_0_10px_rgba(37,99,235,0.7)]" /></div></div></GlassCard></motion.div>}
          </AnimatePresence>
          <div className="relative rounded-[22px] bg-gradient-to-b from-[#60a5fa] via-primary to-accent p-[1.5px] shadow-[0_0_40px_rgba(37,99,235,0.5),0_16px_40px_rgba(0,0,0,0.55)]">
            <motion.button whileTap={{ scale: 0.97 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} onClick={isNavigating ? endNavigation : startNavigation} disabled={isStartingNavigation} aria-busy={isStartingNavigation} className="relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-[21px] py-4 outline-none animated-gradient-bg"><div className="pointer-events-none absolute left-10 right-10 top-0 h-[42%] rounded-full bg-white/18 blur-[10px]" /><motion.div animate={{ rotate: isNavigating ? 0 : 360 }} transition={{ duration: 6, repeat: isNavigating ? 0 : Infinity, ease: "linear" }} className="pointer-events-none absolute inset-0 rounded-[21px] border border-white/10 border-t-white/30" /><div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 shadow-[0_2px_8px_rgba(0,0,0,0.3)]">{isNavigating ? <X className="h-4 w-4 text-white" /> : isStartingNavigation ? <RefreshCw className="h-4 w-4 animate-spin text-white" /> : <Play className="h-4 w-4 fill-white text-white" />}</div><span className="relative z-10 text-base font-bold tracking-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">{isNavigating ? "End Navigation" : isStartingNavigation ? "Starting…" : "Start Navigation"}</span><div className="relative z-10 rounded-full bg-white/20 px-3 py-1 shadow-inner"><span className="text-[9px] font-bold uppercase tracking-widest text-white">{isNavigating ? "Navigating..." : routeEta}</span></div></motion.button>
          </div>
        </motion.div>

      </div>

      {modalRoot && createPortal(
        <AnimatePresence>
          {showDestinationSheet && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-[200] isolate flex touch-none items-end bg-black/52 px-4 pointer-events-auto backdrop-blur-[8px]" onClick={() => setShowDestinationSheet(false)}>
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", stiffness: 300, damping: 30 }} onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label="Choose destination" className="relative flex max-h-[76%] w-full touch-auto flex-col overflow-hidden rounded-t-[32px] border border-white/[0.10] bg-gradient-to-b from-white/[0.08] via-[#0a1020]/88 to-[#070b16]/94 shadow-[0_-18px_52px_rgba(0,0,0,0.58),inset_0_1px_1px_rgba(255,255,255,0.14)] backdrop-blur-[48px]">
              <SheetHeader onBack={() => setShowDestinationSheet(false)} query={destinationQuery} onQuery={setDestinationQuery} placeholder="Search destinations" />
              <div className="min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain px-5 pb-[calc(44px+env(safe-area-inset-bottom))] scrollbar-hide">
                {destinationQuery ? <DestinationSection title="Matching destinations"><DestinationList locations={matchingDestinations} onSelect={selectDestination} />{matchingDestinations.length === 0 && <button type="button" onClick={() => selectDestination({ name: destinationQuery.trim(), distance: "18 mi", eta: "32 min", type: "recent" })} className="flex min-h-[60px] w-full items-center gap-3 rounded-[18px] border border-white/[0.06] bg-white/[0.025] px-3 text-left transition-colors hover:bg-white/[0.05]"><div className="flex h-9 w-9 items-center justify-center rounded-[12px] border border-white/[0.07] bg-white/[0.04]"><Search className="h-4 w-4 text-primary" /></div><div className="min-w-0 flex-1"><p className="truncate text-[12px] font-bold text-white">Use “{destinationQuery.trim()}”</p><p className="mt-0.5 text-[9px] font-medium text-white/38">Estimated 18 mi · 32 min</p></div><ChevronRight className="h-4 w-4 text-white/28" /></button>}</DestinationSection> : <><DestinationSection title="Home & Work"><div className="grid grid-cols-2 gap-2">{favoriteLocations.map((location) => <DestinationShortcut key={location.name} location={location} onSelect={selectDestination} />)}</div></DestinationSection><DestinationSection title="Recent Locations"><DestinationList locations={recentLocations} onSelect={selectDestination} /></DestinationSection><DestinationSection title="Nearby Charging Stations"><DestinationList locations={nearbyStations} onSelect={selectDestination} station /></DestinationSection><DestinationSection title="Saved Favorites"><DestinationList locations={savedFavorites} onSelect={selectDestination} favorite /></DestinationSection></>}
              </div>
            </motion.div>
          </motion.div>
          )}
          {showFromSheet && <FromLocationSheet currentLocation={fromLocation} query={fromQuery} onQuery={setFromQuery} onClose={() => setShowFromSheet(false)} onSelect={selectFromLocation} />}
        </AnimatePresence>,
        modalRoot,
      )}

      <AnimatePresence>
        {isNavigating && <NavigationMode destination={toLocation} eta={routeEta} remainingDistance={remainingDistance} instruction={instruction} progress={routeProgress} onEnd={endNavigation} />}
      </AnimatePresence>
    </motion.div>
  );
}


type DestinationOption = typeof destinationOptions[number];

function DestinationSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="mb-5"><p className="mb-2 text-[9px] font-bold uppercase tracking-[0.16em] text-white/36">{title}</p>{children}</section>;
}

function DestinationShortcut({ location, onSelect }: { location: DestinationOption; onSelect: (location: DestinationOption) => void }) {
  const Icon = location.type === "home" ? Home : Briefcase;
  return <button type="button" onClick={() => onSelect(location)} className="flex min-h-16 w-full items-center gap-3 rounded-[16px] border border-white/[0.07] bg-white/[0.04] px-3 text-left transition-colors hover:bg-white/[0.07] active:bg-white/[0.10]"><div className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-primary/12"><Icon className="h-4 w-4 text-primary" /></div><div className="min-w-0"><p className="text-[12px] font-bold text-white">{location.type === "home" ? "Home" : "Work"}</p><p className="mt-0.5 truncate text-[9px] font-medium text-white/38">{location.distance} · {location.eta}</p></div></button>;
}

function DestinationList({ locations, onSelect, station = false, favorite = false }: { locations: DestinationOption[]; onSelect: (location: DestinationOption) => void; station?: boolean; favorite?: boolean }) {
  return <div className="overflow-hidden rounded-[18px] border border-white/[0.06] bg-white/[0.025]">{locations.map((location, index) => <div key={location.name}><button type="button" onClick={() => onSelect(location)} className="flex min-h-[60px] w-full items-center gap-3 px-3 text-left transition-colors hover:bg-white/[0.05] active:bg-white/[0.09]"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] border border-white/[0.07] bg-white/[0.04]">{favorite ? <Heart className="h-4 w-4 fill-primary text-primary" /> : station ? <Zap className="h-4 w-4 text-accent" /> : <MapPin className="h-4 w-4 text-accent" />}</div><div className="min-w-0 flex-1"><p className="truncate text-[12px] font-bold text-white">{location.name}</p><p className="mt-0.5 text-[9px] font-medium text-white/38">{location.distance} · {location.eta} away</p></div><ChevronRight className="h-4 w-4 shrink-0 text-white/28" /></button>{index < locations.length - 1 && <div className="ml-[60px] h-px bg-white/[0.05]" />}</div>)}</div>;
}


function FromLocationSheet({ currentLocation, query, onQuery, onClose, onSelect }: { currentLocation: string; query: string; onQuery: (query: string) => void; onClose: () => void; onSelect: (location: string) => void }) {
  const choices = ["Current Location · Chicago, IL", "Home · 1248 W Lake St", "Work · Voltline HQ"];
  const matches = choices.filter((choice) => choice.toLowerCase().includes(query.trim().toLowerCase()));
  return <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-[200] isolate flex touch-none items-end bg-black/52 px-4 pointer-events-auto backdrop-blur-[8px]" onClick={onClose}><motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", stiffness: 300, damping: 30 }} onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label="Select starting location" className="relative flex max-h-[76%] w-full touch-auto flex-col overflow-hidden rounded-t-[32px] border border-white/[0.10] bg-gradient-to-b from-white/[0.08] via-[#0a1020]/88 to-[#070b16]/94 shadow-[0_-18px_52px_rgba(0,0,0,0.58),inset_0_1px_1px_rgba(255,255,255,0.14)] backdrop-blur-[48px]"><SheetHeader onBack={onClose} query={query} onQuery={onQuery} placeholder="Search starting points" /><div className="min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain px-5 pb-[calc(44px+env(safe-area-inset-bottom))] scrollbar-hide"><DestinationSection title={query ? "Matching locations" : "Saved locations"}><div className="overflow-hidden rounded-[18px] border border-white/[0.06] bg-white/[0.025]">{matches.map((choice, index) => <div key={choice}><button type="button" onClick={() => onSelect(choice.replace("Current Location · ", ""))} className="flex min-h-[60px] w-full items-center gap-3 px-3 text-left transition-colors hover:bg-white/[0.05] active:bg-white/[0.09]"><div className="flex h-9 w-9 items-center justify-center rounded-[12px] border border-white/[0.07] bg-white/[0.04]">{choice.startsWith("Current") ? <LocateFixed className="h-4 w-4 text-primary" /> : choice.startsWith("Home") ? <Home className="h-4 w-4 text-primary" /> : <Briefcase className="h-4 w-4 text-primary" />}</div><div className="min-w-0 flex-1"><p className="truncate text-[12px] font-bold text-white">{choice.startsWith("Current") ? "Current Location" : choice.startsWith("Home") ? "Home" : "Work"}</p><p className="mt-0.5 truncate text-[9px] font-medium text-white/38">{choice.startsWith("Current") ? currentLocation : choice}</p></div><ChevronRight className="h-4 w-4 text-white/28" /></button>{index < matches.length - 1 && <div className="ml-[60px] h-px bg-white/[0.05]" />}</div>)}{matches.length === 0 && <p className="px-4 py-6 text-center text-[11px] font-medium text-white/40">No saved locations found</p>}</div></DestinationSection></div></motion.div></motion.div>;
}

function SheetHeader({ onBack, query, onQuery, placeholder }: { onBack: () => void; query: string; onQuery: (query: string) => void; placeholder: string }) {
  return (
    <div className="shrink-0 px-5 pt-3">
      <div className="mx-auto h-1 w-10 rounded-full bg-white/[0.22] shadow-[0_1px_1px_rgba(255,255,255,0.18)]" />
      <div className="mt-2 flex h-10 items-center">
        <button type="button" onClick={onBack} aria-label="Back to trip planner" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.08] text-white/70 liquid-glass-subtle"><ArrowLeft className="h-4.5 w-4.5" /></button>
      </div>
      <label className="mb-4 mt-3 flex h-12 items-center gap-3 rounded-[16px] border border-white/[0.10] bg-white/[0.05] px-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] focus-within:border-primary/55"><Search className="h-4 w-4 shrink-0 text-primary" /><input autoFocus aria-label={placeholder} value={query} onChange={(event) => onQuery(event.target.value)} placeholder={placeholder} className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-white outline-none placeholder:text-white/35" />{query && <button type="button" onClick={() => onQuery("")} aria-label="Clear search" className="flex h-8 w-8 items-center justify-center rounded-full text-white/45"><X className="h-4 w-4" /></button>}</label>
    </div>
  );
}

function NavigationMode({ destination: _destination, eta, remainingDistance, instruction, progress, onEnd }: { destination: string; eta: string; remainingDistance: string; instruction: string; progress: number; onEnd: () => void }) {
  const routePoints = [
    { x: 178, y: 706 }, { x: 180, y: 625 }, { x: 166, y: 549 }, { x: 190, y: 462 },
    { x: 187, y: 374 }, { x: 226, y: 289 }, { x: 226, y: 196 }, { x: 264, y: 78 },
  ];
  const routePosition = (progress / 100) * (routePoints.length - 1);
  const segment = Math.min(routePoints.length - 2, Math.floor(routePosition));
  const segmentProgress = routePosition - segment;
  const point = {
    x: routePoints[segment].x + (routePoints[segment + 1].x - routePoints[segment].x) * segmentProgress,
    y: routePoints[segment].y + (routePoints[segment + 1].y - routePoints[segment].y) * segmentProgress,
  };
  const heading = Math.atan2(routePoints[segment + 1].y - routePoints[segment].y, routePoints[segment + 1].x - routePoints[segment].x) * 180 / Math.PI + 90;
  const arrivalBattery = Math.max(21, Math.round(48 - progress * 0.08));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.02 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.015 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="absolute inset-0 z-[120] isolate overflow-hidden bg-[#071119]"
      aria-label="Live navigation"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_62%_8%,rgba(36,96,142,0.3),transparent_38%),linear-gradient(180deg,#102633_0%,#0d202c_52%,#09151f_100%)]" />

      <div className="absolute inset-0 origin-bottom [transform:perspective(1100px)_rotateX(6deg)_scale(1.065)]">
        <svg viewBox="0 0 360 760" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="ev-route" x1="0" y1="1" x2="0.45" y2="0"><stop offset="0" stopColor="#1764ff" /><stop offset="0.55" stopColor="#23a6ff" /><stop offset="1" stopColor="#8cddff" /></linearGradient>
            <linearGradient id="water" x1="0" x2="1"><stop stopColor="#123c59" /><stop offset="1" stopColor="#0b2840" /></linearGradient>
            <filter id="route-light" x="-40%" y="-20%" width="180%" height="140%"><feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>

          <rect width="360" height="760" fill="#172b36" />
          <path d="M-10 14 C51 34 100 21 143 42 C190 65 215 95 268 85 C305 78 330 57 370 69 L370 -8 L-10 -8 Z" fill="url(#water)" />
          <path d="M-8 17 C49 37 100 24 141 46 C187 71 217 98 270 89 C307 82 333 59 368 72" fill="none" stroke="#60a6c2" strokeOpacity="0.34" />
          <path d="M-6 292 C40 272 91 287 126 317 C161 347 195 352 238 331 C282 310 321 308 366 330 L366 480 C314 493 278 508 247 533 C208 565 170 563 124 539 C82 517 32 513 -6 533 Z" fill="#174430" fillOpacity="0.68" />
          <path d="M-7 294 C40 274 88 286 125 319 C163 351 195 355 240 332 C281 312 321 311 368 333" fill="none" stroke="#6bb776" strokeOpacity="0.28" strokeWidth="1.2" />

          <g fill="#203946" stroke="#476271" strokeOpacity="0.58" strokeWidth="0.8">
            <path d="M10 124 L74 112 L95 166 L19 180 Z" /><path d="M105 142 L153 130 L177 182 L118 196 Z" />
            <path d="M237 125 L311 107 L337 161 L258 181 Z" /><path d="M292 220 L354 204 L374 260 L306 278 Z" />
            <path d="M14 402 L82 385 L106 443 L26 462 Z" /><path d="M102 482 L153 468 L179 531 L117 547 Z" />
            <path d="M263 426 L329 409 L349 470 L278 488 Z" /><path d="M226 555 L294 538 L315 601 L240 619 Z" />
            <path d="M18 608 L98 588 L121 661 L32 683 Z" /><path d="M260 654 L342 633 L365 706 L276 728 Z" />
          </g>
          <g fill="#304c59" opacity="0.86">
            <rect x="25" y="132" width="16" height="26" rx="2" /><rect x="48" y="126" width="19" height="28" rx="2" /><rect x="123" y="150" width="19" height="28" rx="2" />
            <rect x="266" y="137" width="22" height="30" rx="2" /><rect x="294" y="125" width="15" height="26" rx="2" /><rect x="311" y="230" width="21" height="26" rx="2" />
            <rect x="31" y="413" width="22" height="30" rx="2" /><rect x="59" y="402" width="14" height="26" rx="2" /><rect x="279" y="436" width="23" height="28" rx="2" />
            <rect x="252" y="565" width="18" height="27" rx="2" /><rect x="44" y="619" width="22" height="32" rx="2" />
          </g>
          <g fill="#2e6b42" opacity="0.88"><circle cx="42" cy="348" r="7" /><circle cx="58" cy="336" r="9" /><circle cx="75" cy="355" r="7" /><circle cx="299" cy="363" r="8" /><circle cx="315" cy="377" r="10" /><circle cx="329" cy="358" r="7" /><circle cx="102" cy="306" r="6" /></g>

          <g fill="none" strokeLinecap="round">
            <path d="M-14 704 C41 682 90 660 145 630 C191 606 237 588 374 601" stroke="#718894" strokeWidth="23" /><path d="M-14 704 C41 682 90 660 145 630 C191 606 237 588 374 601" stroke="#e6eff1" strokeOpacity="0.8" strokeWidth="15" />
            <path d="M16 226 C72 238 112 217 149 179 C181 146 214 147 259 169 C297 188 331 179 375 148" stroke="#7b929d" strokeWidth="17" /><path d="M16 226 C72 238 112 217 149 179 C181 146 214 147 259 169 C297 188 331 179 375 148" stroke="#edf4f5" strokeOpacity="0.75" strokeWidth="9" />
            <path d="M76 770 C83 696 136 648 165 577 C190 514 168 468 190 407 C211 350 223 313 226 262 C230 205 247 141 278 54" stroke="#6d8693" strokeWidth="28" /><path d="M76 770 C83 696 136 648 165 577 C190 514 168 468 190 407 C211 350 223 313 226 262 C230 205 247 141 278 54" stroke="#eef4f5" strokeOpacity="0.82" strokeWidth="19" />
            <path d="M-6 476 C52 468 101 454 146 420 C193 386 254 371 370 385" stroke="#d4e1e5" strokeOpacity="0.7" strokeWidth="7" />
            <path d="M66 93 C112 115 160 117 204 98 C246 80 287 88 358 113" stroke="#d4e1e5" strokeOpacity="0.62" strokeWidth="7" />
          </g>
          <g fill="none" stroke="#aabcc4" strokeOpacity="0.86" strokeWidth="1.4" strokeDasharray="8 10"><path d="M76 770 C83 696 136 648 165 577 C190 514 168 468 190 407 C211 350 223 313 226 262 C230 205 247 141 278 54" /><path d="M-14 704 C41 682 90 660 145 630 C191 606 237 588 374 601" /></g>
          <g fill="none" strokeLinecap="round" strokeWidth="7"><path d="M103 652 C123 642 143 632 160 622" stroke="#34c778" /><path d="M181 530 C191 503 194 478 187 453" stroke="#ffb44c" /><path d="M188 443 C194 421 204 395 211 372" stroke="#ff6262" /><path d="M222 295 C225 273 227 247 230 221" stroke="#34c778" /></g>

          <g fill="#dce8e9" opacity="0.8"><circle cx="165" cy="577" r="9" /><circle cx="190" cy="407" r="9" /><circle cx="226" cy="262" r="9" /></g>
          <g fontFamily="system-ui" fontWeight="700" letterSpacing="1.1" fill="#a5bbc2" opacity="0.74"><text x="23" y="279" fontSize="8">WILLOW PARK</text><text x="269" y="302" fontSize="8">RIVER DISTRICT</text><text x="269" y="92" fontSize="8">CENTRAL</text></g>
          <g transform="translate(257 292)"><circle r="14" fill="#091722" stroke="#63dca2" strokeWidth="1.5" /><path d="M-3 -8 H4 L1 0 H6 L-5 10 L-2 2 H-7 Z" fill="#63dca2" /></g>
          <g transform="translate(117 496)"><circle r="14" fill="#091722" stroke="#63dca2" strokeWidth="1.5" /><path d="M-3 -8 H4 L1 0 H6 L-5 10 L-2 2 H-7 Z" fill="#63dca2" /></g>

          <path d="M178 720 C180 677 181 649 180 625 C178 595 164 568 166 549 C170 516 193 485 190 462 C188 425 181 400 187 374 C196 340 220 314 226 289 C232 258 223 227 226 196 C232 158 246 111 264 78" fill="none" stroke="#075cf6" strokeOpacity="0.32" strokeWidth="23" filter="url(#route-light)" />
          <path d="M178 720 C180 677 181 649 180 625 C178 595 164 568 166 549 C170 516 193 485 190 462 C188 425 181 400 187 374 C196 340 220 314 226 289 C232 258 223 227 226 196 C232 158 246 111 264 78" fill="none" stroke="#ddecff" strokeOpacity="0.7" strokeWidth="13" />
          <path d="M178 720 C180 677 181 649 180 625 C178 595 164 568 166 549 C170 516 193 485 190 462 C188 425 181 400 187 374 C196 340 220 314 226 289 C232 258 223 227 226 196 C232 158 246 111 264 78" fill="none" stroke="url(#ev-route)" strokeWidth="8" />

          <g transform="translate(264 78)"><circle r="18" fill="#0b1d29" fillOpacity="0.9" /><path d="M0 -12 L10 -6 V7 L0 13 L-10 7 V-6 Z" fill="#ecf8ff" stroke="#1e8eff" strokeWidth="2" /><path d="M-4 -4 H4 V6 H-4 Z" fill="#1f78e6" /></g>
          <motion.g initial={false} animate={{ x: point.x, y: point.y, rotate: heading }} transition={{ type: "spring", stiffness: 80, damping: 18, mass: 0.82 }}>
            <ellipse cy="15" rx="16" ry="7" fill="rgba(0,0,0,0.38)" /><path d="M0 -19 L11 -9 L13 8 Q0 19 -13 8 L-11 -9 Z" fill="#f7fbff" stroke="#1163dc" strokeWidth="3" /><path d="M-7 -8 L7 -8 L10 3 L-10 3 Z" fill="#164cb8" /><path d="M-10 6 H10" stroke="#dcefff" strokeWidth="2" opacity="0.9" /><circle cx="-9" cy="10" r="3" fill="#071119" /><circle cx="9" cy="10" r="3" fill="#071119" />
          </motion.g>
        </svg>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#071119]/82 to-transparent" />

      <div className="absolute left-4 right-4 top-[calc(44px+env(safe-area-inset-top))] z-10 flex items-center gap-2.5">
        <button type="button" onClick={onEnd} aria-label="Return to trip planner" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-[#09131e]/82 text-white/82 shadow-[0_9px_22px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-2xl"><ArrowLeft className="h-4.5 w-4.5" /></button>
        <div className="grid min-w-0 flex-1 grid-cols-[1.35fr_0.75fr_0.7fr_0.65fr] overflow-hidden rounded-[20px] border border-white/[0.12] bg-[#09131e]/84 shadow-[0_9px_22px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-2xl">
          <div className="min-w-0 px-3 py-2.5"><p className="truncate text-[10px] font-bold uppercase tracking-[0.11em] text-white">I-55 South</p><p className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-white/38">Current road</p></div>
          <div className="border-l border-white/[0.08] px-2 py-2.5 text-center"><p className="text-[11px] font-bold text-primary">{eta}</p><p className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-white/38">ETA</p></div>
          <div className="border-l border-white/[0.08] px-2 py-2.5 text-center"><p className="text-[11px] font-bold text-white">{remainingDistance}</p><p className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-white/38">Distance</p></div>
          <div className="border-l border-white/[0.08] px-2 py-2.5 text-center"><p className="text-[11px] font-bold text-accent">48%</p><p className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-white/38">Battery</p></div>
        </div>
      </div>

      <div className="absolute bottom-[calc(18px+env(safe-area-inset-bottom))] left-4 right-4 z-10">
        <GlassCard variant="premium" className="relative overflow-hidden rounded-[26px] border-white/[0.13] p-4 shadow-[0_18px_48px_rgba(0,0,0,0.64),inset_0_1px_0_rgba(255,255,255,0.12)]">
          <div className="pointer-events-none absolute -right-7 -top-8 h-28 w-28 rounded-full bg-primary/28 blur-3xl" />
          <div className="relative"><div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/[0.24]" />
            <div className="flex items-center gap-4"><div className="flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-[22px] border border-primary/35 bg-primary/18 text-primary shadow-[0_0_24px_rgba(37,99,235,0.28)]"><CornerUpRight className="h-10 w-10" /></div><div className="min-w-0 flex-1"><p className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/44">Next turn · 300 m</p><p className="mt-1 truncate text-[20px] font-bold tracking-[-0.25px] text-white">{instruction}</p></div></div>
            <div className="mt-4 flex items-center justify-between border-t border-white/[0.09] pt-3"><div><p className="text-[8px] font-bold uppercase tracking-[0.1em] text-white/35">ETA</p><p className="mt-1 text-[14px] font-bold text-white">4:12 PM</p></div><div className="text-right"><p className="text-[8px] font-bold uppercase tracking-[0.1em] text-white/35">Arrival battery</p><p className="mt-1 flex items-center justify-end gap-1 text-[14px] font-bold text-accent"><Battery className="h-3.5 w-3.5" />{arrivalBattery}%</p></div></div>
            <div className="mt-3 flex items-center justify-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white/40"><ChevronDown className="h-3.5 w-3.5 rotate-180" />Swipe for details</div>
          </div>
        </GlassCard>
      </div>
    </motion.div>
  );
}

