import { motion } from "motion/react";
import { User, Car, Settings, Bell, CircleHelp, ChevronRight, LogOut, Shield, Zap, Leaf, Star, Mail, BatteryCharging, MapPin, BarChart3, Bookmark, CircleGauge } from "lucide-react";
import { GlassCard } from "../../components/ui/glass-card";
import { Link } from "react-router";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

export function MobileProfile() {
  const container: any = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.09 } } };
  const item: any = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 28 } } };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="relative flex min-h-full flex-col bg-transparent">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <ImageWithFallback src="https://images.unsplash.com/photo-1513061379709-ef0cd1695189?q=80&w=1080" alt="Futuristic highway" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/75 backdrop-blur-[8px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#03050c]/80 via-transparent to-black" />
      </div>

      <header className="relative z-10 px-6 pb-5 pt-12">
        <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-primary/15 blur-[100px]" />
        <motion.div variants={item} className="relative flex items-center gap-4">
          <div className="relative shrink-0">
            <div className="h-24 w-24 rounded-full p-[1.5px] shadow-[0_0_32px_rgba(37,99,235,0.42)] animated-gradient-bg"><div className="flex h-full w-full items-center justify-center rounded-full border border-white/[0.08] bg-background/90 text-[30px] font-bold text-white/85 backdrop-blur-xl">A</div></div>
            <div className="absolute bottom-0.5 right-0.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-accent shadow-[0_0_12px_rgba(34,197,94,0.5)]"><Shield className="h-3.5 w-3.5 text-black" /></div>
          </div>
          <div className="min-w-0 flex-1"><p className="mb-1 text-[9px] font-bold uppercase tracking-[0.18em] text-accent">Voltline Pro · Since 2022</p><h1 className="text-[26px] font-bold leading-none tracking-[-0.45px] text-white">Alex Rivera</h1><p className="mt-2 truncate text-[12px] font-medium text-white/48">alex.rivera@email.com</p><p className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white/35">Tesla Model 3 · Long Range AWD</p></div>
          <Link to="/app/settings" aria-label="Open settings" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[16px] border border-white/[0.08] text-white/60 transition-transform active:scale-90 liquid-glass-subtle"><Settings className="h-4.5 w-4.5" /></Link>
        </motion.div>
      </header>

      <div className="relative z-10 space-y-5 px-6 pb-5">
        <motion.section variants={item}>
          <SectionTitle title="Personal Information" />
          <GlassCard variant="subtle" className="overflow-hidden p-4">
            <InfoRow icon={User} label="Full name" value="Alex Rivera" />
            <div className="my-3 h-px bg-white/[0.06]" />
            <InfoRow icon={Mail} label="Email address" value="alex.rivera@email.com" />
          </GlassCard>
        </motion.section>

        <motion.section variants={item}>
          <SectionTitle title="Vehicle Details" action="Manage" to="/app/vehicles" />
          <GlassCard variant="interactive" className="relative overflow-hidden p-4">
            <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-primary/12 blur-3xl" />
            <div className="relative flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] border border-white/[0.08] liquid-glass"><Car className="h-5.5 w-5.5 text-white/80" /></div>
              <div className="min-w-0 flex-1"><p className="truncate text-[14px] font-bold text-white">Tesla Model 3</p><p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white/42">Long Range AWD · 2024</p></div>
              <ChevronRight className="h-4 w-4 shrink-0 text-white/30" />
            </div>
            <div className="relative mt-4 grid grid-cols-2 gap-2 border-t border-white/[0.06] pt-3"><VehicleDetail icon={BatteryCharging} label="Battery" value="68% · 224 mi" /><VehicleDetail icon={CircleGauge} label="Peak speed" value="250 kW" /></div>
          </GlassCard>
        </motion.section>

        <motion.section variants={item}>
          <SectionTitle title="Charging Statistics" />
          <GlassCard variant="subtle" className="p-4">
            <div className="mb-3 flex items-center justify-between"><div className="flex items-center gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-[11px] border border-primary/20 bg-primary/12"><BarChart3 className="h-4 w-4 text-primary" /></div><p className="text-[12px] font-bold text-white">This year</p></div><p className="text-[10px] font-bold uppercase tracking-[0.1em] text-white/38">Updated today</p></div>
            <div className="grid grid-cols-3 gap-2"><Stat value="142" label="Total Sessions" icon={Zap} accent="text-primary" /><Stat value="4.2k" label="Energy Used" icon={BatteryCharging} accent="text-white/75" /><Stat value="1.6t" label="CO₂ Saved" icon={Leaf} accent="text-accent" /></div>
          </GlassCard>
        </motion.section>

        <motion.section variants={item}>
          <SectionTitle title="Saved Stations" />
          <GlassCard variant="interactive" className="p-4">
            <div className="flex items-center gap-3"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-accent/20 bg-accent/10"><MapPin className="h-5 w-5 text-accent" /></div><div className="min-w-0 flex-1"><p className="text-[13px] font-bold text-white">Downtown Hub</p><p className="mt-0.5 text-[10px] font-medium text-white/42">2.4 mi · 4 chargers available</p></div><div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.05]"><Bookmark className="h-3.5 w-3.5 fill-primary text-primary" /></div></div>
          </GlassCard>
        </motion.section>

        <motion.section variants={item}>
          <SectionTitle title="Account" />
          <GlassCard variant="default" className="overflow-hidden"><MenuRow icon={Settings} label="General Settings" to="/app/settings" /><Divider /><MenuRow icon={Bell} label="Notifications" to="/app/notifications" badge={3} /><Divider /><MenuRow icon={Zap} label="Charging Preferences" /></GlassCard>
        </motion.section>

        <motion.section variants={item}>
          <SectionTitle title="Support" />
          <GlassCard variant="default" className="overflow-hidden"><MenuRow icon={CircleHelp} label="Help Center & FAQ" to="/app/help" /><Divider /><MenuRow icon={User} label="Contact Support" to="/app/chat" /></GlassCard>
        </motion.section>

        <motion.div variants={item} className="pt-1">
          <Link to="/login" onClick={() => localStorage.removeItem("isAuth")} className="flex h-[52px] w-full items-center justify-center gap-2 rounded-[18px] border border-destructive/20 bg-destructive/10 text-[12px] font-bold uppercase tracking-[0.14em] text-destructive shadow-[0_0_18px_rgba(239,68,68,0.12)] transition-transform active:scale-[0.97] haptic-tap outline-none"><LogOut className="h-4.5 w-4.5" />Log Out</Link>
        </motion.div>
      </div>
    </motion.div>
  );
}

function SectionTitle({ title, action, to }: { title: string; action?: string; to?: string }) {
  return <div className="mb-3 flex h-5 items-center justify-between px-1"><h3 className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">{title}</h3>{action && to && <Link to={to} className="min-h-8 -mr-1 flex items-center px-1 text-[10px] font-bold uppercase tracking-[0.1em] text-primary outline-none">{action}</Link>}</div>;
}

function InfoRow({ icon: Icon, label, value }: { icon: typeof User; label: string; value: string }) {
  return <div className="flex min-h-10 items-center gap-3"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] border border-white/[0.07] bg-white/[0.04]"><Icon className="h-4 w-4 text-white/58" /></div><div className="min-w-0"><p className="text-[9px] font-bold uppercase tracking-[0.1em] text-white/35">{label}</p><p className="mt-0.5 truncate text-[12px] font-semibold text-white">{value}</p></div></div>;
}

function VehicleDetail({ icon: Icon, label, value }: { icon: typeof User; label: string; value: string }) {
  return <div className="flex items-center gap-2"><Icon className="h-3.5 w-3.5 text-accent" /><div><p className="text-[9px] font-bold uppercase tracking-[0.08em] text-white/35">{label}</p><p className="text-[11px] font-bold text-white">{value}</p></div></div>;
}

function Stat({ value, label, icon: Icon, accent }: { value: string; label: string; icon: typeof Zap; accent: string }) {
  return <div className="flex min-h-[76px] flex-col items-center justify-center rounded-[14px] border border-white/[0.06] bg-white/[0.035] px-1 text-center"><Icon className={`mb-1 h-3.5 w-3.5 ${accent}`} /><p className="text-[16px] font-bold leading-none tracking-[-0.3px] text-white tabular-nums">{value}</p><p className="mt-1 text-[8px] font-bold uppercase leading-tight tracking-[0.06em] text-white/37">{label}</p></div>;
}

function Divider() { return <div className="ml-[68px] h-px bg-white/[0.05]" />; }

function MenuRow({ icon: Icon, label, to, badge }: { icon: any; label: string; to?: string; badge?: number }) {
  const content = <motion.div whileTap={{ scale: 0.99 }} className="flex min-h-[72px] items-center gap-4 px-4 py-3 transition-colors hover:bg-white/[0.04] active:bg-white/[0.07]"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] liquid-glass-subtle"><Icon className="h-4.5 w-4.5 text-white/75" /></div><p className="flex-1 text-[13px] font-bold text-white">{label}</p>{badge != null && <span className="mr-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">{badge}</span>}<ChevronRight className="h-4 w-4 shrink-0 text-white/25" /></motion.div>;
  return to ? <Link to={to} className="block outline-none">{content}</Link> : content;
}
