import { motion } from "motion/react";
import { MapPin, Zap, ChevronRight, CreditCard, Power, TrendingUp, Leaf, Star, Route } from "lucide-react";
import { Link } from "react-router";
import { GlassCard } from "../../components/ui/glass-card";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 18) return "Good Afternoon";
  return "Good Evening";
}

export function MobileHome() {
  const containerVariants: any = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } }
  };
  const itemVariants: any = {
    hidden: { opacity: 0, y: 24, scale: 0.96 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 28 } }
  };

  const socPercent = 68;
  const socSegments = 10;

  return (
    <motion.div
      variants={containerVariants} initial="hidden" animate="show"
      className="flex flex-col min-h-full bg-transparent relative"
    >
      {/* ── Background Image ── */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1777287001067-fa52a250c654?q=80&w=1080"
            alt="Premium EV Charging Station"
            className="w-full h-full object-cover"
          />
          {/* Layered dark overlay & blur */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-[6px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
        </motion.div>
      </div>

      {/* ── Header ── */}
      <header className="pt-16 px-6 pb-4 relative z-10">
        <div className="absolute top-0 right-0 w-[380px] h-[380px] bg-primary/15 blur-[130px] rounded-full pointer-events-none" />

        <motion.div variants={itemVariants} className="flex justify-between items-center mb-6 relative z-10">
          <div>
            <p className="text-[10px] text-white/40 font-bold uppercase tracking-[0.18em] mb-1">{getGreeting()}</p>
            <h1 className="text-[28px] font-bold text-white tracking-[-0.5px] leading-tight">Alex's BMW i4</h1>
          </div>
          <Link to="/app/profile" className="relative outline-none">
            <div className="w-12 h-12 rounded-full animated-gradient-bg p-[1.5px] shadow-[0_0_20px_rgba(37,99,235,0.35)]">
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                <span className="text-base font-bold text-white/90">A</span>
              </div>
            </div>
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-accent rounded-full border-2 border-background shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
          </Link>
        </motion.div>

        {/* ── State-of-Charge Hero ── */}
        <motion.div variants={itemVariants}>
          <GlassCard variant="premium" className="p-6 relative overflow-hidden bg-gradient-to-br from-primary/10 to-transparent">
            {/* Decorative glow orb */}
            <div className="absolute -top-10 -right-10 w-60 h-60 bg-primary/20 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-accent/15 rounded-full blur-[60px] pointer-events-none" />
            
            {/* Soft glass reflection */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />

            {/* Status indicator & Battery Icon */}
            <div className="flex justify-between items-center mb-8 relative z-10">
              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-full shadow-inner">
                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
                <span className="text-[10px] text-white/80 font-bold uppercase tracking-widest">Ready</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
                <Zap className="w-5 h-5 text-accent" />
              </div>
            </div>

            {/* SoC data row */}
            <div className="flex justify-between items-end relative z-10 mb-6">
              <div>
                <p className="text-[9px] text-white/50 font-bold uppercase tracking-[0.16em] mb-1">State of Charge</p>
                <div className="flex items-baseline gap-1.5">
                  <motion.span
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, type: "spring", bounce: 0.5 }}
                    className="text-[64px] font-bold text-white tracking-[-2px] leading-none"
                  >
                    {socPercent}
                  </motion.span>
                  <span className="text-2xl text-accent font-bold drop-shadow-[0_0_12px_rgba(34,197,94,0.6)] mb-2">%</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[9px] text-white/50 font-bold uppercase tracking-[0.16em] mb-1">Est. Range</p>
                <span className="text-2xl font-bold text-white">214 <span className="text-xs text-white/50 font-medium">mi</span></span>
                <p className="text-[9px] text-white/40 font-bold uppercase tracking-widest mt-1.5">~4h 10m full</p>
              </div>
            </div>

            {/* Segmented progress bar */}
            <div className="flex gap-1 h-2.5 relative z-10">
              {[...Array(socSegments)].map((_, i) => {
                const filled = i < Math.floor(socPercent / 10);
                const partial = i === Math.floor(socPercent / 10);
                const partialW = `${(socPercent % 10) * 10}%`;
                return (
                  <div key={i} className="flex-1 bg-white/[0.06] rounded-full overflow-hidden shadow-inner">
                    {filled && (
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ delay: 0.15 + i * 0.08, type: "spring", stiffness: 200, damping: 20 }}
                        className="h-full bg-accent shadow-[0_0_10px_rgba(34,197,94,0.7)] rounded-full"
                      />
                    )}
                    {partial && (
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: partialW }}
                        transition={{ delay: 0.75, type: "spring", stiffness: 200, damping: 20 }}
                        className="h-full bg-accent/80 shadow-[0_0_8px_rgba(34,197,94,0.5)] rounded-full"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </motion.div>
      </header>

      {/* ── Stats Row ── */}
      <motion.div variants={itemVariants} className="px-6 mb-5 relative z-10">
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Sessions", value: "24", unit: "this month", icon: Zap, color: "text-primary" },
            { label: "Energy", value: "512", unit: "kWh total", icon: TrendingUp, color: "text-white/80" },
            { label: "CO₂ Saved", value: "204", unit: "kg offset", icon: Leaf, color: "text-accent" },
          ].map((stat) => (
            <GlassCard key={stat.label} variant="subtle" className="p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
              <div>
                <p className="text-base font-bold text-white tracking-tight leading-none">{stat.value}</p>
                <p className="text-[9px] text-white/40 font-bold uppercase tracking-widest mt-0.5">{stat.unit}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      {/* ── Main content ── */}
      <div className="px-6 space-y-5 pb-0 relative z-10">
        {/* Quick Actions */}
        <motion.div variants={itemVariants}>
          <div className="grid grid-cols-2 gap-3">
            <Link to="/app/map" className="block outline-none">
              <GlassCard variant="interactive" className="p-4 flex flex-col items-center justify-center gap-3 min-h-[100px]">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-blue-600 rounded-[16px] flex items-center justify-center shadow-[0_0_18px_rgba(37,99,235,0.45)] relative overflow-hidden">
                  <div className="absolute inset-0 bg-white/25 blur-[8px] -translate-y-4 rounded-full" />
                  <MapPin className="w-5 h-5 text-white relative z-10" />
                </div>
                <div className="text-center">
                  <span className="text-sm font-bold text-white tracking-tight block">Find Chargers</span>
                  <span className="text-[9px] text-white/40 font-bold uppercase tracking-widest">4 nearby</span>
                </div>
              </GlassCard>
            </Link>

            <Link to="/app/charging" className="block outline-none">
              <GlassCard variant="interactive" className="p-4 flex flex-col items-center justify-center gap-3 min-h-[100px]">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-emerald-600 rounded-[16px] flex items-center justify-center shadow-[0_0_18px_rgba(34,197,94,0.45)] relative overflow-hidden">
                  <div className="absolute inset-0 bg-white/25 blur-[8px] -translate-y-4 rounded-full" />
                  <Power className="w-5 h-5 text-white relative z-10" />
                </div>
                <div className="text-center">
                  <span className="text-sm font-bold text-white tracking-tight block">Auto-Charge</span>
                  <span className="text-[9px] text-white/40 font-bold uppercase tracking-widest">Smart mode on</span>
                </div>
              </GlassCard>
            </Link>
          </div>
        </motion.div>

        {/* Smart Trip Planner */}
        <motion.div variants={itemVariants}>
          <Link to="/app/trip-planner" className="block outline-none">
            <GlassCard variant="interactive" className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#6366f1] to-primary rounded-[16px] flex items-center justify-center shadow-[0_0_18px_rgba(99,102,241,0.45)] relative overflow-hidden shrink-0">
                <div className="absolute inset-0 bg-white/20 blur-[8px] -translate-y-4 rounded-full" />
                <Route className="w-5 h-5 text-white relative z-10" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-sm font-bold text-white tracking-tight block">Smart Trip Planner</span>
                <span className="text-[9px] text-white/40 font-bold uppercase tracking-widest">AI-optimized charging stops</span>
              </div>
              <ChevronRight className="w-4 h-4 text-white/25 shrink-0" />
            </GlassCard>
          </Link>
        </motion.div>

        {/* Nearest Station */}
        <motion.div variants={itemVariants}>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.18em]">Nearest Superhub</h3>
            <Link to="/app/map" className="text-[10px] text-primary font-bold flex items-center gap-0.5 tracking-widest hover:text-white transition-colors uppercase outline-none">
              Map <ChevronRight className="w-3 h-3" />
            </Link>
          </div>

          <GlassCard variant="subtle" className="p-5 cursor-pointer group hover:bg-white/[0.03] transition-colors">
            <div className="flex justify-between items-start mb-5">
              <div>
                <h4 className="font-bold text-white text-lg mb-1 tracking-tight">Voltline Downtown</h4>
                <p className="text-xs text-white/50 flex items-center gap-1.5 font-medium">
                  <MapPin className="w-3 h-3" /> 1.2 mi away · 4 min
                </p>
              </div>
              <div className="bg-accent/10 text-accent px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-widest uppercase border border-accent/20 shadow-[0_0_12px_rgba(34,197,94,0.12)]">
                4/8 Free
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/[0.05]">
              <div className="flex flex-col gap-1">
                <p className="text-[9px] text-white/40 uppercase tracking-widest font-bold">Speed</p>
                <div className="flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-primary" />
                  <p className="text-sm font-bold text-white">350 kW</p>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[9px] text-white/40 uppercase tracking-widest font-bold">Rate</p>
                <div className="flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-white/50" />
                  <p className="text-sm font-bold text-white">$0.42/kWh</p>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[9px] text-white/40 uppercase tracking-widest font-bold">Rating</p>
                <div className="flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <p className="text-sm font-bold text-white">4.8</p>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Recent Sessions */}
        <motion.div variants={itemVariants}>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.18em]">Recent Sessions</h3>
            <Link to="/app/wallet" className="text-[10px] text-primary font-bold tracking-widest hover:text-white transition-colors uppercase outline-none">
              View All
            </Link>
          </div>

          <div className="space-y-2.5">
            {[
              { station: "Target Center Hub", time: "Today, 10:42 AM", kWh: "42 kWh", cost: "$14.20", pct: "+28%" },
              { station: "Mall of America", time: "Oct 12, 6:15 PM", kWh: "68 kWh", cost: "$22.80", pct: "+45%" },
            ].map((s, i) => (
              <GlassCard key={i} variant="subtle" className="p-4 flex items-center gap-4 cursor-pointer hover:bg-white/[0.03] transition-colors">
                <div className="w-10 h-10 rounded-[14px] liquid-glass flex items-center justify-center shrink-0">
                  <Zap className="w-4.5 h-4.5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white truncate tracking-tight">{s.station}</p>
                  <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-0.5">{s.time}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-white">{s.cost}</p>
                  <p className="text-[10px] text-accent font-bold">{s.kWh}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
