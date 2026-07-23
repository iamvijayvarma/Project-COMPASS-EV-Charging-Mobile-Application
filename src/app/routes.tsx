import { createBrowserRouter, Navigate } from "react-router";
import * as React from "react";
import { Suspense, lazy } from "react";
import { Inbox } from "lucide-react";
import { CardListSkeleton, EmptyState, Skeleton } from "./components/ui/skeleton";

/* Always sync — required for immediate paint */
import { MobileDeviceFrame } from "./pages/mobile/MobileDeviceFrame";
import { MobileLayout } from "./pages/mobile/MobileLayout";
import { MobileSplash } from "./pages/mobile/MobileAuth";

/*
 * Primary tab screens — eagerly bundled so MobileLayout's keep-alive
 * can render all 5 tabs on first mount with zero network round-trips.
 */
import { MobileHome } from "./pages/mobile/MobileHome";
import { MobileCharging } from "./pages/mobile/MobileCharging";
import { MobileMap } from "./pages/mobile/MobileMap";
import { MobileWallet } from "./pages/mobile/MobileWallet";
import { MobileProfile } from "./pages/mobile/MobileProfile";

/*
 * Invisible fallback — transparent bg instead of a spinner.
 * Secondary routes load fast enough that a spinner would only flash
 * for a single frame, which is more jarring than a blank frame.
 */
function RouteLoadingSkeleton() {
  return (
    <div className="min-h-full bg-background px-5 pb-36 pt-16">
      <div className="mb-8 flex items-center gap-3"><Skeleton className="h-11 w-11 rounded-[16px]" /><div className="space-y-2"><Skeleton className="h-5 w-28 rounded-full" /><Skeleton className="h-2.5 w-20 rounded-full" /></div></div>
      <CardListSkeleton count={3} />
    </div>
  );
}

const withSuspense = (Component: React.ComponentType) => (
  <Suspense fallback={<RouteLoadingSkeleton />}>
    <Component />
  </Suspense>
);

/* Mobile Auth — lazy (not in critical render path) */
const MobileOnboarding = lazy(() => import("./pages/mobile/MobileAuth").then(m => ({ default: m.MobileOnboarding })));
const MobileLogin = lazy(() => import("./pages/mobile/MobileAuth").then(m => ({ default: m.MobileLogin })));
const MobileSignup = lazy(() => import("./pages/mobile/MobileAuth").then(m => ({ default: m.MobileSignup })));
const MobileForgotPassword = lazy(() => import("./pages/mobile/MobileAuth").then(m => ({ default: m.MobileForgotPassword })));

/* Mobile Secondary */
const MobileNotifications = lazy(() => import("./pages/mobile/MobileSecondary").then(m => ({ default: m.MobileNotifications })));
const MobileSettings = lazy(() => import("./pages/mobile/MobileSecondary").then(m => ({ default: m.MobileSettings })));
const MobileVehicleManagement = lazy(() => import("./pages/mobile/MobileSecondary").then(m => ({ default: m.MobileVehicleManagement })));
const MobileHelpCenter = lazy(() => import("./pages/mobile/MobileSecondary").then(m => ({ default: m.MobileHelpCenter })));
const MobileSupportChat = lazy(() => import("./pages/mobile/MobileSecondary").then(m => ({ default: m.MobileSupportChat })));

/* Mobile Trip Planner */
const MobileTripPlanner = lazy(() => import("./pages/mobile/MobileTripPlanner").then(m => ({ default: m.MobileTripPlanner })));

/* Mobile States */
const MobilePaymentFailed = lazy(() => import("./pages/mobile/MobileStates").then(m => ({ default: m.MobilePaymentFailed })));
const MobileOffline = lazy(() => import("./pages/mobile/MobileStates").then(m => ({ default: m.MobileOffline })));
const MobileNoChargers = lazy(() => import("./pages/mobile/MobileStates").then(m => ({ default: m.MobileNoChargers })));
const MobileSuccess = lazy(() => import("./pages/mobile/MobileStates").then(m => ({ default: m.MobileSuccess })));
const MobileLoading = lazy(() => import("./pages/mobile/MobileStates").then(m => ({ default: m.MobileLoading })));

/* Desktop Core */
const DesktopLayout = lazy(() => import("./pages/desktop/DesktopLayout").then(m => ({ default: m.DesktopLayout })));
const DashboardHome = lazy(() => import("./pages/desktop/DashboardHome").then(m => ({ default: m.DashboardHome })));
const LiveStations = lazy(() => import("./pages/desktop/LiveStations").then(m => ({ default: m.LiveStations })));
const DesktopAnalytics = lazy(() => import("./pages/desktop/DesktopAnalytics").then(m => ({ default: m.DesktopAnalytics })));

/* Desktop Data & Tables */
const DesktopUsers = lazy(() => import("./pages/desktop/DesktopDataTables").then(m => ({ default: m.DesktopUsers })));
const DesktopVehicles = lazy(() => import("./pages/desktop/DesktopDataTables").then(m => ({ default: m.DesktopVehicles })));
const DesktopPayments = lazy(() => import("./pages/desktop/DesktopDataTables").then(m => ({ default: m.DesktopPayments })));
const DesktopRevenue = lazy(() => import("./pages/desktop/DesktopDataTables").then(m => ({ default: m.DesktopRevenue })));
const DesktopReports = lazy(() => import("./pages/desktop/DesktopDataTables").then(m => ({ default: m.DesktopReports })));

/* Desktop System & Management */
const DesktopSupport = lazy(() => import("./pages/desktop/DesktopManagement").then(m => ({ default: m.DesktopSupport })));
const DesktopSettings = lazy(() => import("./pages/desktop/DesktopManagement").then(m => ({ default: m.DesktopSettings })));
const DesktopNotifs = lazy(() => import("./pages/desktop/DesktopManagement").then(m => ({ default: m.DesktopNotifications })));
const DesktopProfile = lazy(() => import("./pages/desktop/DesktopManagement").then(m => ({ default: m.DesktopProfile })));
const DesktopNetworkMap = lazy(() => import("./pages/desktop/DesktopManagement").then(m => ({ default: m.DesktopNetworkMap })));

// A simple placeholder for unimplemented routes to avoid 404 errors
function Placeholder({ name }: { name: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center bg-background text-foreground">
      <EmptyState icon={<Inbox className="h-7 w-7 text-primary" />} title={name} description="There is nothing to show here yet." />
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MobileDeviceFrame,
    children: [
      { index: true, Component: MobileSplash },
      
      /* Mobile Auth & Setup Routes */
      { path: "onboarding", element: withSuspense(MobileOnboarding) },
      { path: "login", element: withSuspense(MobileLogin) },
      { path: "signup", element: withSuspense(MobileSignup) },
      { path: "forgot-password", element: withSuspense(MobileForgotPassword) },

      /* Mobile States testing */
      { path: "state/failed", element: withSuspense(MobilePaymentFailed) },
      { path: "state/offline", element: withSuspense(MobileOffline) },
      { path: "state/empty", element: withSuspense(MobileNoChargers) },
      { path: "state/success", element: withSuspense(MobileSuccess) },
      { path: "state/loading", element: withSuspense(MobileLoading) },

      /* Core App With Bottom Nav */
      {
        path: "app",
        Component: MobileLayout,
        children: [
          /*
           * Tab routes — elements below exist for URL matching only.
           * MobileLayout renders all 5 tabs via keep-alive; these outlet
           * elements are intentionally bypassed so scroll positions and
           * component state are preserved across tab switches.
           */
          { index: true,      element: <MobileHome />     },
          { path: "charging", element: <MobileCharging /> },
          { path: "map",      element: <MobileMap />      },
          { path: "wallet",   element: <MobileWallet />   },
          { path: "profile",  element: <MobileProfile />  },

          /* Secondary routes — rendered via outlet, prefetched on idle */
          { path: "trip-planner",  element: withSuspense(MobileTripPlanner)      },
          { path: "notifications", element: withSuspense(MobileNotifications)     },
          { path: "settings",      element: withSuspense(MobileSettings)          },
          { path: "vehicles",      element: withSuspense(MobileVehicleManagement) },
          { path: "help",          element: withSuspense(MobileHelpCenter)        },
          { path: "chat",          element: withSuspense(MobileSupportChat)       },
          { path: "*",             element: <Placeholder name="Coming Soon" />    },
        ],
      }
    ]
  },
  
  /* Admin Desktop App */
  {
    path: "/admin",
    element: withSuspense(DesktopLayout),
    children: [
      { index: true, element: withSuspense(DashboardHome) },
      { path: "stations", element: withSuspense(LiveStations) },
      { path: "map", element: withSuspense(DesktopNetworkMap) },
      { path: "analytics", element: withSuspense(DesktopAnalytics) },
      
      { path: "users", element: withSuspense(DesktopUsers) },
      { path: "vehicles", element: withSuspense(DesktopVehicles) },
      { path: "payments", element: withSuspense(DesktopPayments) },
      { path: "revenue", element: withSuspense(DesktopRevenue) },
      { path: "reports", element: withSuspense(DesktopReports) },

      { path: "notifications", element: withSuspense(DesktopNotifs) },
      { path: "support", element: withSuspense(DesktopSupport) },
      { path: "complaints", element: withSuspense(DesktopSupport) },
      { path: "settings", element: withSuspense(DesktopSettings) },
      { path: "profile", element: withSuspense(DesktopProfile) },
      
      { path: "*", element: <Placeholder name="Coming Soon" /> }
    ],
  },
  
  /* Redirect old paths just in case */
  { path: "/dashboard", element: <Navigate to="/admin" replace /> },
  { path: "/splash", element: <Navigate to="/" replace /> }
]);
