import { motion } from "motion/react";
import { Bell, Settings, Ticket, UserCircle, Save, LifeBuoy, Mail, ShieldCheck, KeyRound, LogOut, Pencil, BadgeCheck, Building2, CalendarDays, Zap } from "lucide-react";
import { GlassCard } from "../../components/ui/glass-card";

export function DesktopSupport() {
  const tickets = [
    { id: "TCK-1042", subject: "Station #4 Offline", user: "Maintenance Bot", priority: "High", status: "Open" },
    { id: "TCK-1043", subject: "Billing Issue - Double Charge", user: "Alex Rivera", priority: "Medium", status: "In Progress" },
    { id: "TCK-1044", subject: "Cable Damaged at Mall of America", user: "Sarah Chen", priority: "Urgent", status: "Open" },
  ];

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
      <motion.div variants={item} className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Support Tickets</h2>
          <p className="text-sm text-white/50 font-medium">Manage incoming driver issues and maintenance alerts.</p>
        </div>
        <button className="bg-primary text-white rounded-[16px] px-6 py-3 text-sm font-bold shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:bg-primary/90 transition-all active:scale-95">Create Ticket</button>
      </motion.div>

      <div className="grid grid-cols-1 gap-4">
        {tickets.map(t => (
          <motion.div variants={item} key={t.id}>
            <GlassCard variant="interactive" className="group flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
              <div className={`w-14 h-14 rounded-[18px] flex items-center justify-center flex-shrink-0 shadow-lg ${t.priority === 'Urgent' ? 'bg-destructive/20 text-destructive' : t.priority === 'High' ? 'bg-amber-400/20 text-amber-400' : 'bg-primary/20 text-primary'}`}>
                <LifeBuoy className="w-7 h-7 drop-shadow-md" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <h4 className="text-xl font-bold text-white tracking-tight group-hover:text-primary transition-colors">{t.subject}</h4>
                  <span className="bg-white/5 border border-white/10 text-[10px] px-2.5 py-1 rounded-lg text-white/50 font-mono tracking-widest">{t.id}</span>
                </div>
                <p className="text-sm text-white/50 font-medium">Reported by: <span className="text-white/80 font-bold">{t.user}</span></p>
              </div>
              <div className="text-left sm:text-right">
                <span className={`inline-flex px-3.5 py-1.5 rounded-lg text-[10px] font-bold tracking-widest uppercase border ${t.status === 'Open' ? 'bg-white/10 text-white border-white/20' : 'bg-accent/10 text-accent border-accent/20'}`}>{t.status}</span>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}


export function DesktopNetworkMap() {
  const stations = [
    { name: "Downtown Hub", x: "28%", y: "42%", status: "Available", stalls: "6 / 8 free" },
    { name: "Westside Plaza", x: "62%", y: "28%", status: "Available", stalls: "4 / 6 free" },
    { name: "Target Center", x: "48%", y: "65%", status: "Busy", stalls: "2 / 12 free" },
    { name: "East Mall Hub", x: "78%", y: "58%", status: "Offline", stalls: "Maintenance" },
  ];
  return <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 260, damping: 28 }} className="mx-auto max-w-[1400px] space-y-6 pb-12"><div><h2 className="text-3xl font-bold tracking-tight text-white">Network Map</h2><p className="mt-2 text-sm font-medium text-white/50">Live availability across the Voltline charging network.</p></div><GlassCard variant="default" className="relative h-[520px] overflow-hidden"><div className="absolute inset-0 bg-[#080c18]" />{[16, 32, 48, 64, 80].map((position) => <div key={`h-${position}`} className="absolute left-0 right-0 h-px bg-white/[0.04]" style={{ top: `${position}%` }} />)}{[14, 30, 46, 62, 78].map((position) => <div key={`v-${position}`} className="absolute bottom-0 top-0 w-px bg-white/[0.04]" style={{ left: `${position}%` }} />)}<div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_42%,rgba(37,99,235,0.16),transparent_18%),radial-gradient(circle_at_62%_28%,rgba(34,197,94,0.12),transparent_16%)]" />{stations.map((station) => <div key={station.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: station.x, top: station.y }}><div className={`flex h-12 w-12 items-center justify-center rounded-full border-2 shadow-[0_10px_26px_rgba(0,0,0,0.38)] ${station.status === "Available" ? "border-accent/50 bg-accent text-black" : station.status === "Busy" ? "border-amber-300/50 bg-amber-400 text-[#1b1300]" : "border-white/[0.16] bg-[#141a2a] text-white/45"}`}><Zap className="h-5 w-5 fill-current" /></div><div className="mt-2 min-w-[132px] rounded-[14px] border border-white/[0.10] bg-[#0a1020]/88 px-3 py-2 shadow-[0_10px_24px_rgba(0,0,0,0.36)] backdrop-blur-xl"><p className="truncate text-xs font-bold text-white">{station.name}</p><p className={`mt-1 text-[10px] font-bold ${station.status === "Available" ? "text-accent" : station.status === "Busy" ? "text-amber-300" : "text-white/40"}`}>{station.stalls}</p></div></div>)}<div className="absolute bottom-5 left-5 flex items-center gap-4 rounded-[16px] border border-white/[0.10] bg-[#0a1020]/82 px-4 py-3 text-[11px] font-bold shadow-[0_10px_26px_rgba(0,0,0,0.35)] backdrop-blur-xl"><span className="flex items-center gap-2 text-accent"><i className="h-2.5 w-2.5 rounded-full bg-accent" />Available</span><span className="flex items-center gap-2 text-amber-300"><i className="h-2.5 w-2.5 rounded-full bg-amber-400" />Busy</span><span className="flex items-center gap-2 text-white/45"><i className="h-2.5 w-2.5 rounded-full bg-white/25" />Offline</span></div></GlassCard></motion.div>;
}

export function DesktopSettings() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", bounce: 0.4 }} className="space-y-6 max-w-[800px] mx-auto pb-12">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Platform Settings</h2>
        <p className="text-sm text-white/50 font-medium">Configure global application behavior and API keys.</p>
      </div>

      <GlassCard variant="default" className="p-10 space-y-10">
        <section>
          <h3 className="text-xl font-bold text-white mb-6 tracking-tight">Pricing Configuration</h3>
          <div className="space-y-5">
            <div>
              <label className="text-xs font-bold text-white/60 uppercase tracking-widest block mb-3">Default Base Rate ($/kWh)</label>
              <input type="text" defaultValue="0.42" className="w-full liquid-glass-subtle rounded-[16px] px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium text-lg shadow-inner" />
            </div>
            <div>
              <label className="text-xs font-bold text-white/60 uppercase tracking-widest block mb-3">Idle Fee ($/min after 15m grace)</label>
              <input type="text" defaultValue="1.00" className="w-full liquid-glass-subtle rounded-[16px] px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium text-lg shadow-inner" />
            </div>
          </div>
        </section>

        <hr className="border-white/[0.06]" />

        <section>
          <h3 className="text-xl font-bold text-white mb-6 tracking-tight">Integrations</h3>
          <div className="space-y-5">
            <div>
              <label className="text-xs font-bold text-white/60 uppercase tracking-widest block mb-3">Stripe Secret Key</label>
              <input type="password" defaultValue="sk_test_123456789" className="w-full liquid-glass-subtle rounded-[16px] px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium text-lg shadow-inner font-mono tracking-widest" />
            </div>
          </div>
        </section>

        <div className="flex justify-end pt-6 border-t border-white/[0.06]">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="bg-primary text-white font-bold rounded-[16px] px-8 py-4 flex items-center gap-3 shadow-[0_0_30px_rgba(37,99,235,0.4)]">
            <Save className="w-5 h-5" /> Save Changes
          </motion.button>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export function DesktopNotifications() {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center justify-center h-[70vh]">
      <GlassCard variant="subtle" className="p-12 text-center max-w-md">
        <Bell className="w-20 h-20 text-primary mx-auto mb-6 opacity-80 drop-shadow-[0_0_15px_rgba(37,99,235,0.5)]" />
        <h2 className="text-3xl font-bold mb-3 text-white tracking-tight">System Alerts</h2>
        <p className="text-white/60 font-medium">All systems operational. No critical alerts or maintenance required at this time.</p>
      </GlassCard>
    </motion.div>
  );
}

export function DesktopProfile() {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 260, damping: 28 }} className="mx-auto max-w-[1100px] space-y-6 pb-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><h2 className="text-3xl font-bold tracking-tight text-white">Admin Profile</h2><p className="mt-2 text-sm font-medium text-white/50">Manage your administrator account, security, and access details.</p></div>
        <button className="flex h-11 items-center gap-2 rounded-[16px] bg-primary px-5 text-sm font-bold text-white shadow-[0_0_20px_rgba(37,99,235,0.35)] transition-colors hover:bg-primary/90"><Pencil className="h-4 w-4" />Edit Profile</button>
      </div>

      <GlassCard variant="default" className="relative overflow-hidden p-8">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-primary/15 blur-[80px]" />
        <div className="relative flex items-center gap-6"><div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent p-[2px] shadow-[0_0_28px_rgba(37,99,235,0.38)]"><div className="flex h-full w-full items-center justify-center rounded-full bg-background text-[32px] font-bold text-white">SA</div></div><div className="min-w-0 flex-1"><div className="flex items-center gap-2"><h3 className="text-2xl font-bold tracking-tight text-white">System Admin</h3><BadgeCheck className="h-5 w-5 text-primary" /></div><p className="mt-1 text-sm font-medium text-white/55">admin@voltline.com</p><div className="mt-4 flex items-center gap-2"><span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-primary">Platform Administrator</span><span className="flex items-center gap-1.5 text-[11px] font-bold text-accent"><span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_rgba(34,197,94,0.7)]" />Active</span></div></div></div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
        <GlassCard variant="default" className="overflow-hidden p-6"><div className="mb-5"><h3 className="text-lg font-bold text-white">Account information</h3><p className="mt-1 text-xs font-medium text-white/40">Administrator profile and organization details.</p></div><div className="divide-y divide-white/[0.06]"><ProfileRow icon={Mail} label="Email address" value="admin@voltline.com" /><ProfileRow icon={ShieldCheck} label="Role" value="Platform Administrator" /><ProfileRow icon={Building2} label="Organization" value="Voltline Mobility" /><ProfileRow icon={CalendarDays} label="Member since" value="October 12, 2022" /></div></GlassCard>
        <div className="space-y-6"><GlassCard variant="default" className="p-6"><div className="flex h-11 w-11 items-center justify-center rounded-[14px] border border-accent/20 bg-accent/10 text-accent"><ShieldCheck className="h-5 w-5" /></div><h3 className="mt-5 text-lg font-bold text-white">Account security</h3><p className="mt-2 text-xs font-medium leading-relaxed text-white/45">Two-factor authentication is active and sign-in protection is enabled.</p><button className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-[14px] border border-white/[0.10] text-sm font-bold text-white/75 transition-colors hover:bg-white/[0.05]"><KeyRound className="h-4 w-4" />Change Password</button></GlassCard><GlassCard variant="subtle" className="p-6"><h3 className="text-base font-bold text-white">Session status</h3><div className="mt-4 flex items-center justify-between"><span className="text-xs font-medium text-white/45">Current session</span><span className="rounded-full border border-accent/20 bg-accent/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-accent">Secure</span></div><button className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-[14px] border border-destructive/20 bg-destructive/10 text-sm font-bold text-destructive transition-colors hover:bg-destructive/15"><LogOut className="h-4 w-4" />Log Out</button></GlassCard></div>
      </div>
    </motion.div>
  );
}

function ProfileRow({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return <div className="flex min-h-[68px] items-center gap-4 py-3 first:pt-0 last:pb-0"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] border border-white/[0.07] bg-white/[0.04] text-white/65"><Icon className="h-4.5 w-4.5" /></div><div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/38">{label}</p><p className="mt-1 truncate text-sm font-bold text-white">{value}</p></div></div>;
}
