import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation, useOutlet } from "react-router";
import {
  Activity, Bell, Car, ChevronLeft, ChevronRight, Command, Compass, CreditCard,
  DollarSign, FileText, LayoutDashboard, MapPin, Menu, Search, Settings, Ticket,
  UserCircle, Users, X, Zap,
} from "lucide-react";
import { clsx } from "clsx";
import { motion, AnimatePresence } from "motion/react";
import { AmbientParticles } from "../../components/ui/premium-fx";

type NavItem = {
  icon: typeof Activity;
  path: string;
  label: string;
  badge?: number;
};

const mainNav: readonly NavItem[] = [
  { icon: LayoutDashboard, path: "/admin", label: "Overview" },
  { icon: Zap, path: "/admin/stations", label: "Live Stations" },
  { icon: MapPin, path: "/admin/map", label: "Network Map" },
  { icon: Activity, path: "/admin/analytics", label: "Analytics" },
];

const dataNav: readonly NavItem[] = [
  { icon: Users, path: "/admin/users", label: "Users" },
  { icon: Car, path: "/admin/vehicles", label: "Vehicles" },
  { icon: CreditCard, path: "/admin/payments", label: "Payments" },
  { icon: DollarSign, path: "/admin/revenue", label: "Revenue" },
  { icon: FileText, path: "/admin/reports", label: "Reports" },
];

const systemNav: readonly NavItem[] = [
  { icon: Bell, path: "/admin/notifications", label: "Notifications", badge: 3 },
  { icon: Ticket, path: "/admin/support", label: "Support Tickets", badge: 7 },
  { icon: Settings, path: "/admin/settings", label: "Settings" },
];

const routeLabels: Record<string, string> = {
  "/admin": "Overview",
  "/admin/stations": "Live Stations",
  "/admin/map": "Network Map",
  "/admin/analytics": "Analytics",
  "/admin/users": "Users",
  "/admin/vehicles": "Fleet Vehicles",
  "/admin/payments": "Payments",
  "/admin/revenue": "Revenue",
  "/admin/reports": "Reports",
  "/admin/notifications": "Notifications",
  "/admin/support": "Support Tickets",
  "/admin/complaints": "Support Tickets",
  "/admin/settings": "Settings",
  "/admin/profile": "Profile",
};

function AnimatedOutlet() {
  const location = useLocation();
  const element = useOutlet();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -5 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="admin-page relative z-10 h-full w-full"
      >
        {element}
      </motion.div>
    </AnimatePresence>
  );
}

function LiveClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const tick = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(tick);
  }, []);

  return (
    <div className="hidden text-right sm:block">
      <p className="text-lg font-bold leading-none tracking-tight text-white tabular-nums">
        {now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })}
      </p>
      <p className="mt-0.5 text-[10px] font-bold uppercase tracking-widest text-white/35">
        {now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
      </p>
    </div>
  );
}

function NavGroup({ items, title, collapsed, pathname, onNavigate }: { items: readonly NavItem[]; title?: string; collapsed: boolean; pathname: string; onNavigate: () => void }) {
  return (
    <section className="mb-5">
      {!collapsed && title && <p className="mb-2 px-5 text-[9px] font-bold uppercase tracking-[0.2em] text-white/25">{title}</p>}
      <div className="space-y-0.5 px-3">
        {items.map((item) => {
          const active = pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              className={clsx(
                "group relative flex min-h-11 items-center rounded-[16px] outline-none transition-colors duration-200",
                collapsed ? "mx-auto w-11 justify-center" : "gap-3.5 px-3.5",
                active ? "bg-white/[0.09] shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]" : "hover:bg-white/[0.04]",
              )}
            >
              <Icon className={clsx("h-[18px] w-[18px] shrink-0 transition-colors duration-200", active ? "text-primary drop-shadow-[0_0_10px_rgba(37,99,235,0.9)]" : "text-white/45 group-hover:text-white/80")} />
              {!collapsed && <span className={clsx("min-w-0 flex-1 truncate text-[13px] font-bold tracking-tight", active ? "text-white" : "text-white/55 group-hover:text-white/85")}>{item.label}</span>}
              {!collapsed && item.badge && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-white shadow-[0_0_8px_rgba(37,99,235,0.75)]">{item.badge}</span>}
              {collapsed && <span className="pointer-events-none absolute left-[calc(100%+12px)] z-50 whitespace-nowrap rounded-xl border border-white/[0.08] bg-[#0a1020]/95 px-3 py-2 text-xs font-bold uppercase tracking-widest text-white opacity-0 shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-opacity group-hover:opacity-100">{item.label}</span>}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function AdminSidebar({ collapsed, pathname, onNavigate, onToggle, mobile = false }: { collapsed: boolean; pathname: string; onNavigate: () => void; onToggle?: () => void; mobile?: boolean }) {
  return (
    <>
      <div className={clsx("relative flex h-24 shrink-0 items-center", collapsed ? "justify-center" : "px-6")}>
        <Link to="/admin" onClick={onNavigate} className="flex items-center gap-3.5 outline-none">
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[14px] animated-gradient-bg shadow-[0_0_28px_rgba(37,99,235,0.55)]"><div className="absolute inset-x-0 top-0 h-5 bg-white/25 blur-[8px]" /><Compass className="relative z-10 h-6 w-6 text-white drop-shadow-md" /></div>
          {!collapsed && <span className="whitespace-nowrap text-xl font-extrabold tracking-tight animated-gradient-text">COMPASS</span>}
        </Link>
        {onToggle && !mobile && <button type="button" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={onToggle} className="absolute right-4 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/[0.08] text-white/60 transition-colors hover:bg-white/[0.07] hover:text-white liquid-glass-subtle">{collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}</button>}
      </div>
      <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-3 scrollbar-hide" aria-label="Admin navigation">
        <NavGroup items={mainNav} collapsed={collapsed} pathname={pathname} onNavigate={onNavigate} />
        <NavGroup items={dataNav} title="Data" collapsed={collapsed} pathname={pathname} onNavigate={onNavigate} />
        <NavGroup items={systemNav} title="System" collapsed={collapsed} pathname={pathname} onNavigate={onNavigate} />
      </nav>
      <div className={clsx("mt-auto border-t border-white/[0.06] p-3", collapsed ? "flex justify-center" : "")}>
        <Link to="/admin/profile" onClick={onNavigate} className={clsx("flex min-h-12 items-center rounded-[18px] outline-none transition-colors hover:bg-white/[0.06] liquid-glass-subtle", collapsed ? "w-12 justify-center" : "gap-3.5 p-3")}>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full animated-gradient-bg p-[1.5px]"><div className="flex h-full w-full items-center justify-center rounded-full bg-background"><UserCircle className="h-6 w-6 text-white/80" /></div></div>
          {!collapsed && <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold tracking-tight text-white">System Admin</p><p className="mt-0.5 truncate text-[10px] font-bold uppercase tracking-widest text-white/35">admin@voltline.com</p></div>}
        </Link>
      </div>
    </>
  );
}

export function DesktopLayout() {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollPositions = useRef<Record<string, number>>({});

  const preserveContentScroll = useCallback(() => {
    scrollPositions.current[location.pathname] = contentRef.current?.scrollTop ?? 0;
    setIsDrawerOpen(false);
  }, [location.pathname]);

  useLayoutEffect(() => {
    const scrollTop = scrollPositions.current[location.pathname] ?? 0;
    if (contentRef.current) contentRef.current.scrollTop = scrollTop;
  }, [location.pathname]);

  const currentPageLabel = routeLabels[location.pathname] ?? "Dashboard";

  return (
    <div className="admin-dashboard flex h-[100dvh] min-h-0 overflow-hidden bg-background text-foreground selection:bg-primary/25">
      <motion.aside initial={false} animate={{ width: isCollapsed ? 80 : 264 }} transition={{ type: "spring", stiffness: 340, damping: 36 }} className="relative z-30 hidden min-h-0 shrink-0 flex-col border-r border-white/[0.06] bg-background/60 shadow-[20px_0_60px_rgba(0,0,0,0.45)] backdrop-blur-[60px] lg:flex">
        <AdminSidebar collapsed={isCollapsed} pathname={location.pathname} onNavigate={preserveContentScroll} onToggle={() => setIsCollapsed((value) => !value)} />
      </motion.aside>

      <AnimatePresence>
        {isDrawerOpen && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] lg:hidden" aria-modal="true" role="dialog" aria-label="Admin navigation">
          <button type="button" aria-label="Close menu" onClick={() => setIsDrawerOpen(false)} className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-[4px]" />
          <motion.aside initial={{ x: -312 }} animate={{ x: 0 }} exit={{ x: -312 }} transition={{ type: "spring", stiffness: 330, damping: 32 }} className="relative flex h-full w-[min(312px,calc(100vw-36px))] min-h-0 flex-col border-r border-white/[0.09] bg-[#07101b]/96 pb-[env(safe-area-inset-bottom)] shadow-[20px_0_60px_rgba(0,0,0,0.52)] backdrop-blur-[60px]">
            <button type="button" onClick={() => setIsDrawerOpen(false)} aria-label="Close admin navigation" className="absolute right-4 top-7 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] text-white/60 liquid-glass-subtle"><X className="h-5 w-5" /></button>
            <AdminSidebar collapsed={false} pathname={location.pathname} onNavigate={preserveContentScroll} mobile />
          </motion.aside>
        </motion.div>}
      </AnimatePresence>

      <main className="relative flex min-w-0 flex-1 flex-col overflow-hidden">
        <AmbientParticles />
        <header className="relative z-20 flex h-[76px] shrink-0 items-center justify-between border-b border-white/[0.05] bg-background/60 px-4 pt-[env(safe-area-inset-top)] shadow-[0_8px_40px_rgba(0,0,0,0.25)] backdrop-blur-[40px] sm:px-6 lg:h-24 lg:px-10">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" onClick={() => setIsDrawerOpen(true)} aria-label="Open admin navigation" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-white/[0.08] text-white/70 liquid-glass-subtle lg:hidden"><Menu className="h-5 w-5" /></button>
            <div className="min-w-0"><motion.h2 key={location.pathname} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="truncate text-[21px] font-extrabold leading-none tracking-tight text-white sm:text-[24px] lg:text-[26px]">{currentPageLabel}</motion.h2><p className="mt-1 hidden text-xs font-medium tracking-wide text-white/30 sm:block">Voltline Mobility · Command Center</p></div>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-4 lg:gap-5">
            <div className="hidden w-52 items-center gap-2.5 rounded-full border border-white/[0.07] px-4 py-2.5 liquid-glass-subtle lg:flex"><Search className="h-4 w-4 shrink-0 text-white/30" /><span className="flex-1 text-sm font-medium text-white/30">Search…</span><Command className="h-3.5 w-3.5 text-white/25" /></div>
            <div className="hidden items-center rounded-full px-4 py-2 liquid-glass md:flex"><span className="mr-2.5 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_rgba(34,197,94,0.9)]" /><span className="text-[11px] font-bold uppercase tracking-widest text-accent">Online</span></div>
            <Link to="/admin/notifications" onClick={preserveContentScroll} aria-label="Notifications" className="relative flex h-11 w-11 items-center justify-center rounded-full text-white/60 shadow-[0_8px_18px_rgba(0,0,0,0.2)] transition-colors hover:text-white liquid-glass-subtle"><Bell className="h-5 w-5" /><span className="absolute right-1.5 top-1.5 h-3 w-3 rounded-full border-[1.5px] border-background bg-destructive shadow-[0_0_8px_rgba(239,68,68,0.9)]" /></Link>
            <LiveClock />
          </div>
        </header>
        <div ref={contentRef} className="relative z-10 min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-4 pb-[calc(24px+env(safe-area-inset-bottom))] pt-6 scrollbar-hide sm:px-6 sm:pb-8 lg:p-10"><AnimatedOutlet /></div>
      </main>
    </div>
  );
}
