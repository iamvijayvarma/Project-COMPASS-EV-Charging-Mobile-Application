import { Link, useLocation, useOutlet } from "react-router";
import { Home, Map as MapIcon, Zap, Wallet, User } from "lucide-react";
import { clsx } from "clsx";
import { motion } from "motion/react";
import * as React from "react";

/* Eagerly imported — same bundle chunk as routes.tsx, no extra requests */
import { MobileHome }     from "./MobileHome";
import { MobileCharging } from "./MobileCharging";
import { MobileMap }      from "./MobileMap";
import { MobileWallet }   from "./MobileWallet";
import { MobileProfile }  from "./MobileProfile";

/*
 * All 5 primary tabs are always mounted and toggled via CSS visibility.
 * This is the keep-alive pattern: switching tabs is a single repaint
 * with no React mount cycle, so every tap responds in <16 ms.
 * Scroll positions in each tab's overflow container survive switches
 * because the DOM elements never leave the tree.
 */
const TAB_ROUTES = [
  { path: "/app",          Component: MobileHome     },
  { path: "/app/charging", Component: MobileCharging },
  { path: "/app/map",      Component: MobileMap      },
  { path: "/app/wallet",   Component: MobileWallet   },
  { path: "/app/profile",  Component: MobileProfile  },
] as const;

const TAB_PATHS = new Set(TAB_ROUTES.map(t => t.path));

const navBadges: Record<string, number> = {
  "/app":          0,
  "/app/map":      0,
  "/app/charging": 0,
  "/app/wallet":   0,
  "/app/profile":  3,
};

/* Stable reference — defined outside component, never re-created */
const navItems = [
  { icon: Home,    path: "/app",          label: "Home",   primary: false as const },
  { icon: MapIcon, path: "/app/map",      label: "Map",    primary: false as const },
  { icon: Zap,     path: "/app/charging", label: "Charge", primary: true  as const },
  { icon: Wallet,  path: "/app/wallet",   label: "Wallet", primary: false as const },
  { icon: User,    path: "/app/profile",  label: "Profile",primary: false as const },
];

export function MobileLayout() {
  const location  = useLocation();
  const element   = useOutlet();
  const isTabRoute = TAB_PATHS.has(location.pathname as (typeof TAB_ROUTES)[number]["path"]);

  /*
   * Prefetch secondary route chunks after the primary shell has painted.
   * 800 ms delay ensures we don't compete with first interaction for
   * network/parse bandwidth.
   */
  React.useEffect(() => {
    const id = setTimeout(() => {
      import("./MobileSecondary");
      import("./MobileTripPlanner");
      import("./MobileStates");
    }, 800);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className="flex h-full min-h-0 w-full flex-col overflow-hidden">
      {/* ── Scrollable content area ───────────────────────────────────── */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-hidden">

        {/*
         * Keep-alive tab screens.
         * visibility:hidden — invisible but laid-out; scrollTop survives.
         * pointer-events:none — prevents accidental interaction when hidden.
         * No unmount/remount on tab switch; only a compositor repaint.
         */}
        {TAB_ROUTES.map(({ path, Component }) => {
          const isActive = location.pathname === path;
          return (
            <div
              key={path}
              className="absolute inset-0 flex min-h-0 flex-col overflow-x-hidden overflow-y-auto overscroll-contain scrollbar-hide transition-opacity duration-300 ease-out"
              style={{
                visibility:    isActive ? "visible" : "hidden",
                pointerEvents: isActive ? "auto"    : "none",
                opacity:       isActive ? 1 : 0,
              }}
            >
              <Component />
            </div>
          );
        })}

        {/* Secondary routes rendered via outlet — lazy chunks */}
        {!isTabRoute && (
          <div className="page-enter absolute inset-0 z-10 flex min-h-0 flex-col overflow-x-hidden overflow-y-auto overscroll-contain scrollbar-hide">
            {element}
          </div>
        )}
      </div>

      {/* ── Persistent Bottom Navigation — outside the scrolling region ─ */}
      <motion.nav
        initial={{ y: 100, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 28, delay: 0.1 }}
        aria-label="Main navigation"
        className="z-40 w-full shrink-0 px-5 pt-3 pb-[calc(20px+env(safe-area-inset-bottom))]"
      >
        {/* Glass surface */}
        <div className="relative bg-[#06091a]/70 backdrop-blur-[64px] border border-white/[0.1] rounded-[32px] px-2 py-2.5 flex justify-between items-center shadow-[0_24px_56px_rgba(0,0,0,0.72),0_8px_20px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.15),inset_0_-1px_0_rgba(0,0,0,0.3)]">

          {/* Specular top-edge highlight */}
          <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent rounded-full pointer-events-none" />

          {navItems.map((item) => {
            const isActive =
              location.pathname === item.path ||
              (!item.primary && item.path !== "/app" && location.pathname.startsWith(item.path));
            const exactActive = location.pathname === item.path;
            const Icon = item.icon;
            const badge = navBadges[item.path] ?? 0;

            if (item.primary) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-label="Charging"
                  aria-current={exactActive ? "page" : undefined}
                  className="relative outline-none z-50 flex-shrink-0"
                >
                  <motion.div
                    whileTap={{ scale: 0.85 }}
                    transition={{ type: "spring", stiffness: 500, damping: 26 }}
                    className="relative"
                  >
                    <div className={clsx(
                      "absolute -inset-3 rounded-full bg-primary/25 blur-[16px] transition-opacity duration-500 pointer-events-none",
                      exactActive ? "opacity-100" : "opacity-0"
                    )} />
                    <div className="relative w-[60px] h-[60px] rounded-full p-[1.5px] bg-gradient-to-b from-[#60a5fa] via-primary to-accent shadow-[0_0_32px_rgba(37,99,235,0.75),0_8px_20px_rgba(0,0,0,0.5)]">
                      <div className="w-full h-full animated-gradient-bg rounded-full flex items-center justify-center relative overflow-hidden">
                        <div className="absolute top-[2px] left-[4px] right-[4px] h-[40%] bg-white/20 rounded-full blur-[5px] pointer-events-none" />
                        {exactActive && (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-[-3px] rounded-full border-[1.5px] border-transparent border-t-white/65 border-r-white/20 pointer-events-none"
                          />
                        )}
                        <Icon
                          className="w-[26px] h-[26px] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] relative z-10"
                          fill="currentColor"
                        />
                      </div>
                    </div>
                  </motion.div>
                </Link>
              );
            }

            return (
              <Link
                key={item.path}
                to={item.path}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
                className="relative flex flex-col items-center justify-center w-[52px] h-[56px] outline-none group flex-shrink-0"
              >
                {isActive && (
                  <motion.div
                    layoutId="mobile-nav-pill"
                    className="absolute inset-x-0 inset-y-[2px] rounded-[20px] bg-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(0,0,0,0.18)]"
                    transition={{ type: "spring", stiffness: 440, damping: 36 }}
                  />
                )}
                <motion.div
                  whileTap={{ scale: 0.86 }}
                  animate={isActive ? { y: -1, scale: 1.06 } : { y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 440, damping: 30 }}
                  className="relative z-10 flex flex-col items-center gap-[3px]"
                >
                  <div className="relative">
                    <Icon className={clsx(
                      "w-[22px] h-[22px] transition-colors duration-200",
                      isActive
                        ? "text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.65)]"
                        : "text-white/30 group-hover:text-white/55"
                    )} />
                    {badge > 0 && (
                      <motion.span
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 500, damping: 24, delay: 0.15 }}
                        className="absolute -top-[5px] -right-[7px] min-w-[16px] h-4 bg-primary rounded-full flex items-center justify-center text-[8px] font-bold text-white px-[3px] shadow-[0_0_10px_rgba(37,99,235,0.9)]"
                      >
                        {badge}
                      </motion.span>
                    )}
                  </div>
                  <span className={clsx(
                    "text-[8px] font-bold tracking-[0.14em] uppercase text-white transition-opacity duration-200",
                    isActive ? "opacity-100" : "opacity-0"
                  )}>
                    {item.label}
                  </span>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </motion.nav>
    </div>
  );
}
