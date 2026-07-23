import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Zap, Activity, Users, BatteryCharging, ArrowUpRight, TrendingUp, TrendingDown, AlertTriangle, CheckCircle2, Circle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { GlassCard } from "../../components/ui/glass-card";

const chartData = [
  { name: "00:00", kW: 2400, sessions: 48 },
  { name: "04:00", kW: 1398, sessions: 28 },
  { name: "08:00", kW: 4800, sessions: 96 },
  { name: "12:00", kW: 8908, sessions: 178 },
  { name: "14:00", kW: 9600, sessions: 192 },
  { name: "16:00", kW: 6800, sessions: 136 },
  { name: "20:00", kW: 4300, sessions: 86 },
  { name: "24:00", kW: 3800, sessions: 76 },
];

function useAnimatedCounter(target: number, duration = 1800) {
  const [value, setValue] = useState(0);
  const startTime = useRef<number | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    startTime.current = null;
    const frame = (ts: number) => {
      if (!startTime.current) startTime.current = ts;
      const elapsed = ts - startTime.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Math.round(target * eased));
      if (progress < 1) rafRef.current = requestAnimationFrame(frame);
    };
    rafRef.current = requestAnimationFrame(frame);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [target, duration]);

  return value;
}

const liveFeed = [
  { id: 1, station: "Target Center, MN", user: "Model 3 · JD4892", type: "Started", time: "2 min ago", status: "active" },
  { id: 2, station: "Mall of America", user: "Rivian R1T · KP1204", type: "Completed", time: "12 min ago", status: "complete" },
  { id: 3, station: "I-35 Rest Stop", user: "Ioniq 5 · MR8821", type: "Started", time: "18 min ago", status: "active" },
  { id: 4, station: "Downtown Hub B4", user: "Polestar 2 · SF3345", type: "Fault", time: "24 min ago", status: "error" },
  { id: 5, station: "Westside Plaza", user: "Mach-E · GT6612", type: "Completed", time: "32 min ago", status: "complete" },
];

const stations = [
  { name: "Target Center Superhub", connectors: "8/12", status: "Optimal", load: "840 kW", uptime: "99.9%", online: true },
  { name: "Mall of America East", connectors: "4/8", status: "Optimal", load: "320 kW", uptime: "99.7%", online: true },
  { name: "I-35 Rest Stop North", connectors: "6/6", status: "High Load", load: "750 kW", uptime: "100%", online: true, warning: true },
  { name: "Downtown Underground", connectors: "0/4", status: "Offline", load: "0 kW", uptime: "82.1%", online: false },
];

export function DashboardHome() {
  const power = useAnimatedCounter(1240, 1600);
  const sessions = useAnimatedCounter(482, 1800);
  const revenue = useAnimatedCounter(12450, 2000);
  const uptime = useAnimatedCounter(9998, 1400);

  return (
    <div className="space-y-7 max-w-[1440px] mx-auto pb-8">

      {/* Fault alert banner */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-4 bg-amber-500/8 border border-amber-500/20 rounded-[18px] px-6 py-4"
      >
        <div className="w-9 h-9 bg-amber-500/15 border border-amber-500/25 rounded-full flex items-center justify-center shrink-0">
          <AlertTriangle className="w-4.5 h-4.5 text-amber-400" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-white tracking-tight">Station Fault Detected</p>
          <p className="text-xs text-white/50 font-medium">Downtown Hub Connector B4 is offline. Auto-failover in progress.</p>
        </div>
        <button className="text-xs text-amber-400 font-bold uppercase tracking-widest hover:text-white transition-colors whitespace-nowrap">
          Investigate →
        </button>
      </motion.div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <MetricCard
          title="Power Delivered" value={`${(power / 1000).toFixed(2)} MW`}
          trend="+14.2%" trendUp icon={Zap} color="text-accent" bg="bg-accent/12"
          delay={0.05}
        />
        <MetricCard
          title="Active Sessions" value={String(sessions)}
          trend="+5.4%" trendUp icon={Activity} color="text-primary" bg="bg-primary/12"
          delay={0.1}
        />
        <MetricCard
          title="Revenue (24h)" value={`$${revenue.toLocaleString()}`}
          trend="+22.1%" trendUp icon={TrendingUp} color="text-white" bg="bg-white/8"
          delay={0.15}
        />
        <MetricCard
          title="Network Uptime" value={`${(uptime / 100).toFixed(2)}%`}
          trend="-0.01%" trendUp={false} icon={BatteryCharging} color="text-emerald-400" bg="bg-emerald-400/10"
          delay={0.2}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Main Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-2"
        >
          <GlassCard variant="default" className="p-6 h-full flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-base font-bold text-white tracking-tight">Network Power Load</h3>
                <p className="text-xs text-white/40 font-medium mt-0.5">kW delivered across all stations · 24h</p>
              </div>
              <select className="bg-white/[0.04] border border-white/[0.08] rounded-xl px-3 py-2 text-xs text-white outline-none focus:ring-1 focus:ring-primary/40 font-medium cursor-pointer">
                <option value="24h">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
              </select>
            </div>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
                  <defs>
                    <linearGradient id="kWGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="sessGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22C55E" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.3)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "rgba(3,5,12,0.95)", borderColor: "rgba(255,255,255,0.08)", borderRadius: "14px", backdropFilter: "blur(20px)" }}
                    itemStyle={{ color: "#fff", fontSize: 12 }}
                    labelStyle={{ color: "rgba(255,255,255,0.5)", fontSize: 11, marginBottom: 4 }}
                    formatter={(v: any, name: string) => [name === "kW" ? `${(v / 1000).toFixed(1)} MW` : v, name === "kW" ? "Load" : "Sessions"]}
                  />
                  <Area type="monotone" dataKey="kW" stroke="#2563EB" strokeWidth={2.5} fillOpacity={1} fill="url(#kWGrad)" dot={false} />
                  <Area type="monotone" dataKey="sessions" stroke="#22C55E" strokeWidth={1.5} fillOpacity={1} fill="url(#sessGrad)" dot={false} strokeDasharray="4 3" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            {/* Legend */}
            <div className="flex items-center gap-6 mt-4 pt-4 border-t border-white/[0.05]">
              <div className="flex items-center gap-2">
                <div className="w-5 h-0.5 bg-primary rounded-full" />
                <span className="text-xs text-white/40 font-medium">Power Load</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-0.5 bg-accent rounded-full border-dashed" style={{ borderTop: "1.5px dashed #22C55E" }} />
                <span className="text-xs text-white/40 font-medium">Sessions</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Live Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlassCard variant="default" className="p-6 h-full flex flex-col">
            <div className="flex justify-between items-center mb-5">
              <div>
                <h3 className="text-base font-bold text-white tracking-tight">Live Feed</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <motion.div
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_6px_rgba(34,197,94,0.8)]"
                  />
                  <p className="text-[10px] text-accent font-bold uppercase tracking-widest">Real-time</p>
                </div>
              </div>
              <button className="text-xs text-primary font-bold flex items-center gap-1 hover:text-white transition-colors">
                All Events <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-1 flex-1">
              {liveFeed.map((event, i) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 + i * 0.06 }}
                  className="flex gap-3 items-start p-3 hover:bg-white/[0.04] rounded-[14px] transition-colors cursor-pointer"
                >
                  <div className={`w-2 h-2 mt-[5px] rounded-full flex-shrink-0 ${
                    event.status === "error" ? "bg-destructive shadow-[0_0_6px_rgba(239,68,68,0.8)]" :
                    event.status === "active" ? "bg-primary shadow-[0_0_6px_rgba(37,99,235,0.8)]" :
                    "bg-accent shadow-[0_0_6px_rgba(34,197,94,0.8)]"
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-white truncate tracking-tight">{event.station}</p>
                    <p className="text-xs text-white/40 truncate font-medium mt-0.5">{event.user} · {event.type}</p>
                  </div>
                  <span className="text-[10px] text-white/30 whitespace-nowrap font-medium mt-0.5">{event.time}</span>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Station Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <GlassCard variant="default" className="overflow-hidden">
          <div className="p-6 border-b border-white/[0.05] flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">Station Status</h3>
              <p className="text-xs text-white/35 font-medium mt-0.5">{stations.filter(s => s.online).length}/{stations.length} stations online</p>
            </div>
            <button className="bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-white px-4 py-2 rounded-[12px] text-xs font-bold transition-colors tracking-wide">
              Export Report
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/[0.03] text-white/30 text-[10px] uppercase tracking-[0.14em]">
                  <th className="p-4 font-bold pl-6">Location</th>
                  <th className="p-4 font-bold">Connectors</th>
                  <th className="p-4 font-bold">Status</th>
                  <th className="p-4 font-bold">Current Load</th>
                  <th className="p-4 font-bold">Uptime</th>
                  <th className="p-4 font-bold">Action</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-white/[0.04]">
                {stations.map((row, i) => (
                  <motion.tr
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 + i * 0.05 }}
                    className="hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="p-4 pl-6 font-bold text-white tracking-tight">{row.name}</td>
                    <td className="p-4 text-white/50 font-medium">{row.connectors}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {row.online
                          ? row.warning
                            ? <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                            : <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                          : <Circle className="w-3.5 h-3.5 text-white/25" />
                        }
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                          !row.online ? "bg-white/[0.04] text-white/35 border border-white/[0.06]" :
                          row.warning ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                          "bg-accent/10 text-accent border border-accent/15"
                        }`}>
                          {row.status}
                        </span>
                      </div>
                    </td>
                    <td className="p-4 text-white/50 font-medium">{row.load}</td>
                    <td className="p-4">
                      <span className={`text-xs font-bold ${row.uptime.startsWith("9") ? "text-white/60" : "text-destructive"}`}>
                        {row.uptime}
                      </span>
                    </td>
                    <td className="p-4">
                      <button className="text-primary hover:text-white transition-colors text-xs font-bold tracking-wide">
                        Manage →
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}

function MetricCard({ title, value, trend, trendUp, icon: Icon, color, bg, delay = 0 }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <GlassCard variant="interactive" className="p-6 relative overflow-hidden group h-full">
        <div className={`absolute -top-8 -right-8 w-36 h-36 ${bg} rounded-full blur-[50px] opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />
        <div className="flex justify-between items-start mb-5 relative z-10">
          <div className={`w-12 h-12 rounded-[16px] flex items-center justify-center liquid-glass ${color} shrink-0`}>
            <Icon className="w-5.5 h-5.5 drop-shadow-md" />
          </div>
          <div className={`px-2.5 py-1.5 rounded-[10px] text-[10px] font-bold flex items-center gap-1 border ${
            trendUp
              ? "bg-accent/10 text-accent border-accent/15"
              : "bg-destructive/10 text-destructive border-destructive/15"
          }`}>
            {trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trend}
          </div>
        </div>
        <div className="relative z-10">
          <h4 className="text-3xl font-bold tracking-tight text-white mb-1 drop-shadow-sm">{value}</h4>
          <p className="text-[10px] text-white/40 font-bold uppercase tracking-[0.14em]">{title}</p>
        </div>
      </GlassCard>
    </motion.div>
  );
}
