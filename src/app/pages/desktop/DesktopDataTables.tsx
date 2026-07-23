import { Users, Car, CreditCard, DollarSign, Download, Search, CheckCircle2, XCircle, ChevronRight, TrendingUp, Zap, BarChart3, FileText, MapPin, ArrowUpRight } from "lucide-react";
import { GlassCard } from "../../components/ui/glass-card";
import { motion } from "motion/react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

function TableLayout({ title, description, actions, children }: any) {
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
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2">{title}</h2>
          <p className="text-sm text-white/50 font-medium">{description}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="liquid-glass-subtle rounded-[16px] pl-11 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50 w-72 transition-all placeholder:text-white/40 shadow-inner"
            />
          </div>
          {actions}
        </div>
      </motion.div>
      <motion.div variants={item}>
        <GlassCard variant="default" className="overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            {children}
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}

export function DesktopUsers() {
  const users = [
    { id: "USR-001", name: "Alex Rivera", email: "alex@example.com", status: "Active", joined: "Oct 12, 2025", sessions: 42 },
    { id: "USR-002", name: "Sarah Chen", email: "sarah@example.com", status: "Active", joined: "Nov 01, 2025", sessions: 18 },
    { id: "USR-003", name: "Mike Johnson", email: "mike@example.com", status: "Suspended", joined: "Jan 15, 2026", sessions: 0 },
    { id: "USR-004", name: "Emily Davis", email: "emily@example.com", status: "Active", joined: "Mar 22, 2026", sessions: 104 },
  ];

  return (
    <TableLayout 
      title="User Management" 
      description="Manage platform users, roles, and account statuses." 
      actions={<button className="bg-primary text-white rounded-[16px] px-6 py-3 text-sm font-bold shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:bg-primary/90 transition-all active:scale-95">Export CSV</button>}
    >
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-white/[0.02] border-b border-white/[0.08]">
            <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest pl-8">User</th>
            <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest">Status</th>
            <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest">Joined Date</th>
            <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest">Total Sessions</th>
            <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest text-right pr-8">Action</th>
          </tr>
        </thead>
        <tbody className="text-sm divide-y divide-white/[0.04]">
          {users.map(u => (
            <tr key={u.id} className="hover:bg-white/[0.03] transition-colors group cursor-pointer">
              <td className="p-5 pl-8">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center p-[2px] shadow-lg">
                    <div className="w-full h-full bg-background rounded-full flex items-center justify-center text-sm font-bold text-white">{u.name.charAt(0)}</div>
                  </div>
                  <div>
                    <p className="font-bold text-white tracking-tight">{u.name}</p>
                    <p className="text-xs text-white/50 font-medium">{u.email}</p>
                  </div>
                </div>
              </td>
              <td className="p-5">
                <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-widest uppercase border ${u.status === 'Active' ? 'bg-accent/10 text-accent border-accent/20 shadow-[0_0_10px_rgba(34,197,94,0.1)]' : 'bg-destructive/10 text-destructive border-destructive/20 shadow-[0_0_10px_rgba(239,68,68,0.1)]'}`}>{u.status}</span>
              </td>
              <td className="p-5 text-white/60 font-medium">{u.joined}</td>
              <td className="p-5 font-bold text-white">{u.sessions}</td>
              <td className="p-5 text-right pr-8">
                 <button className="w-8 h-8 rounded-full liquid-glass-subtle inline-flex items-center justify-center text-white/50 group-hover:text-white transition-colors shadow-sm">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </TableLayout>
  );
}

export function DesktopVehicles() {
  const vehicles = [
    { vin: "5YJ3E1EA5LF...", user: "Alex Rivera", model: "Tesla Model 3", battery: "Good (98%)", lastCharge: "Today, 10:42 AM" },
    { vin: "1G1RD6E4XLU...", user: "Sarah Chen", model: "Chevy Bolt EV", battery: "Fair (82%)", lastCharge: "Yesterday" },
    { vin: "WBY1Z2C54KF...", user: "Emily Davis", model: "BMW i4", battery: "Excellent (100%)", lastCharge: "2 hrs ago" },
  ];

  return (
    <TableLayout title="Registered Vehicles" description="Monitor registered EVs and battery health diagnostics.">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-white/[0.02] border-b border-white/[0.08]">
            <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest pl-8">Vehicle Model</th>
            <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest">Owner</th>
            <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest">VIN (Partial)</th>
            <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest">Battery Health</th>
            <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest">Last Charge</th>
          </tr>
        </thead>
        <tbody className="text-sm divide-y divide-white/[0.04]">
          {vehicles.map(v => (
            <tr key={v.vin} className="hover:bg-white/[0.03] transition-colors cursor-pointer group">
              <td className="p-5 pl-8 font-bold text-white tracking-tight">{v.model}</td>
              <td className="p-5 text-white/60 font-medium">{v.user}</td>
              <td className="p-5 font-mono text-white/40 text-xs">{v.vin}</td>
              <td className="p-5">
                <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-widest uppercase border ${v.battery.includes('Good') || v.battery.includes('Excellent') ? 'text-accent bg-accent/10 border-accent/20' : 'text-amber-400 bg-amber-400/10 border-amber-400/20'}`}>{v.battery}</span>
              </td>
              <td className="p-5 text-white/60 font-medium">{v.lastCharge}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </TableLayout>
  );
}

export function DesktopPayments() {
  const payments = [
    { id: "TX-9901", user: "Alex Rivera", amount: "$14.20", status: "Success", method: "Apple Pay", date: "Oct 24, 10:45 AM" },
    { id: "TX-9902", user: "Sarah Chen", amount: "$8.50", status: "Success", method: "•••• 4242", date: "Oct 24, 09:12 AM" },
    { id: "TX-9903", user: "Mike Johnson", amount: "$22.00", status: "Failed", method: "•••• 1234", date: "Oct 23, 16:30 PM" },
  ];

  return (
    <TableLayout title="Payment Ledger" description="Real-time transaction processing and ledger history.">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-white/[0.02] border-b border-white/[0.08]">
            <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest pl-8">Transaction ID</th>
            <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest">User</th>
            <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest">Amount</th>
            <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest">Status</th>
            <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest">Method</th>
            <th className="p-5 font-bold text-xs text-white/40 uppercase tracking-widest">Date</th>
          </tr>
        </thead>
        <tbody className="text-sm divide-y divide-white/[0.04]">
          {payments.map(p => (
            <tr key={p.id} className="hover:bg-white/[0.03] transition-colors cursor-pointer group">
              <td className="p-5 pl-8 font-mono text-white/40 text-xs">{p.id}</td>
              <td className="p-5 font-bold text-white tracking-tight">{p.user}</td>
              <td className="p-5 font-bold text-white text-lg tracking-tight">{p.amount}</td>
              <td className="p-5">
                {p.status === 'Success' ? (
                  <span className="inline-flex items-center gap-1.5 text-accent text-xs font-bold uppercase tracking-widest"><CheckCircle2 className="w-4 h-4 drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]" /> Success</span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-destructive text-xs font-bold uppercase tracking-widest"><XCircle className="w-4 h-4 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" /> Failed</span>
                )}
              </td>
              <td className="p-5 text-white/60 font-medium">{p.method}</td>
              <td className="p-5 text-white/50 text-xs font-medium">{p.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </TableLayout>
  );
}

const monthlyRevenue = [
  { month: "Jan", revenue: 68400, target: 62000 },
  { month: "Feb", revenue: 72800, target: 67000 },
  { month: "Mar", revenue: 76400, target: 70000 },
  { month: "Apr", revenue: 81900, target: 74000 },
  { month: "May", revenue: 88700, target: 79000 },
  { month: "Jun", revenue: 96420, target: 84000 },
];

const stationRevenue = [
  { name: "Downtown Hub", revenue: 28400, sessions: 1842, color: "#2563eb" },
  { name: "Westside Plaza", revenue: 22160, sessions: 1428, color: "#3b82f6" },
  { name: "Target Center", revenue: 19860, sessions: 1216, color: "#22c55e" },
  { name: "East Mall Hub", revenue: 16000, sessions: 960, color: "#64748b" },
];

const dailyRevenue = [
  { day: "Mon", value: 12640 }, { day: "Tue", value: 13820 }, { day: "Wed", value: 14980 },
  { day: "Thu", value: 14220 }, { day: "Fri", value: 17160 }, { day: "Sat", value: 15480 }, { day: "Sun", value: 14120 },
];

function DashboardMetric({ label, value, detail, icon: Icon, accent = "text-primary" }: { label: string; value: string; detail: string; icon: typeof DollarSign; accent?: string }) {
  return <GlassCard variant="default" className="p-6"><div className="flex items-start justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">{label}</p><p className="mt-3 text-[28px] font-bold tracking-[-0.5px] text-white tabular-nums">{value}</p><p className="mt-2 flex items-center gap-1.5 text-[11px] font-bold text-accent"><TrendingUp className="h-3.5 w-3.5" />{detail}</p></div><div className={`flex h-11 w-11 items-center justify-center rounded-[14px] border border-white/[0.08] bg-white/[0.04] ${accent}`}><Icon className="h-5 w-5" /></div></div></GlassCard>;
}

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return <div className="rounded-[14px] border border-white/[0.10] bg-[#0b1020]/95 px-3 py-2 shadow-[0_12px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl"><p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/45">{label}</p><p className="mt-1 text-sm font-bold text-white tabular-nums">${Number(payload[0].value).toLocaleString()}</p></div>;
}

export function DesktopRevenue() {
  return <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 260, damping: 28 }} className="mx-auto max-w-[1400px] space-y-6 pb-12">
    <div className="flex items-end justify-between"><div><h2 className="text-3xl font-bold tracking-tight text-white">Revenue Overview</h2><p className="mt-2 text-sm font-medium text-white/50">Charging network performance across the Voltline platform.</p></div><button className="flex h-11 items-center gap-2 rounded-[16px] border border-white/[0.10] px-4 text-sm font-bold text-white/75 transition-colors hover:bg-white/[0.05]"><Download className="h-4 w-4" />Export Revenue</button></div>
    <div className="grid grid-cols-4 gap-5"><DashboardMetric label="Total charging revenue" value="$96,420" detail="14.8% vs last month" icon={DollarSign} /><DashboardMetric label="Daily revenue" value="$14,120" detail="8.2% above daily average" icon={BarChart3} /><DashboardMetric label="Charging sessions" value="5,446" detail="11.6% session growth" icon={Zap} accent="text-accent" /><DashboardMetric label="Revenue per session" value="$17.71" detail="3.4% higher yield" icon={TrendingUp} /></div>
    <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(320px,0.9fr)] gap-6"><GlassCard variant="default" className="p-6"><div className="mb-6 flex items-start justify-between"><div><h3 className="text-lg font-bold text-white">Monthly revenue</h3><p className="mt-1 text-xs font-medium text-white/40">Charging revenue compared with monthly target</p></div><span className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-accent">+14.8%</span></div><div className="h-[280px]"><ResponsiveContainer width="100%" height="100%"><AreaChart data={monthlyRevenue} margin={{ top: 6, right: 6, left: -18, bottom: 0 }}><defs><linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#2563eb" stopOpacity={0.42} /><stop offset="100%" stopColor="#2563eb" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "rgba(255,255,255,0.38)", fontSize: 11 }} dy={10} /><YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value / 1000}k`} tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} /><Tooltip content={<ChartTooltip />} /><Area type="monotone" dataKey="target" stroke="rgba(255,255,255,0.28)" strokeDasharray="4 5" strokeWidth={1.5} fill="transparent" /><Area type="monotone" dataKey="revenue" stroke="#60a5fa" strokeWidth={3} fill="url(#revenueFill)" /></AreaChart></ResponsiveContainer></div></GlassCard><GlassCard variant="default" className="p-6"><div className="mb-6"><h3 className="text-lg font-bold text-white">Revenue by station</h3><p className="mt-1 text-xs font-medium text-white/40">Top earning locations this month</p></div><div className="space-y-5">{stationRevenue.map((station) => <div key={station.name}><div className="mb-2 flex items-center justify-between gap-3"><div className="flex min-w-0 items-center gap-2"><span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: station.color }} /><span className="truncate text-sm font-bold text-white">{station.name}</span></div><span className="shrink-0 text-sm font-bold text-white tabular-nums">${station.revenue.toLocaleString()}</span></div><div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]"><div className="h-full rounded-full" style={{ width: `${Math.round((station.revenue / stationRevenue[0].revenue) * 100)}%`, backgroundColor: station.color }} /></div><p className="mt-1.5 text-[10px] font-medium text-white/38">{station.sessions.toLocaleString()} charging sessions</p></div>)}</div></GlassCard></div>
    <GlassCard variant="default" className="p-6"><div className="mb-6 flex items-start justify-between"><div><h3 className="text-lg font-bold text-white">Daily charging revenue</h3><p className="mt-1 text-xs font-medium text-white/40">Current-week network intake</p></div><div className="flex items-center gap-2 text-[11px] font-bold text-white/45"><span className="h-2 w-2 rounded-full bg-primary" />Daily revenue</div></div><div className="h-[190px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={dailyRevenue} margin={{ top: 0, right: 0, left: -18, bottom: 0 }}><CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "rgba(255,255,255,0.38)", fontSize: 11 }} dy={10} /><YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value / 1000}k`} tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} /><Tooltip content={<ChartTooltip />} /><Bar dataKey="value" radius={[6, 6, 0, 0]}>{dailyRevenue.map((entry, index) => <Cell key={entry.day} fill={index === dailyRevenue.length - 1 ? "#60a5fa" : "rgba(37,99,235,0.48)"} />)}</Bar></BarChart></ResponsiveContainer></div></GlassCard>
  </motion.div>;
}

const reportCards = [
  { title: "Charging performance", description: "Session volume, energy delivered and utilization by period.", icon: Zap, accent: "text-primary", action: "Export CSV" },
  { title: "User statistics", description: "Active drivers, retention and charging behavior trends.", icon: Users, accent: "text-accent", action: "Export CSV" },
  { title: "Station performance", description: "Availability, uptime, connector health and utilization.", icon: MapPin, accent: "text-amber-300", action: "Export PDF" },
  { title: "Revenue report", description: "Revenue, fees, payouts and transaction settlement detail.", icon: DollarSign, accent: "text-primary", action: "Export CSV" },
];

export function DesktopReports() {
  return <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 260, damping: 28 }} className="mx-auto max-w-[1400px] space-y-6 pb-12"><div className="flex items-end justify-between"><div><h2 className="text-3xl font-bold tracking-tight text-white">Reports</h2><p className="mt-2 text-sm font-medium text-white/50">Generate operational exports and review platform health at a glance.</p></div><button className="flex h-11 items-center gap-2 rounded-[16px] bg-primary px-5 text-sm font-bold text-white shadow-[0_0_20px_rgba(37,99,235,0.35)] transition-colors hover:bg-primary/90"><Download className="h-4 w-4" />Export all</button></div><div className="grid grid-cols-4 gap-5">{reportCards.map(({ title, description, icon: Icon, accent, action }) => <GlassCard key={title} variant="default" className="p-5"><div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-[14px] border border-white/[0.08] bg-white/[0.04] ${accent}`}><Icon className="h-5 w-5" /></div><h3 className="text-base font-bold text-white">{title}</h3><p className="mt-2 min-h-10 text-xs font-medium leading-relaxed text-white/45">{description}</p><button className="mt-5 flex h-10 w-full items-center justify-center gap-2 rounded-[14px] border border-white/[0.10] text-xs font-bold text-white/75 transition-colors hover:bg-white/[0.05]"><Download className="h-3.5 w-3.5" />{action}</button></GlassCard>)}</div><div className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-6"><GlassCard variant="default" className="p-6"><div className="mb-5 flex items-center justify-between"><div><h3 className="text-lg font-bold text-white">Report activity</h3><p className="mt-1 text-xs font-medium text-white/40">Recently generated exports</p></div><FileText className="h-5 w-5 text-primary" /></div><div className="divide-y divide-white/[0.06]">{["Monthly charging summary", "Q2 station utilization", "User retention cohort", "Revenue settlement ledger"].map((name, index) => <div key={name} className="flex items-center justify-between py-4 first:pt-0"><div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-white/[0.04] text-white/60"><FileText className="h-4 w-4" /></div><div><p className="text-sm font-bold text-white">{name}</p><p className="mt-0.5 text-[10px] font-medium text-white/38">Generated {index + 1} day{index ? "s" : ""} ago</p></div></div><button aria-label={`Download ${name}`} className="flex h-9 w-9 items-center justify-center rounded-full text-primary transition-colors hover:bg-primary/10"><Download className="h-4 w-4" /></button></div>)}</div></GlassCard><GlassCard variant="default" className="p-6"><div className="mb-5 flex items-center justify-between"><div><h3 className="text-lg font-bold text-white">Platform snapshot</h3><p className="mt-1 text-xs font-medium text-white/40">Current reporting period</p></div><ArrowUpRight className="h-5 w-5 text-accent" /></div><div className="grid grid-cols-2 gap-3">{[["Energy delivered", "84.6 MWh"], ["Active users", "12,842"], ["Network uptime", "99.94%"], ["Avg. session", "42 min"]].map(([label, value]) => <div key={label} className="rounded-[16px] border border-white/[0.06] bg-white/[0.025] p-4"><p className="text-[10px] font-bold uppercase tracking-[0.1em] text-white/38">{label}</p><p className="mt-2 text-xl font-bold text-white tabular-nums">{value}</p></div>)}</div></GlassCard></div></motion.div>;
}
