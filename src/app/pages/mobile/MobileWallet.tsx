import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Wallet,
  CreditCard,
  Plus,
  ArrowDownLeft,
  Zap,
  CheckCircle2,
  TrendingUp,
  ChevronRight,
  ArrowUpRight,
  RefreshCw,
  Clock3,
  CircleAlert,
  Award,
} from "lucide-react";
import { GlassCard } from "../../components/ui/glass-card";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import { runWithFeedback } from "../../lib/action-feedback";

const spendData = [
  { amount: 12 },
  { amount: 0 },
  { amount: 22 },
  { amount: 8 },
  { amount: 14 },
  { amount: 33 },
  { amount: 18 },
];

const transactions = [
  { id: 1, title: "Target Center Hub", date: "Today, 10:42 AM", amount: "-$14.20", kWh: "42 kWh", type: "charge", status: "Completed" },
  { id: 2, title: "Funds Added", date: "Yesterday, 3:00 PM", amount: "+$50.00", kWh: "", type: "reload", status: "Completed" },
  { id: 3, title: "Mall of America", date: "Oct 12, 6:15 PM", amount: "-$22.80", kWh: "68 kWh", type: "charge", status: "Pending" },
  { id: 4, title: "Westside Plaza", date: "Oct 10, 8:30 AM", amount: "-$9.60", kWh: "24 kWh", type: "charge", status: "Failed" },
];

const filters = ["All", "Charges", "Top-ups"];
const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];

const statusStyles = {
  Completed: "bg-accent/10 border-accent/20 text-accent",
  Pending: "bg-amber-300/10 border-amber-300/20 text-amber-200",
  Failed: "bg-destructive/10 border-destructive/20 text-destructive",
};

export function MobileWallet() {
  const [activeFilter, setActiveFilter] = useState(0);
  const [isAddingFunds, setIsAddingFunds] = useState(false);
  const [isEnablingAutoReload, setIsEnablingAutoReload] = useState(false);

  const addFunds = async () => {
    if (isAddingFunds) return;
    setIsAddingFunds(true);
    await runWithFeedback(
      () => new Promise<void>((resolve) => window.setTimeout(resolve, 650)),
      { loadingMessage: "Processing payment…", description: "Your Voltline Wallet balance is up to date." },
      "Payment Successful",
    );
    setIsAddingFunds(false);
  };

  const enableAutoReload = async () => {
    if (isEnablingAutoReload) return;
    setIsEnablingAutoReload(true);
    await runWithFeedback(
      () => new Promise<void>((resolve) => window.setTimeout(resolve, 500)),
      { loadingMessage: "Enabling Auto Charge…", description: "Your wallet will top up automatically when needed." },
      "Auto Charge Enabled",
    );
    setIsEnablingAutoReload(false);
  };

  const container: any = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };
  const item: any = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 28 } },
  };

  const filtered =
    activeFilter === 1
      ? transactions.filter((t) => t.type === "charge")
      : activeFilter === 2
        ? transactions.filter((t) => t.type === "reload")
        : transactions;

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="flex min-h-full flex-col bg-transparent">
      <header className="relative z-10 px-6 pb-5 pt-16">
        <motion.div variants={item} className="flex items-center justify-between">
          <div>
            <h1 className="text-[30px] font-bold leading-none tracking-[-0.6px] text-white">Wallet</h1>
            <p className="mt-1 text-[11px] font-medium tracking-wide text-white/35">Voltline Mobility</p>
          </div>
          <button
            aria-label="Transaction history"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] text-white/55 transition-all hover:text-white active:scale-90 liquid-glass-subtle"
          >
            <ArrowUpRight className="h-4.5 w-4.5" />
          </button>
        </motion.div>
      </header>

      <div className="relative z-10 flex-1 space-y-5 px-6 pb-0">
        <motion.div variants={item}>
          <GlassCard variant="premium" className="relative overflow-hidden shadow-[0_28px_64px_rgba(37,99,235,0.24),0_8px_24px_rgba(0,0,0,0.45)]">
            <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-[82px]" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-accent/12 blur-[68px]" />
            <div className="pointer-events-none absolute left-7 right-7 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
            <div className="pointer-events-none absolute right-8 top-16 h-28 w-20 -rotate-[24deg] rounded-full bg-white/[0.07] blur-2xl" />

            <div className="relative z-10 p-6">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/50">Available Balance</span>
                  <p className="mt-1 text-[10px] font-medium text-white/35">Ready for your next charge</p>
                </div>
                <div className="h-12 w-12 shrink-0 rounded-[18px] p-[1.5px] shadow-[0_0_22px_rgba(37,99,235,0.55)] animated-gradient-bg">
                  <div className="flex h-full w-full items-center justify-center rounded-[17px] bg-black/50 backdrop-blur-md">
                    <Wallet className="h-5 w-5 text-white" />
                  </div>
                </div>
              </div>

              <div className="mb-3 flex items-start gap-1">
                <span className="mt-[9px] text-[21px] font-semibold leading-none text-white/55">$</span>
                <span className="font-bold leading-[0.86] tracking-[-4.5px] text-[66px] text-white tabular-nums">142</span>
                <span className="mt-[11px] text-[29px] font-bold leading-none tracking-[-1px] text-white/70 tabular-nums">.50</span>
              </div>

              <div className="mb-5 flex items-center gap-1.5">
                <div className="flex items-center gap-1 rounded-full border border-accent/20 bg-accent/12 px-2.5 py-1">
                  <TrendingUp className="h-3 w-3 text-accent" />
                  <span className="text-[10px] font-bold tracking-wide text-accent">+14% this week</span>
                </div>
                <span className="text-[10px] font-medium text-white/25">vs last week</span>
              </div>

              <div className="h-[46px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={spendData} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
                    <defs>
                      <linearGradient id="walletSpendGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.48)" stopOpacity={1} />
                        <stop offset="100%" stopColor="rgba(255,255,255,0)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="amount" stroke="rgba(255,255,255,0.65)" strokeWidth={1.5} fill="url(#walletSpendGrad)" dot={false} activeDot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mb-4 mt-1 flex justify-between">
                {dayLabels.map((day, index) => <span key={`${day}-${index}`} className="w-7 text-center text-[9px] font-bold text-white/22">{day}</span>)}
              </div>

              <div className="mb-4 h-px bg-white/[0.08]" />
              <div className="grid grid-cols-2 gap-3">
                <motion.button whileTap={{ scale: 0.96 }} transition={{ type: "spring", stiffness: 400, damping: 25 }} onClick={addFunds} disabled={isAddingFunds} aria-busy={isAddingFunds} aria-label="Add funds to wallet" className="flex h-[52px] min-w-0 items-center justify-center gap-2 rounded-[16px] border border-white/[0.15] bg-white/[0.10] px-2 text-[12px] font-bold tracking-wide text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] transition-colors hover:bg-white/[0.16] haptic-tap">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15">{isAddingFunds ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}</span>
                  {isAddingFunds ? "Processing…" : "Add Funds"}
                </motion.button>
                <motion.button whileTap={{ scale: 0.96 }} transition={{ type: "spring", stiffness: 400, damping: 25 }} onClick={enableAutoReload} disabled={isEnablingAutoReload} aria-busy={isEnablingAutoReload} aria-label="Configure auto reload" className="flex h-[52px] min-w-0 items-center justify-center gap-2 rounded-[16px] bg-white px-2 text-[12px] font-bold tracking-wide text-[#0A1A5C] shadow-[0_10px_28px_rgba(255,255,255,0.2),inset_0_1px_1px_rgba(255,255,255,0.9)] transition-colors hover:bg-white/90 haptic-tap">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15"><RefreshCw className={`h-3.5 w-3.5 text-primary ${isEnablingAutoReload ? "animate-spin" : ""}`} /></span>
                  {isEnablingAutoReload ? "Enabling…" : "Auto Reload"}
                </motion.button>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div variants={item}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">Payment Methods</h3>
            <button aria-label="Add payment method" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] text-white/50 transition-all hover:text-primary active:scale-90 liquid-glass-subtle"><Plus className="h-4 w-4" /></button>
          </div>
          <GlassCard variant="interactive" className="overflow-hidden">
            <div className="relative flex min-h-[72px] items-center gap-3 px-4 py-3">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-accent/[0.06] to-transparent" />
              <div className="absolute bottom-4 left-0 top-4 w-[3px] rounded-r-full bg-accent shadow-[0_0_10px_rgba(34,197,94,0.9)]" />
              <div className="relative z-10 ml-1 flex h-[38px] w-[54px] shrink-0 items-center justify-center rounded-[10px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.2)]"><span className="text-sm font-extrabold tracking-[-0.8px] text-black">Pay</span></div>
              <div className="relative z-10 min-w-0 flex-1"><p className="text-[13px] font-bold text-white">Apple Pay</p><p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-accent">Default · Active</p></div>
              <CheckCircle2 className="relative z-10 h-5 w-5 shrink-0 text-accent drop-shadow-[0_0_10px_rgba(34,197,94,0.7)]" />
            </div>
            <div className="mx-4 h-px bg-white/[0.06]" />
            <button aria-label="View Visa card ending in 4242" className="flex min-h-[72px] w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-white/[0.03] active:bg-white/[0.05]">
              <div className="relative flex h-[38px] w-[54px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-white/[0.08] bg-[#1A1F36] shadow-inner"><div className="absolute -right-2 -top-2 h-10 w-10 rounded-full bg-blue-500/25 blur-[12px]" /><CreditCard className="relative z-10 h-5 w-5 text-white/70" /></div>
              <div className="min-w-0 flex-1"><p className="text-[13px] font-bold text-white">•••• 4242</p><p className="mt-0.5 text-[10px] font-medium text-white/40">Visa · Expires 12/28</p></div>
              <ChevronRight className="h-4 w-4 shrink-0 text-white/25" />
            </button>
          </GlassCard>
        </motion.div>

        <motion.div variants={item}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">Recent Transactions</h3>
            <div className="flex rounded-full border border-white/[0.07] p-1 liquid-glass-subtle">
              {filters.map((filter, index) => (
                <button key={filter} onClick={() => setActiveFilter(index)} className={`relative min-h-7 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] transition-all ${index === activeFilter ? "text-white" : "text-white/35 hover:text-white/55"}`}>
                  {index === activeFilter && <motion.div layoutId="wallet-filter-pill" className="absolute inset-0 rounded-full bg-primary shadow-[0_0_12px_rgba(37,99,235,0.5)]" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                  <span className="relative z-10">{filter}</span>
                </button>
              ))}
            </div>
          </div>

          <GlassCard variant="subtle" className="overflow-hidden">
            <AnimatePresence initial={false} mode="popLayout">
              {filtered.map((tx, index) => {
                const StatusIcon = tx.status === "Completed" ? CheckCircle2 : tx.status === "Pending" ? Clock3 : CircleAlert;
                return (
                  <motion.div key={tx.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ delay: index * 0.04, type: "spring", stiffness: 320, damping: 28 }}>
                    {index > 0 && <div className="mx-4 h-px bg-white/[0.05]" />}
                    <button aria-label={`${tx.title}, ${tx.amount}, ${tx.status}`} className="flex min-h-[76px] w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-white/[0.03] active:bg-white/[0.05]">
                      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] ${tx.type === "charge" ? "border border-white/[0.08] liquid-glass" : "border border-primary/20 bg-primary/15 shadow-[0_0_14px_rgba(37,99,235,0.15)]"}`}>
                        {tx.type === "charge" ? <Zap className="h-4.5 w-4.5 text-white/60" /> : <ArrowDownLeft className="h-4.5 w-4.5 text-primary" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-bold text-white">{tx.title}</p>
                        <div className="mt-1 flex items-center gap-1.5"><span className="truncate text-[10px] font-medium text-white/38">{tx.date}</span>{tx.kWh && <span className="rounded-[5px] border border-white/[0.06] bg-white/[0.07] px-1.5 py-0.5 text-[9px] font-bold text-white/40">{tx.kWh}</span>}</div>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1.5">
                        <span className={`text-[14px] font-bold tracking-[-0.25px] tabular-nums ${tx.type === "reload" ? "text-accent drop-shadow-[0_0_8px_rgba(34,197,94,0.4)]" : "text-white"}`}>{tx.amount}</span>
                        <span className={`flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.06em] ${statusStyles[tx.status as keyof typeof statusStyles]}`}><StatusIcon className="h-2.5 w-2.5" />{tx.status}</span>
                      </div>
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </GlassCard>
        </motion.div>

        <motion.div variants={item}>
          <GlassCard variant="subtle" className="relative overflow-hidden p-4 shadow-[0_10px_26px_rgba(0,0,0,0.22)]">
            <div className="pointer-events-none absolute -right-5 -top-7 h-20 w-20 rounded-full bg-primary/20 blur-2xl" />
            <div className="relative flex min-h-11 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-primary/20 bg-primary/12 shadow-[0_0_14px_rgba(37,99,235,0.16)]"><Award className="h-[18px] w-[18px] text-primary" /></div>
              <div className="min-w-0 flex-1"><p className="text-[13px] font-bold text-white">Charging Rewards</p><p className="mt-0.5 text-[10px] font-medium text-white/40">128 points earned this month</p></div>
              <div className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">128 pts</div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  );
}
