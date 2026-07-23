import { motion } from "motion/react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Zap, BatteryCharging, TrendingUp, Users } from "lucide-react";
import { GlassCard } from "../../components/ui/glass-card";

const sessionData = [
  { day: 'Mon', sessions: 1200 },
  { day: 'Tue', sessions: 1400 },
  { day: 'Wed', sessions: 1100 },
  { day: 'Thu', sessions: 1600 },
  { day: 'Fri', sessions: 1900 },
  { day: 'Sat', sessions: 2200 },
  { day: 'Sun', sessions: 2400 },
];

const connectorData = [
  { name: 'CCS', value: 65, color: '#2563EB' },
  { name: 'Tesla (NACS)', value: 25, color: '#ef4444' },
  { name: 'CHAdeMO', value: 5, color: '#eab308' },
  { name: 'Level 2', value: 5, color: '#22C55E' },
];

export function DesktopAnalytics() {
  const container: any = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const item: any = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.4 } }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8 max-w-[1400px] mx-auto pb-12">
      <motion.div variants={item}>
        <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Analytics Overview</h2>
        <p className="text-sm text-white/50 font-medium">Deep dive into network performance, user growth, and connector utilization.</p>
      </motion.div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div variants={item}><KPI title="Total Dispensed" value="45.2 GWh" trend="+12.5%" trendUp={true} icon={Zap} color="text-primary" bg="bg-primary/20" /></motion.div>
        <motion.div variants={item}><KPI title="Active Users" value="124,592" trend="+8.2%" trendUp={true} icon={Users} color="text-accent" bg="bg-accent/20" /></motion.div>
        <motion.div variants={item}><KPI title="Carbon Offset" value="8,240 Tons" trend="+15.3%" trendUp={true} icon={TrendingUp} color="text-emerald-400" bg="bg-emerald-400/20" /></motion.div>
        <motion.div variants={item}><KPI title="Peak Load" value="2.8 MW" trend="-2.1%" trendUp={false} icon={BatteryCharging} color="text-amber-400" bg="bg-amber-400/20" /></motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar Chart: Weekly Sessions */}
        <motion.div variants={item} className="lg:col-span-2">
          <GlassCard variant="default" className="p-8 h-full flex flex-col">
            <h3 className="text-lg font-bold text-white mb-6 tracking-tight">Charging Sessions (Weekly)</h3>
            <div className="flex-1 w-full min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sessionData}>
                  <CartesianGrid key="grid" strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis key="x-axis" dataKey="day" stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis key="y-axis" stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
                  <RechartsTooltip key="tooltip" cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: 'rgba(5,8,22,0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '16px', color: '#fff', backdropFilter: 'blur(20px)' }} />
                  <Bar key="bar" dataKey="sessions" fill="#2563EB" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>

        {/* Pie Chart: Connector Types */}
        <motion.div variants={item}>
          <GlassCard variant="default" className="p-8 h-full flex flex-col">
            <h3 className="text-lg font-bold text-white mb-6 tracking-tight">Connector Utilization</h3>
            <div className="flex-1 relative min-h-[250px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie key="pie" data={connectorData} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={5} dataKey="value" stroke="none">
                    {connectorData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip key="tooltip" contentStyle={{ backgroundColor: 'rgba(5,8,22,0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '16px', color: '#fff', backdropFilter: 'blur(20px)' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-3xl font-bold text-white tracking-tighter drop-shadow-md">100%</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
              {connectorData.map(d => (
                <div key={d.name} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: d.color }} />
                  <span className="text-xs font-semibold text-white/60 tracking-wide">{d.name} <span className="text-white ml-1">{d.value}%</span></span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  );
}

function KPI({ title, value, trend, trendUp, icon: Icon, color, bg }: any) {
  return (
    <GlassCard variant="interactive" className="p-6 relative overflow-hidden group">
      <div className={`absolute -top-10 -right-10 w-40 h-40 ${bg} rounded-full blur-[50px] opacity-40 group-hover:opacity-100 transition-opacity duration-500`} />
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className={`w-14 h-14 rounded-[18px] flex items-center justify-center liquid-glass ${color}`}>
          <Icon className="w-6 h-6 drop-shadow-md" />
        </div>
        <div className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm ${trendUp ? 'bg-accent/15 text-accent border border-accent/20' : 'bg-destructive/15 text-destructive border border-destructive/20'}`}>
          {trend}
        </div>
      </div>
      <div className="relative z-10">
        <h4 className="text-4xl font-bold tracking-tighter text-white mb-1 drop-shadow-sm">{value}</h4>
        <p className="text-xs text-white/50 font-bold uppercase tracking-widest">{title}</p>
      </div>
    </GlassCard>
  );
}
