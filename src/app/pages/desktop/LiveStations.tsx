import { motion } from "motion/react";
import { Zap, AlertTriangle, CheckCircle2, Search, SlidersHorizontal, BatteryCharging, ChevronRight } from "lucide-react";
import { GlassCard } from "../../components/ui/glass-card";

const mockStations = [
  { id: 1, name: "Target Center Superhub", location: "Minneapolis, MN", status: "Optimal", active: 8, total: 12, load: "840 kW", online: true },
  { id: 2, name: "Mall of America East", location: "Bloomington, MN", status: "Optimal", active: 4, total: 8, load: "320 kW", online: true },
  { id: 3, name: "I-35 Rest Stop North", location: "Forest Lake, MN", status: "High Load", active: 6, total: 6, load: "750 kW", online: true, warning: true },
  { id: 4, name: "Downtown Underground", location: "St. Paul, MN", status: "Offline", active: 0, total: 4, load: "0 kW", online: false },
  { id: 5, name: "Westside Plaza", location: "Edina, MN", status: "Optimal", active: 2, total: 6, load: "150 kW", online: true },
  { id: 6, name: "Airport Terminal 1", location: "MSP Airport", status: "High Load", active: 9, total: 10, load: "1.1 MW", online: true, warning: true },
];

export function LiveStations() {
  const container: any = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const item: any = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.4 } }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 max-w-[1400px] mx-auto pb-12">
      <motion.div variants={item} className="flex justify-between items-end mb-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Live Stations</h2>
          <p className="text-sm text-white/50 font-medium">Monitor real-time status across the network.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input 
              type="text" 
              placeholder="Search stations..." 
              className="liquid-glass-subtle rounded-[16px] pl-11 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50 w-72 transition-all placeholder:text-white/40 shadow-inner"
            />
          </div>
          <button className="liquid-glass-subtle rounded-[16px] p-3 text-white/60 hover:text-white transition-colors cursor-pointer">
            <SlidersHorizontal className="w-5 h-5" />
          </button>
          <button className="bg-primary hover:bg-primary/90 text-white rounded-[16px] px-6 py-3 text-sm font-bold transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] active:scale-95 cursor-pointer">
            Add Station
          </button>
        </div>
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard variant="interactive" className="p-6 flex items-center gap-5 group">
          <div className="w-14 h-14 rounded-[16px] liquid-glass bg-accent/10 flex items-center justify-center text-accent shadow-[0_0_15px_rgba(34,197,94,0.3)]">
            <CheckCircle2 className="w-7 h-7 drop-shadow-md" />
          </div>
          <div>
            <p className="text-3xl font-bold text-white tracking-tight group-hover:scale-105 transition-transform origin-left">42</p>
            <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest mt-1">Stations Online</p>
          </div>
        </GlassCard>
        <GlassCard variant="interactive" className="p-6 flex items-center gap-5 group">
          <div className="w-14 h-14 rounded-[16px] liquid-glass bg-amber-400/10 flex items-center justify-center text-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.3)]">
            <Zap className="w-7 h-7 drop-shadow-md" />
          </div>
          <div>
            <p className="text-3xl font-bold text-white tracking-tight group-hover:scale-105 transition-transform origin-left">12</p>
            <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest mt-1">High Load (&gt;80%)</p>
          </div>
        </GlassCard>
        <GlassCard variant="interactive" className="p-6 flex items-center gap-5 group">
          <div className="w-14 h-14 rounded-[16px] liquid-glass bg-destructive/10 flex items-center justify-center text-destructive shadow-[0_0_15px_rgba(239,68,68,0.3)]">
            <AlertTriangle className="w-7 h-7 drop-shadow-md" />
          </div>
          <div>
            <p className="text-3xl font-bold text-white tracking-tight group-hover:scale-105 transition-transform origin-left">3</p>
            <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest mt-1">Offline / Fault</p>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div variants={item}>
        <GlassCard variant="default" className="overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/[0.02] border-b border-white/[0.08]">
                  <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest pl-8">Station Name</th>
                  <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest">Location</th>
                  <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest">Status</th>
                  <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest">Usage</th>
                  <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest">Current Load</th>
                  <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest pr-8 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-white/[0.04]">
                {mockStations.map((station) => {
                  const usagePercent = (station.active / station.total) * 100;
                  return (
                    <tr key={station.id} className="hover:bg-white/[0.04] transition-colors duration-300 group cursor-pointer">
                      <td className="p-5 pl-8">
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center liquid-glass ${station.online ? 'text-primary shadow-[0_0_10px_rgba(37,99,235,0.3)]' : 'text-white/40'}`}>
                            <BatteryCharging className="w-5 h-5 drop-shadow-sm" />
                          </div>
                          <span className="font-bold text-white tracking-tight group-hover:text-primary transition-colors">{station.name}</span>
                        </div>
                      </td>
                      <td className="p-5 text-white/60 font-medium">{station.location}</td>
                      <td className="p-5">
                        <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-widest uppercase border shadow-inner ${
                          !station.online 
                            ? 'text-destructive bg-destructive/10 border-destructive/20 shadow-[0_0_10px_rgba(239,68,68,0.1)]' 
                            : station.warning 
                              ? 'text-amber-400 bg-amber-400/10 border-amber-400/20 shadow-[0_0_10px_rgba(251,191,36,0.1)]' 
                              : 'text-accent bg-accent/10 border-accent/20 shadow-[0_0_10px_rgba(34,197,94,0.1)]'
                        }`}>
                          {station.status}
                        </span>
                      </td>
                      <td className="p-5">
                        <div className="flex items-center gap-4">
                          <span className="text-white/70 font-bold w-12">{station.active}/{station.total}</span>
                          <div className="w-28 h-2.5 liquid-glass-subtle rounded-full overflow-hidden shadow-[inset_0_1px_4px_rgba(0,0,0,0.5)]">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${usagePercent}%` }}
                              transition={{ duration: 1.5, type: "spring", bounce: 0.2 }}
                              className={`h-full rounded-full ${station.warning ? 'bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.8)]' : 'bg-primary shadow-[0_0_10px_rgba(37,99,235,0.8)]'}`} 
                            />
                          </div>
                        </div>
                      </td>
                      <td className="p-5 font-bold text-white tracking-tight">{station.load}</td>
                      <td className="p-5 pr-8 text-right">
                        <button className="w-8 h-8 rounded-full liquid-glass inline-flex items-center justify-center text-white/50 group-hover:text-white group-hover:bg-white/10 transition-all shadow-sm">
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}
